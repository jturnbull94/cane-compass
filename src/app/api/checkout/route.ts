import { NextResponse } from 'next/server'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2024-06-20' as any,
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const lineItems = body.lineItems as { name: string, priceInPence: number, quantity: number }[]
    const customerEmail = body.email as string | undefined
    const productItems = lineItems.filter(
      (it) => !it.name.toLowerCase().startsWith('delivery')
    )

    if (!lineItems || !lineItems.length) {
      return NextResponse.json({ error: 'No items' }, { status: 400 })
    }

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      allow_promotion_codes: true,
      // This is what makes Stripe ask for email + addresses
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
      line_items: productItems.map((it) => ({
      quantity: it.quantity,
      price_data: {
        currency: 'gbp',
        product_data: { name: it.name },
        unit_amount: it.priceInPence,
      },
      })),
      // Pass session_id back so success page can verify with Stripe
      success_url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://www.cane-compass.co.uk'}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://www.cane-compass.co.uk'}/basket`,
    })

    return NextResponse.json({ url: session.url })
  } catch (e: any) {
    console.error(e)
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}