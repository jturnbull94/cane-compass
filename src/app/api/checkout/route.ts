import { NextResponse } from 'next/server'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2024-06-20' as any,
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const lineItems = body.lineItems as { name: string, priceInPence: number, quantity: number }[]

    if (!lineItems || !lineItems.length) {
      return NextResponse.json({ error: 'No items' }, { status: 400 })
    }

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: lineItems.map((it) => ({
        quantity: it.quantity,
        price_data: {
          currency: 'gbp',
          product_data: { name: it.name },
          unit_amount: it.priceInPence,
        },
      })),
      success_url: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/checkout/success`,
      cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/basket`,
    })

    return NextResponse.json({ url: session.url })
  } catch (e: any) {
    console.error(e)
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}