'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../../../lib/supabase'

export default function Basket() {
  const [items, setItems] = useState<{ key: string, name: string, price: number }[]>([])
  const [keys, setKeys] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [email, setEmail] = useState('')
  const [emailError, setEmailError] = useState('')

  useEffect(() => {
    const saved = localStorage.getItem('cane-compass-basket')
    const basketKeys: string[] = saved ? JSON.parse(saved) : []
    // Backwards compat: old basket stored numbers like [12, 10] - convert to rum-12
    const normalised = basketKeys.map((k: any) => typeof k === 'number' ? `rum-${k}` : String(k))
    setKeys(normalised)

    if (normalised.length === 0) {
      setLoading(false)
      return
    }

    const rumIds = normalised.filter(k => k.startsWith('rum-')).map(k => Number(k.replace('rum-', '')))
    const giftIds = normalised.filter(k => k.startsWith('gift-')).map(k => Number(k.replace('gift-', '')))

    Promise.all([
      rumIds.length ? supabase.from('rums').select('id, name, price').in('id', rumIds) : Promise.resolve({ data: [] } as any),
      giftIds.length ? supabase.from('shop_products').select('id, name, price_pence').in('id', giftIds) : Promise.resolve({ data: [] } as any),
    ]).then(([rumRes, giftRes]) => {
      const all: { key: string, name: string, price: number }[] = []
      ;(rumRes.data || []).forEach((r: any) => all.push({ key: `rum-${r.id}`, name: r.name, price: Number(r.price) || 0 }))
      ;(giftRes.data || []).forEach((g: any) => {
        const p = g.price_pence ? Number(g.price_pence) / 100 : 0
        all.push({ key: `gift-${g.id}`, name: g.name, price: p })
})
      setItems(all)
      setLoading(false)
    })
  }, [])

  function removeOne(key: string) {
    const idx = keys.indexOf(key)
    if (idx === -1) return
    const next = [...keys]
    next.splice(idx, 1)
    setKeys(next)
    localStorage.setItem('cane-compass-basket', JSON.stringify(next))
  }

  function clearBasket() {
    setKeys([])
    localStorage.removeItem('cane-compass-basket')
  }

  const counts: Record<string, number> = {}
  keys.forEach((k) => { counts[k] = (counts[k] || 0) + 1 })

  const total = items.reduce((sum, it) => sum + it.price * (counts[it.key] || 0), 0)

  if (loading) return <p>Loading basket...</p>
  if (keys.length === 0) {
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
      <p>{keys.length} item{keys.length > 1 ? 's' : ''}</p>
      <div style={{ display: 'grid', gap: 12, marginTop: 20 }}>
        {items.map((it) => (
          <div key={it.key} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <strong>{it.name}</strong>
              <p style={{ margin: '4px 0', fontSize: 14, opacity: 0.8 }}>Qty: {counts[it.key]} × £{it.price.toFixed(2)}</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontWeight: 700, margin: 0 }}>£{(it.price * counts[it.key]).toFixed(2)}</p>
              <button onClick={() => removeOne(it.key)} style={{ marginTop: 6, background: 'none', border: 'none', color: '#A97B3F', cursor: 'pointer', fontWeight: 700 }}>Remove one</button>
            </div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 24, borderTop: '1px solid rgba(20,39,51,0.1)', paddingTop: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
        <span>Subtotal</span>
        <span>£{total.toFixed(2)}</span>
        </div>
    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
    <span>Delivery (flat rate, UK only)</span>
    <span>£5.95</span>
    </div>
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 }}>
    <button onClick={clearBasket} style={{ background: '#F3EBDD', color: '#142733', border: '1px solid #142733', padding: '10px 16px', borderRadius: 6, cursor: 'pointer', fontWeight: 700 }}>Clear basket</button>
    <p style={{ fontSize: 24, fontWeight: 700, margin: 0 }}>Total: £{(total + 5.95).toFixed(2)}</p>
  </div>
</div>

<label style={{ display: 'block', marginTop: 16, fontWeight: 700, fontSize: 14 }}>Email for your order*</label>
<input
  type="email"
  placeholder="you@example.com - required"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  style={{ width: '100%', padding: '12px', borderRadius: 6, border: '1px solid #142733', marginTop: 6, fontSize: 15 }}
/>
{emailError && (
  <p style={{ color: '#B91C1C', fontSize: 14, fontWeight: 700, margin: '6px 0 0' }}>{emailError}</p>
)}
      <button
        onClick={async () => {
          if (!email.trim() || !email.includes('@')) {
          setEmailError('Please enter your email — we need it to save your order and show it in Orders.')
          return
          }
          setEmailError('')
          const lineItems = items.map((it) => ({ name: it.name, priceInPence: Math.round(it.price * 100), quantity: counts[it.key] || 1 }))
          lineItems.push({ name: 'Delivery — Flat rate UK', priceInPence: 595, quantity: 1 })
          localStorage.setItem('cane-compass-last-order', JSON.stringify({ items, counts, total, email, savedAt: Date.now() }))
          const res = await fetch('/api/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ lineItems }) })
          const data = await res.json()
          if (data.url) window.location.href = data.url
          else alert(data.error || 'Checkout failed')
        }}
        style={{ marginTop: 16, width: '100%', background: '#142733', color: '#F3EBDD', padding: '14px', borderRadius: 6, fontWeight: 700, fontSize: 16, cursor: 'pointer' }}
      >
        Checkout with Stripe →
      </button>
    </div>
  )
}