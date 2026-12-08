'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../../../lib/supabase'

type Rum = {
  id: number
  name: string
  price: number | null
}

export default function Basket() {
  const [rums, setRums] = useState<Rum[]>([])
  const [ids, setIds] = useState<number[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const saved = localStorage.getItem('cane-compass-basket')
    const basketIds = saved ? JSON.parse(saved) : []
    setIds(basketIds)

    if (basketIds.length === 0) {
      setLoading(false)
      return
    }

    supabase
      .from('rums')
      .select('id, name, price')
      .in('id', basketIds)
      .then(({ data }: any) => {
        if (data) setRums(data)
        setLoading(false)
      })
  }, [])

  function removeOne(id: number) {
    const index = ids.indexOf(id)
    if (index === -1) return
    const next = [...ids]
    next.splice(index, 1)
    setIds(next)
    localStorage.setItem('cane-compass-basket', JSON.stringify(next))
  }

  function clearBasket() {
    setIds([])
    localStorage.removeItem('cane-compass-basket')
  }

  // Count how many of each rum, in basket order
  const counts: Record<number, number> = {}
  ids.forEach((id) => { counts[id] = (counts[id] || 0) + 1 })

  const total = rums.reduce((sum, rum) => {
    return sum + (Number(rum.price) || 0) * (counts[rum.id] || 0)
  }, 0)

  if (loading) return <p>Loading basket...</p>

  if (ids.length === 0) {
    return (
      <div>
        <h1 style={{ fontSize: 44 }}>Your basket</h1>
        <p>Your basket is empty.</p>
        <a href="/shop" style={{ color: '#142733', fontWeight: 700 }}>Back to Shop →</a>
      </div>
    )
  }

  return (
    <div>
      <h1 style={{ fontSize: 44 }}>Your basket</h1>
      <p>{ids.length} item{ids.length > 1 ? 's' : ''}</p>

      <div style={{ display: 'grid', gap: 12, marginTop: 20 }}>
        {rums.map((rum) => (
          <div key={rum.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <strong>{rum.name}</strong>
              <p style={{ margin: '4px 0', fontSize: 14, opacity: 0.8 }}>
                Qty: {counts[rum.id]} × £{Number(rum.price).toFixed(2)}
              </p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontWeight: 700, margin: 0 }}>£{(Number(rum.price) * counts[rum.id]).toFixed(2)}</p>
              <button onClick={() => removeOne(rum.id)} style={{ marginTop: 6, background: 'none', border: 'none', color: '#A97B3F', cursor: 'pointer', fontWeight: 700 }}>
                Remove one
              </button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
       <button
  onClick={async () => {
    const lineItems = rums.map((rum) => ({
      name: rum.name,
      priceInPence: Math.round(Number(rum.price) * 100),
      quantity: counts[rum.id] || 1,
    }))
    const res = await fetch('/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lineItems }),
    })
    const data = await res.json()
    if (data.url) window.location.href = data.url
    else alert(data.error || 'Checkout failed')
  }}
  style={{ marginTop: 16, width: '100%', background: '#142733', color: '#F3EBDD', padding: '14px', borderRadius: 6, fontWeight: 700, fontSize: 16, cursor: 'pointer' }}
>
  Checkout with Stripe →
</button>
        <p style={{ fontSize: 24, fontWeight: 700 }}>Total: £{total.toFixed(2)}</p>
      </div>

      <button style={{ marginTop: 16, width: '100%', background: '#142733', color: '#F3EBDD', padding: '14px', borderRadius: 6, fontWeight: 700, fontSize: 16 }}>
        Checkout — coming next
      </button>
      <p style={{ fontSize: 13, opacity: 0.7, marginTop: 8 }}>Checkout with Stripe is next — Item 4 on Checklist #4.</p>
    </div>
  )
}