import Stripe from 'stripe'
import { createClient } from '@supabase/supabase-js'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2024-06-20' as any,
})

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SECRET_KEY!
)

export type SaveOrderResult = {
  ok: boolean
  status: number
  saved?: boolean
  duplicate?: boolean
  orderId?: number
  error?: string
}

export async function savePaidCheckoutSession(sessionId: string): Promise<SaveOrderResult> {
  const session = await stripe.checkout.sessions.retrieve(sessionId)

  if (session.payment_status !== 'paid') {
    return { ok: false, status: 400, error: 'Payment not completed' }
  }

  // Already saved? Return existing order, no duplicate stock or email.
  const { data: existing } = await supabaseAdmin
    .from('orders')
    .select('id')
    .eq('stripe_session_id', sessionId)
    .maybeSingle()

  if (existing) {
    return { ok: true, status: 200, saved: true, duplicate: true, orderId: existing.id }
  }

  // Rebuild basket from Stripe metadata, never from the browser.
  const basketMeta = session.metadata?.basket || ''
  const parsed: { key: string; quantity: number }[] = []

  for (const part of basketMeta.split(',').filter(Boolean)) {
    const match = part.match(/^(rum|gift)-(\d+)x(\d+)$/)
    if (!match) {
      return { ok: false, status: 400, error: 'Order items could not be read' }
    }
    parsed.push({ key: `${match[1]}-${match[2]}`, quantity: Number(match[3]) })
  }

  if (!parsed.length) {
    return { ok: false, status: 400, error: 'Order items could not be read' }
  }

  const rumIds = parsed.filter(p => p.key.startsWith('rum-')).map(p => Number(p.key.slice(4)))
  const giftIds = parsed.filter(p => p.key.startsWith('gift-')).map(p => Number(p.key.slice(5)))

  const [rumsRes, giftsRes] = await Promise.all([
    rumIds.length
      ? supabaseAdmin.from('rums').select('id, name, price_pence').in('id', rumIds)
      : Promise.resolve({ data: [] as any[], error: null }),
    giftIds.length
      ? supabaseAdmin.from('shop_products').select('id, name, price_pence').in('id', giftIds)
      : Promise.resolve({ data: [] as any[], error: null }),
  ])

  if (rumsRes.error || giftsRes.error) {
    return { ok: false, status: 500, error: 'Could not load order items' }
  }

  const catalogue = new Map<string, { name: string; price_pence: number }>()
  for (const r of rumsRes.data || []) catalogue.set(`rum-${r.id}`, r)
  for (const g of giftsRes.data || []) catalogue.set(`gift-${g.id}`, g)

  const items = []
  for (const p of parsed) {
    const product = catalogue.get(p.key)
    if (!product) {
      return { ok: false, status: 400, error: 'An ordered item no longer exists' }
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
      return { ok: true, status: 200, saved: true, duplicate: true }
    }
    console.error('Order insert failed', insertError)
    return { ok: false, status: 500, error: 'Order could not be saved' }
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
        headers: {
          'Content-Type': 'application/json',
          'x-cron-secret': process.env.CRON_SECRET || '',
        },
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

  return { ok: true, status: 200, saved: true, duplicate: false, orderId: order.id }
}