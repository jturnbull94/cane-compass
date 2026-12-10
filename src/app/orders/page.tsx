'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../../../lib/supabase'

type OrderItem = {
  name: string
  price: number
  quantity: number
}

type Order = {
  id: number
  email: string | null
  items: OrderItem[]
  subtotal_pence: number
  delivery_pence: number
  total_pence: number
  status: string | null
  created_at: string
}

function statusBadge(status: string | null) {
  const s = (status || 'paid').toLowerCase()
  const colors: any = {
    paid: { bg: '#F3EBDD', color: '#142733', label: 'Paid' },
    shipped: { bg: '#A97B3F', color: '#fff', label: 'Shipped' },
    delivered: { bg: '#142733', color: '#F3EBDD', label: 'Delivered' },
  }
  const c = colors[s] || colors.paid
  return (
    <span style={{ background: c.bg, color: c.color, padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
      {c.label}
    </span>
  )
}

export default function Orders() {
  const [email, setEmail] = useState('')
  const [searchedEmail, setSearchedEmail] = useState('')
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)

  // Pre-fill email from last order if we have it
  useEffect(() => {
    const raw = localStorage.getItem('cane-compass-last-order')
    if (raw) {
      try {
        const parsed = JSON.parse(raw)
        if (parsed.email) setEmail(parsed.email)
      } catch {}
    }
  }, [])

  async function searchOrders() {
    if (!email.trim()) return
    setLoading(true)
    setSearched(true)
    setSearchedEmail(email.trim())
    const { data }: any = await supabase
      .from('orders')
      .select('*')
      .ilike('email', email.trim())
      .order('created_at', { ascending: false })
    if (data) setOrders(data)
    setLoading(false)
  }

  return (
    <div>
      <p style={{ letterSpacing: '0.3em', textTransform: 'uppercase', color: '#A97B3F', fontSize: 13, fontWeight: 700 }}>Your orders</p>
      <h1 style={{ fontSize: 44, margin: '12px 0 8px' }}>Orders</h1>
      <p style={{ opacity: 0.85, marginBottom: 20 }}>
        Enter the email you used at checkout to see your orders.
      </p>

      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 24 }}>
        <input
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') searchOrders() }}
          style={{ flex: 1, minWidth: 220, padding: '12px', borderRadius: 6, border: '1px solid #142733', fontSize: 15 }}
        />
        <button
          onClick={searchOrders}
          style={{ background: '#142733', color: '#F3EBDD', padding: '12px 20px', borderRadius: 6, fontWeight: 700, cursor: 'pointer', border: 'none' }}
        >
          Find my orders →
        </button>
      </div>

      {loading && <p>Loading orders...</p>}

      {!loading && searched && orders.length === 0 && (
        <div className="card">
          <p style={{ fontSize: 18, margin: 0 }}>No orders found for {searchedEmail}</p>
          <p style={{ opacity: 0.8, margin: '8px 0 0' }}>
            Check the email you used at checkout, or make sure the order reached the Order confirmed page — that&apos;s when it saves.
          </p>
          <a href="/shop" style={{ display: 'inline-block', marginTop: 16, background: '#142733', color: '#F3EBDD', padding: '12px 20px', borderRadius: 6, fontWeight: 700, textDecoration: 'none' }}>
            Shop rum →
          </a>
        </div>
      )}

      {!loading && searched && orders.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <p style={{ opacity: 0.7, fontSize: 14, margin: 0 }}>{orders.length} order{orders.length > 1 ? 's' : ''} for {searchedEmail}</p>
          {orders.map((order) => (
            <div key={order.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                <strong>Order #{order.id}</strong>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  {statusBadge(order.status)}
                  <span style={{ opacity: 0.7, fontSize: 14 }}>
                    {new Date(order.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </span>
                </div>
              </div>
              <div style={{ marginTop: 12 }}>
                {(order.items || []).map((it, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid rgba(20,39,51,0.08)' }}>
                    <span>{it.name} × {it.quantity}</span>
                    <span>£{(Number(it.price) * it.quantity).toFixed(2)}</span>
                  </div>
                ))}
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0' }}>
                  <span>Delivery</span>
                  <span>£{(order.delivery_pence / 100).toFixed(2)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0 0', fontWeight: 700, fontSize: 18 }}>
                  <span>Total</span>
                  <span>£{(order.total_pence / 100).toFixed(2)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!searched && (
        <div className="card">
          <p style={{ margin: 0, opacity: 0.8 }}>
            Your orders are private to your email now. Enter your email above to see them.
          </p>
        </div>
      )}
    </div>
  )
}