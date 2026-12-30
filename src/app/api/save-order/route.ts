import { NextResponse } from 'next/server'
import { savePaidCheckoutSession } from '../../../../lib/orders'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const sessionId = body.sessionId as string | undefined

    if (!sessionId) {
      return NextResponse.json({ error: 'Missing payment session' }, { status: 400 })
    }

    const result = await savePaidCheckoutSession(sessionId)

    if (!result.ok) {
      return NextResponse.json({ error: result.error }, { status: result.status })
    }

    return NextResponse.json({
      saved: result.saved,
      duplicate: result.duplicate,
      orderId: result.orderId,
    })
  } catch (e: any) {
    console.error('save-order failed', e)
    return NextResponse.json({ error: e.message || 'Order could not be saved' }, { status: 500 })
  }
}