import { NextResponse } from 'next/server'
import Stripe from 'stripe'
import { createClient } from '@supabase/supabase-js'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2024-06-20' as any,
})

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SECRET_KEY!
)

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const sessionId = body.sessionId as string | undefined

    if (!sessionId) {
      return NextResponse.json({ error: 'Missing payment session' }, { status: 400 })
    }

    const session = await stripe.checkout.sessions.retrieve(sessionId)

    if (session.payment_status !== 'paid') {
      return NextResponse.json({ error: 'Payment not completed' }, { status: 400 })
    }

    // Already saved? Return existing order, no duplicate stock or email.
    const { data: existing } = await supabaseAdmin
      .from('orders')
      .select('id')
      .eq('stripe_session_id', sessionId)
      .maybeSingle()

    if (existing) {
      return NextResponse.json({ saved: true, duplicate: true, orderId: existing.id })
    }

    // Rebuild basket from Stripe metadata, never from the browser.
    const basketMeta = session.metadata?.basket || ''
    const parsed: { key: string; quantity: number }[] = []

    for (const part of basketMeta.split(',').filter(Boolean)) {
      const match = part.match(/^(rum|gift)-(\d+)x(\d+)$/)
      if (!match) {
        return NextResponse.json({ error: 'Order items could not be read' }, { status: 400 })
      }
      parsed.push({ key: `${match[1]}-${match[2]}`, quantity: Number(match[3]) })
    }

    if (!parsed.length) {
      return NextResponse.json({ error: 'Order items could not be read' }, { status: 400 })
    }

    const rumIds = parsed.filter(p => p.key.startsWith('rum-')).map(p => Number(p.key.slice(4)))
    const giftIds = parsed.filter(p => p.key.startsWith('gift-')).map(p => Number(p.key.slice(5)))

    const [rumsRes, giftsRes] = await Promise.all([
      rumIds.length
        ? supabaseAdmin.from('rums').select('id, name, price_pence').in('id', rumIds)
        : Promise.resolve({ data: [], error: null }),
      giftIds.length
        ? supabaseAdmin.from('shop_products').select('id, name, price_pence').in('id', giftIds)
        : Promise.resolve({ data: [], error: null }),
    ])

    if (rumsRes.error || giftsRes.error) {
      return NextResponse.json({ error: 'Could not load order items' }, { status: 500 })
    }

    const catalogue = new Map<string, { name: string; price_pence: number }>()
    for (const r of rumsRes.data || []) catalogue.set(`rum-${r.id}`, r)
    for (const g of giftsRes.data || []) catalogue.set(`gift-${g.id}`, g)

    const items = []
    for (const p of parsed) {
      const product = catalogue.get(p.key)
      if (!product) {
        return NextResponse.json({ error: 'An ordered item no longer exists' }, { status: 400 })
      }
      items.push({
        name: product.name,
        price: product.price_pence / 100,
        quantity: p.quantity,
      })
    }

    const totalPence = session.amount_total || 0
    const deliveryPence = session.total_details?.amount_shipping ?? 595
    const subtotalPence = totalPence - deliveryPence
    const email = session.customer_details?.email || session.customer_email || null

    const { data: order, error: insertError } = await supabaseAdmin
      .from('orders')
      .insert({
        email,
        items,
        subtotal_pence: subtotalPence,
        delivery_pence: deliveryPence,
        total_pence: totalPence,
        status: 'paid',
        stripe_session_id: sessionId,
      })
      .select('id')
      .single()

    if (insertError) {
      if (insertError.code === '23505') {
        return NextResponse.json({ saved: true, duplicate: true })
      }
      console.error('Order insert failed', insertError)
      return NextResponse.json({ error: 'Order could not be saved: ' + insertError.code + ' ' + insertError.message + ' ' + (insertError.details || '') }, { status: 500 })
    }

    const { error: stockError } = await supabaseAdmin.rpc('deduct_order_stock', {
      p_items: parsed,
    })
    if (stockError) {
      console.error('Stock deduction failed for order', order.id, stockError)
    }

    if (email) {
      try {
        await fetch(`${process.env.NEXT_PUBLIC_SITE_URL || 'https://www.cane-compass.co.uk'}/api/order-confirmation`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email,
            orderId: order.id,
            total: totalPence / 100,
            items,
          }),
        })
      } catch (e) {
        console.error('Confirmation email failed for order', order.id, e)
      }
    }

    return NextResponse.json({ saved: true, duplicate: false, orderId: order.id })
  } catch (e: any) {
    console.error('save-order failed', e)
    return NextResponse.json({ error: e.message || 'Order could not be saved' }, { status: 500 })
  }
}