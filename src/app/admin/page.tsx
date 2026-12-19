'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../../../lib/supabase'

type Order = {
  id: number
  email: string | null
  total: number | null
  subtotal_pence: number | null
  delivery_pence: number | null
  total_pence: number | null
  status: string | null
  source: string | null
  payment_method: string | null
  notes: string | null
  created_at: string | null
  items: any
}

type Rum = {
  id: number
  name: string
  price: number | null
  stock_quantity: number | null
  is_active: boolean | null
}

type Signup = {
  email: string
  created_at: string | null
}

export default function Admin() {
  const [password, setPassword] = useState('')
  const [unlocked, setUnlocked] = useState(false)
  const [tab, setTab] = useState<'orders' | 'rums' | 'signups'>('orders')
  const [orderFilter, setOrderFilter] = useState<'all' | 'paid' | 'shipped' | 'delivered'>('all')
  const [orders, setOrders] = useState<Order[]>([])
  const [rums, setRums] = useState<Rum[]>([])
  const [signups, setSignups] = useState<Signup[]>([])
  const [loading, setLoading] = useState(false)

  const loadAll = async () => {
    setLoading(true)
    const { data: o } = await supabase.from('orders').select('*').order('created_at', { ascending: false })
    if (o) setOrders(o as Order[])
    const { data: r } = await supabase.from('rums').select('id, name, price, stock_quantity, is_active').order('name')
    if (r) setRums(r as Rum[])
    const { data: s } = await supabase.from('email_signups').select('*').order('created_at', { ascending: false })
    if (s) setSignups(s as Signup[])
    setLoading(false)
  }

  useEffect(() => {
    if (unlocked) loadAll()
  }, [unlocked])

  const checkPassword = () => {
    // Change this to your own password - we'll move it to Vercel env next
    if (password === process.env.NEXT_PUBLIC_ADMIN_PASSWORD) {
      setUnlocked(true)
    } else {
      alert('Wrong password')
    }
  }

  const updateOrderStatus = async (order: Order, status: string) => {
  const { error } = await supabase.from('orders').update({ status }).eq('id', order.id)
  if (error) {
    alert('Update failed: ' + error.message)
    return
  }

  // Send the email that matches the new status
  try {
    if (status === 'shipped' && order.email) {
      await fetch('/api/order-shipped', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: order.email, orderId: order.id }),
      })
    }
    if (status === 'delivered' && order.email) {
      await fetch('/api/order-delivered', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: order.email, orderId: order.id }),
      })
    }
  } catch (e) {
    console.error('Email failed, but status updated:', e)
  }

  loadAll()
}

const resendOrderEmail = async (order: Order, type: 'confirmation' | 'shipped' | 'delivered') => {
  const endpoint = type === 'confirmation' ? '/api/order-confirmation' : type === 'shipped' ? '/api/order-shipped' : '/api/order-delivered'
  await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: order.email, orderId: order.id, total: order.total, items: order.items }),
  })
  alert(`Resent ${type} email to ${order.email}`)
}

// Helper to turn items JSON into a readable list
const formatItems = (items: any) => {
  if (!items) return '—'
  if (typeof items === 'string') {
    try { items = JSON.parse(items) } catch { return items.slice(0, 200) }
  }
  if (Array.isArray(items)) {
    return items.map((i: any) => `${i.name || i.rum_name || i.title || 'Item'} x ${i.quantity || i.qty || 1}`).join(', ')
  }
  if (typeof items === 'object') {
    return Object.entries(items).map(([k, v]: any) => `${k} x ${v}`).join(', ')
  }
  return String(items).slice(0, 200)
}

  const updateRumPrice = async (id: number, price: number) => {
    await supabase.from('rums').update({ price }).eq('id', id)
    loadAll()
  }

  const toggleRumStock = async (rum: Rum) => {
  const newActive = !rum.is_active
  const { error } = await supabase.from('rums').update({ 
    is_active: newActive,
  }).eq('id', rum.id)
  if (error) {
    alert('Update failed: ' + error.message)
    console.error(error)
  }
  loadAll()
}

  if (!unlocked) {
    return (
      <div style={{ maxWidth: 400, margin: '80px auto', padding: 20, textAlign: 'center' }}>
        <h1 style={{ fontFamily: 'Cormorant Garamond, serif' }}>Cane Compass Admin</h1>
        <p>Enter admin password</p>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && checkPassword()}
          style={{ width: '100%', padding: 12, fontSize: 16, border: '1px solid #ccc', borderRadius: 8 }}
          placeholder="Password"
        />
        <button
          onClick={checkPassword}
          style={{ marginTop: 12, width: '100%', padding: 12, background: '#142733', color: '#fff', border: 'none', borderRadius: 8, fontSize: 16 }}
        >
          Unlock
        </button>
      </div>
    )
  }

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: 16 }}>
      <h1 style={{ fontFamily: 'Cormorant Garamond, serif' }}>Cane Compass Admin</h1>
      <p style={{ opacity: 0.7 }}>{orders.length} orders • {rums.length} rums • {signups.length} signups {loading ? '— loading...' : ''}</p>

      <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        {(['orders', 'rums', 'signups'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            style={{ padding: '10px 16px', borderRadius: 20, border: 'none', background: tab === t ? '#142733' : '#eee', color: tab === t ? '#fff' : '#000', textTransform: 'capitalize' }}
          >
            {t}
          </button>
        ))}
        <button onClick={loadAll} style={{ marginLeft: 'auto', padding: '10px 16px', borderRadius: 20, border: '1px solid #ccc', background: '#fff' }}>Refresh</button>
      </div>

      {tab === 'orders' && (
  <div>
    <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
      {(['all', 'paid', 'shipped', 'delivered'] as const).map((f) => (
        <button
          key={f}
          onClick={() => setOrderFilter(f)}
          style={{ padding: '8px 14px', borderRadius: 20, border: 'none', background: orderFilter === f ? '#142733' : '#eee', color: orderFilter === f ? '#fff' : '#000', textTransform: 'capitalize' }}
        >
          {f === 'all' ? 'All Orders' : f}
        </button>
      ))}
      <span style={{ marginLeft: 'auto', opacity: 0.6, fontSize: 14, alignSelf: 'center' }}>
        Showing {orders.filter(o => orderFilter === 'all' || (o.status || 'paid') === orderFilter).length} orders
      </span>
    </div>

    {orders.filter(o => orderFilter === 'all' || (o.status || 'paid') === orderFilter).length === 0 && <p>No orders in this filter.</p>}

    {orders.filter(o => orderFilter === 'all' || (o.status || 'paid') === orderFilter).map((o) => (
      <div key={o.id} style={{ border: '1px solid #eee', borderRadius: 12, padding: 16, marginBottom: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
          <strong>Order #{o.id}</strong>
          <span>{o.created_at ? new Date(o.created_at).toLocaleDateString('en-GB') : ''}</span>
        </div>
        <p style={{ margin: '8px 0' }}>{o.email} • £{o.total_pence != null ? (Number(o.total_pence) / 100).toFixed(2) : '-'}{o.source === 'in_person' ? ' • In-person · Monzo' : ''}</p>
        <p style={{ fontSize: 14, margin: '4px 0', lineHeight: 1.5 }}><strong>Items:</strong> {formatItems(o.items)}</p>
        <div style={{ display: 'flex', gap: 8, marginTop: 10, flexWrap: 'wrap', alignItems: 'center' }}>
          <span style={{ padding: '4px 10px', borderRadius: 20, background: o.status === 'delivered' ? '#d4edda' : o.status === 'shipped' ? '#fff3cd' : '#e8f0fe', fontSize: 13 }}>Status: {o.status || 'paid'}</span>
          <button onClick={() => updateOrderStatus(o, 'shipped')} style={{ display: o.source === 'in_person' ? 'none' : 'inline-block', padding: '6px 12px', borderRadius: 20, border: '1px solid #ccc', background: '#142733', color: '#fff' }}>Mark Shipped + Email</button>
          <button onClick={() => updateOrderStatus(o, 'delivered')} style={{ display: o.source === 'in_person' ? 'none' : 'inline-block', padding: '6px 12px', borderRadius: 20, border: '1px solid #ccc', background: '#fff' }}>Mark Delivered + Email</button>
        </div>
        <div style={{ display: o.source === 'in_person' ? 'none' : 'flex', gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
          <button onClick={() => resendOrderEmail(o, 'confirmation')} style={{ padding: '6px 12px', borderRadius: 20, border: '1px solid #eee', background: '#f9f9f9', fontSize: 13 }}>Resend Confirmation</button>
          <button onClick={() => resendOrderEmail(o, 'shipped')} style={{ padding: '6px 12px', borderRadius: 20, border: '1px solid #eee', background: '#f9f9f9', fontSize: 13 }}>Resend Shipped Email</button>
          <button onClick={() => resendOrderEmail(o, 'delivered')} style={{ padding: '6px 12px', borderRadius: 20, border: '1px solid #eee', background: '#f9f9f9', fontSize: 13 }}>Resend Delivered Email</button>
        </div>
      </div>
    ))}
  </div>
)}

      {tab === 'rums' && (
        <div>
          {rums.map((rum) => (
            <div key={rum.id} style={{ display: 'flex', alignItems: 'center', gap: 12, border: '1px solid #eee', borderRadius: 12, padding: 12, marginBottom: 8, flexWrap: 'wrap' }}>
              <strong style={{ flex: 1, minWidth: 160 }}>{rum.name}</strong>
              <label>Stock: <input
                type="number"
                defaultValue={rum.stock_quantity ?? 0}
                onBlur={(e) => {
                const v = parseInt(e.target.value)
                if (!isNaN(v)) supabase.from('rums').update({ stock_quantity: v }).eq('id', rum.id).then(() => loadAll())
                 }}
                style={{ width: 60, padding: 8, border: '1px solid #ccc', borderRadius: 8 }}
                /></label>
              <label>£ <input
                type="number"
                step="0.01"
                defaultValue={rum.price ?? 0}
                onBlur={(e) => {
                  const v = parseFloat(e.target.value)
                  if (!isNaN(v) && v !== rum.price) updateRumPrice(rum.id, v)
                }}
                style={{ width: 80, padding: 8, border: '1px solid #ccc', borderRadius: 8 }}
              /></label>
              <button onClick={() => toggleRumStock(rum)} style={{ padding: '8px 12px', borderRadius: 20, border: 'none', background: rum.is_active ? '#142733' : '#ccc', color: '#fff' }}>
                {rum.is_active ? 'In Stock' : 'Out of Stock'}
              </button>
            </div>
          ))}
          <p style={{ fontSize: 13, opacity: 0.7 }}>Tip: Tap the price, change it, tap outside the box to save. Tap In Stock to toggle.</p>
        </div>
      )}

      {tab === 'signups' && (
        <div>
          {signups.map((s, i) => (
            <div key={i} style={{ borderBottom: '1px solid #eee', padding: '10px 0', display: 'flex', justifyContent: 'space-between' }}>
              <span>{s.email}</span>
              <span style={{ opacity: 0.6, fontSize: 13 }}>{s.created_at ? new Date(s.created_at).toLocaleDateString('en-GB') : ''}</span>
            </div>
          ))}
          {signups.length === 0 && <p>No signups yet.</p>}
        </div>
      )}
    </div>
  )
}