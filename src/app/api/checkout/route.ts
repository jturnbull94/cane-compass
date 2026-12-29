import { NextResponse } from 'next/server'
import Stripe from 'stripe'
import { createClient } from '@supabase/supabase-js'
import { supabase } from '../../../../lib/supabase'

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SECRET_KEY!
)

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2024-06-20' as any,
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const requested = body.lineItems as { key: string, quantity: number }[]
    const customerEmail = body.email as string | undefined

    if (!requested || !requested.length) {
      return NextResponse.json({ error: 'No items' }, { status: 400 })
    }

    // Merge duplicate keys, validate quantities are whole numbers
    const merged = new Map<string, number>()
    for (const it of requested) {
      const qty = Number(it.quantity)
      if (!it.key || !Number.isInteger(qty) || qty < 1) {
        return NextResponse.json({ error: 'Invalid basket item' }, { status: 400 })
      }
      merged.set(it.key, (merged.get(it.key) || 0) + qty)
    }

    const rumIds: number[] = []
    const giftIds: number[] = []
    for (const key of merged.keys()) {
      if (key.startsWith('rum-')) rumIds.push(Number(key.slice(4)))
      else if (key.startsWith('gift-')) giftIds.push(Number(key.slice(5)))
      else return NextResponse.json({ error: 'Unknown basket item' }, { status: 400 })
    }

    const [rumsRes, giftsRes] = await Promise.all([
      rumIds.length
        ? supabase.from('rums').select('id, name, price_pence, stock_quantity').in('id', rumIds)
        : Promise.resolve({ data: [], error: null }),
      giftIds.length
        ? supabase.from('shop_products').select('id, name, price_pence, stock_quantity').in('id', giftIds)
        : Promise.resolve({ data: [], error: null }),
    ])

    if (rumsRes.error || giftsRes.error) {
      return NextResponse.json({ error: 'Could not verify basket, please try again' }, { status: 500 })
    }

    const catalogue = new Map<string, { name: string, price_pence: number, stock_quantity: number }>()
    for (const r of rumsRes.data || []) catalogue.set(`rum-${r.id}`, r)
    for (const g of giftsRes.data || []) catalogue.set(`gift-${g.id}`, g)

    const lineItems = []
    for (const [key, quantity] of merged.entries()) {
      const product = catalogue.get(key)
      if (!product) {
        return NextResponse.json({ error: 'An item in your basket is no longer available' }, { status: 400 })
      }
      if (quantity > product.stock_quantity) {
        return NextResponse.json(
          { error: `Only ${product.stock_quantity} left of ${product.name}, please reduce the quantity` },
          { status: 400 }
        )
      }
      lineItems.push({
        quantity,
        price_data: {
          currency: 'gbp',
          product_data: { name: product.name },
          unit_amount: product.price_pence,
        },
      })
    }

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      allow_promotion_codes: true,
      customer_email: customerEmail || undefined,
      billing_address_collection: 'required',
      shipping_address_collection: {
        allowed_countries: ['GB'],
      },
      shipping_options: [
        {
          shipping_rate_data: {
            type: 'fixed_amount',
            fixed_amount: {
              amount: 595,
              currency: 'gbp',
            },
            display_name: 'Flat rate UK delivery',
          },
        },
      ],
      phone_number_collection: {
        enabled: true,
      },
      line_items: lineItems,
      metadata: {
        basket: [...merged.entries()].map(([k, q]) => `${k}x${q}`).join(','),
      },
      success_url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://www.cane-compass.co.uk'}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://www.cane-compass.co.uk'}/basket`,
    })

    // Capture abandoned basket server-side. Anyone who reaches Stripe
    // is recorded, no browser race, no partial email. Failure here must
    // never block checkout, so it is wrapped and only logged.
    if (customerEmail && customerEmail.includes('@')) {
      try {
        const email = customerEmail.trim().toLowerCase()
        const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()

        const { data: existing } = await supabaseAdmin
          .from('abandoned_baskets')
          .select('id')
          .eq('email', email)
          .is('emailed_at', null)
          .gt('created_at', since)
          .limit(1)

        if (!existing || existing.length === 0) {
          const items = [...merged.entries()].map(([key, quantity]) => {
            const product = catalogue.get(key)!
            return {
              name: product.name,
              price: product.price_pence / 100,
              quantity,
            }
          })
          const totalPence = [...merged.entries()].reduce((sum, [key, quantity]) => {
            return sum + catalogue.get(key)!.price_pence * quantity
          }, 595)

          const { error: captureError } = await supabaseAdmin
            .from('abandoned_baskets')
            .insert({ email, items, total_pence: totalPence })

          if (captureError) {
            console.error('Abandoned basket capture failed', captureError)
          }
        }
      } catch (e) {
        console.error('Abandoned basket capture failed', e)
      }
    }

    return NextResponse.json({ url: session.url })
  } catch (e: any) {
    console.error(e)
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}