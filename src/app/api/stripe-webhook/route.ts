import { NextResponse } from 'next/server'
import Stripe from 'stripe'
import { savePaidCheckoutSession } from '../../../../lib/orders'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2024-06-20' as any,
})

export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET
  if (!secret) {
    console.error('STRIPE_WEBHOOK_SECRET is not set')
    return NextResponse.json({ error: 'Webhook not configured' }, { status: 500 })
  }

  const signature = req.headers.get('stripe-signature')
  if (!signature) {
    return NextResponse.json({ error: 'Missing signature' }, { status: 400 })
  }

  // Signature verification needs the raw body, not parsed JSON
  const rawBody = await req.text()

  let event: Stripe.Event
  try {
    event = stripe.webhooks.constructEvent(rawBody, signature, secret)
  } catch (e: any) {
    console.error('Stripe webhook signature verification failed', e.message)
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  // Ignore test-mode events hitting the live endpoint, e.g. dashboard test pings
  if (!event.livemode) {
    return NextResponse.json({ received: true, ignored: 'test mode event' })
  }

  if (
    event.type === 'checkout.session.completed' ||
    event.type === 'checkout.session.async_payment_succeeded'
  ) {
    const session = event.data.object as Stripe.Checkout.Session

    // Delayed payment methods can complete unpaid first, async event follows
    if (session.payment_status !== 'paid') {
      return NextResponse.json({ received: true, ignored: 'not paid yet' })
    }

    try {
      const result = await savePaidCheckoutSession(session.id)
      if (!result.ok) {
        console.error('Webhook order save failed', session.id, result.error)
        // Non-200 tells Stripe to retry, which is what we want on real failures
        return NextResponse.json({ error: result.error }, { status: 500 })
      }
      console.log('Webhook order processed', session.id, 'duplicate:', !!result.duplicate)
    } catch (e: any) {
      console.error('Webhook order save threw', session.id, e)
      return NextResponse.json({ error: 'Order could not be saved' }, { status: 500 })
    }
  }

  return NextResponse.json({ received: true })
}