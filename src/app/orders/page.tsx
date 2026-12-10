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
  items: OrderItem[]
  subtotal_pence: number
  delivery_pence: number
  total_pence: number
  created_at: string
}

export default function Orders() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data }: any) => {
        if (data) setOrders(data)
        setLoading(false)
      })
  }, [])

  if (loading) return <p>Loading orders...</p>

  return (
    <div>
      <p style={{ letterSpacing: '0.3em', textTransform: 'uppercase', color: '#A97B3F', fontSize: 13, fontWeight: 700 }}>Your orders</p>
      <h1 style={{ fontSize: 44, margin: '12px 0 8px' }}>Orders</h1>
      <p style={{ opacity: 0.85, marginBottom: 24 }}>
        Past orders on this device. For now we show all orders — email lookup comes next if you want it.
      </p>

      {orders.length === 0 ? (
        <div className="card">
          <p style={{ fontSize: 18, margin: 0 }}>No orders yet.</p>
          <p style={{ opacity: 0.8, margin: '8px 0 0' }}>
            When you buy something, it will appear here after you reach the Order confirmed page.
          </p>
          <a href="/shop" style={{ display: 'inline-block', marginTop: 16, background: '#142733', color: '#F3EBDD', padding: '12px 20px', borderRadius: 6, fontWeight: 700, textDecoration: 'none' }}>
            Shop rum →
          </a>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {orders.map((order) => (
            <div key={order.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                <strong>Order #{order.id}</strong>
                <span style={{ opacity: 0.7, fontSize: 14 }}>
                  {new Date(order.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                </span>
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
    </div>
  )
}