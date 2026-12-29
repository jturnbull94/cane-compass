import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { isAdmin } from '../../../../../lib/admin-auth'

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SECRET_KEY!
)

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.cane-compass.co.uk'

async function sendOrderEmail(path: string, payload: any) {
  const res = await fetch(`${siteUrl}${path}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-cron-secret': process.env.CRON_SECRET || '',
    },
    body: JSON.stringify(payload),
  })
  if (!res.ok) throw new Error(`Email route ${path} returned ${res.status}`)
}

export async function POST(req: Request) {
  if (!isAdmin(req)) {
    return NextResponse.json({ error: 'Unauthorised' }, { status: 401 })
  }

  const body = await req.json().catch(() => ({}))
  const action = body.action as string

  try {
    if (action === 'updateOrderStatus') {
      const status = body.status as string
      if (!['paid', 'shipped', 'delivered'].includes(status)) {
        return NextResponse.json({ error: 'Invalid status' }, { status: 400 })
      }
      const { data: order, error } = await supabaseAdmin
        .from('orders')
        .update({ status })
        .eq('id', body.orderId)
        .select('*')
        .single()
      if (error) throw error

      if (order.email && order.source !== 'in_person') {
        if (status === 'shipped') {
          await sendOrderEmail('/api/order-shipped', { email: order.email, orderId: order.id })
        }
        if (status === 'delivered') {
          await sendOrderEmail('/api/order-delivered', { email: order.email, orderId: order.id })
        }
      }
      return NextResponse.json({ ok: true })
    }

    if (action === 'resendOrderEmail') {
      const type = body.type as string
      const paths: Record<string, string> = {
        confirmation: '/api/order-confirmation',
        shipped: '/api/order-shipped',
        delivered: '/api/order-delivered',
      }
      if (!paths[type]) {
        return NextResponse.json({ error: 'Invalid email type' }, { status: 400 })
      }
      const { data: order, error } = await supabaseAdmin
        .from('orders')
        .select('*')
        .eq('id', body.orderId)
        .single()
      if (error) throw error
      if (!order.email) {
        return NextResponse.json({ error: 'Order has no email' }, { status: 400 })
      }
      await sendOrderEmail(paths[type], {
        email: order.email,
        orderId: order.id,
        total: order.total_pence != null ? order.total_pence / 100 : order.total,
        items: order.items,
      })
      return NextResponse.json({ ok: true })
    }

    if (action === 'updateRumPrice') {
      const pricePence = Number(body.pricePence)
      if (!Number.isInteger(pricePence) || pricePence < 0) {
        return NextResponse.json({ error: 'Invalid price' }, { status: 400 })
      }
      const { error } = await supabaseAdmin
        .from('rums')
        .update({ price_pence: pricePence, price: pricePence / 100 })
        .eq('id', body.rumId)
      if (error) throw error
      return NextResponse.json({ ok: true })
    }

    if (action === 'updateRumStock') {
      const stock = Number(body.stockQuantity)
      if (!Number.isInteger(stock) || stock < 0) {
        return NextResponse.json({ error: 'Invalid stock' }, { status: 400 })
      }
      const { error } = await supabaseAdmin
        .from('rums')
        .update({ stock_quantity: stock })
        .eq('id', body.rumId)
      if (error) throw error
      return NextResponse.json({ ok: true })
    }

    if (action === 'toggleRumActive') {
      const { error } = await supabaseAdmin
        .from('rums')
        .update({ is_active: !!body.isActive })
        .eq('id', body.rumId)
      if (error) throw error
      return NextResponse.json({ ok: true })
    }

    if (action === 'recordInPersonSale') {
      const qty = Number(body.quantity)
      const totalPence = Number(body.totalPence)
      if (!Number.isInteger(qty) || qty < 1 || !Number.isInteger(totalPence) || totalPence <= 0) {
        return NextResponse.json({ error: 'Invalid sale' }, { status: 400 })
      }

      const { data: rum, error: rumError } = await supabaseAdmin
        .from('rums')
        .select('id, name, stock_quantity')
        .eq('id', body.rumId)
        .single()
      if (rumError) throw rumError
      if ((rum.stock_quantity || 0) < qty) {
        return NextResponse.json({ error: 'Not enough stock' }, { status: 400 })
      }

      const { data: updated, error: stockError } = await supabaseAdmin
        .from('rums')
        .update({ stock_quantity: (rum.stock_quantity || 0) - qty })
        .eq('id', rum.id)
        .eq('stock_quantity', rum.stock_quantity)
        .select('id')

      if (stockError || !updated || updated.length === 0) {
        return NextResponse.json({ error: 'Stock update failed, sale not recorded' }, { status: 409 })
      }

      const unitPrice = Math.round((totalPence / qty)) / 100
      const { error: orderError } = await supabaseAdmin.from('orders').insert({
        email: 'in-person@cane-compass.co.uk',
        items: [{ name: rum.name, price: unitPrice, quantity: qty }],
        subtotal_pence: totalPence,
        delivery_pence: 0,
        total_pence: totalPence,
        stripe_session_id: null,
        status: 'paid',
        source: 'in_person',
        payment_method: body.paymentMethod || '【entity-monzo¦canonical_name=Monzo】',
        notes: body.notes || null,
      })

      if (orderError) {
        await supabaseAdmin.from('rums')
          .update({ stock_quantity: rum.stock_quantity })
          .eq('id', rum.id)
        throw orderError
      }

      return NextResponse.json({ ok: true })
    }

    return NextResponse.json({ error: 'Unknown action' }, { status: 400 })
  } catch (e: any) {
    console.error('Admin action failed', action, e)
    return NextResponse.json({ error: e.message || 'Action failed' }, { status: 500 })
  }
}