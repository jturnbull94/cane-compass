'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../../../lib/supabase'

type BasketItem = {
  key: string
  name: string
  price: number
  sku?: string | null
  island?: string | null
  alt_text?: string | null
   image_url?: string | null
  isGift?: boolean
}

const PHOTO_EXTS = ['jpg', 'png', 'avif', 'webp']

function BasketPhoto({ item }: { item: BasketItem }) {
  const [extIndex, setExtIndex] = useState(0)
  const [failed, setFailed] = useState(false)

  if (item.image_url && !failed) {
    return (
      <div style={{ width: 72, height: 88, background: '#fff', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', flexShrink: 0, border: '1px solid rgba(20,39,51,0.1)' }}>
        <img
          src={item.image_url}
          alt={item.alt_text || item.name}
          style={{ width: '100%', height: '100%', objectFit: 'contain' }}
          onError={() => setFailed(true)}
        />
      </div>
    )
  }

  if (item.isGift || !item.sku || failed) {
    return (
      <div style={{ width: 72, height: 88, background: item.isGift ? '#A97B3F' : '#142733', color: '#F3EBDD', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 6, flexShrink: 0 }}>
        <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 13, lineHeight: 1.1, fontWeight: 600 }}>{item.name}</span>
      </div>
    )
  }

  return (
    <div style={{ width: 72, height: 88, background: '#fff', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', flexShrink: 0, border: '1px solid rgba(20,39,51,0.1)' }}>
      <img
        src={`/rum/${item.sku}.${PHOTO_EXTS[extIndex]}`}
        alt={item.alt_text || item.name}
        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
        onError={() => {
          if (extIndex + 1 < PHOTO_EXTS.length) setExtIndex(extIndex + 1)
          else setFailed(true)
        }}
      />
    </div>
  )
}

export default function Basket() {
  const [items, setItems] = useState<BasketItem[]>([])
  const [keys, setKeys] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [email, setEmail] = useState('')
  const [emailError, setEmailError] = useState('')


  useEffect(() => {
    const saved = localStorage.getItem('cane-compass-basket')
    const basketKeys: string[] = saved ? JSON.parse(saved) : []
    const normalised = basketKeys.map((k: any) => typeof k === 'number' ? `rum-${k}` : String(k))
    setKeys(normalised)

    if (normalised.length === 0) {
      setLoading(false)
      return
    }

    const rumIds = normalised.filter(k => k.startsWith('rum-')).map(k => Number(k.replace('rum-', '')))
    const giftIds = normalised.filter(k => k.startsWith('gift-')).map(k => Number(k.replace('gift-', '')))

    Promise.all([
      rumIds.length ? supabase.from('rums').select('id, name, price, sku, island, alt_text').in('id', rumIds) : Promise.resolve({ data: [] } as any),
            giftIds.length ? supabase.from('shop_products').select('id, name, price_pence, image_url, alt_text').in('id', giftIds) : Promise.resolve({ data: [] } as any),
    ]).then(([rumRes, giftRes]) => {
      const all: BasketItem[] = []
      ;(rumRes.data || []).forEach((r: any) => all.push({ key: `rum-${r.id}`, name: r.name, price: Number(r.price) || 0, sku: r.sku, island: r.island, alt_text: r.alt_text, isGift: false }))
      ;(giftRes.data || []).forEach((g: any) => {
        const p = g.price_pence ? Number(g.price_pence) / 100 : 0
                all.push({ key: `gift-${g.id}`, name: g.name, price: p, isGift: true, image_url: g.image_url, alt_text: g.alt_text })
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

    const visibleItems = items.filter((it) => (counts[it.key] || 0) > 0)
  const total = items.reduce((sum, it) => sum + it.price * (counts[it.key] || 0), 0)

// Save abandoned basket to Supabase so server can email them later
useEffect(() => {
  if (!email.includes('@') || keys.length === 0 || items.length === 0) return;
  // Don't spam Supabase on every keystroke — only save once per basket
  const key = `abandoned-saved-${email}-${keys.length}`;
  if (localStorage.getItem(key)) return;
  localStorage.setItem(key, '1');

  supabase.from('abandoned_baskets').insert({
    email,
    items: items.map((it: any) => ({ name: it.name, price: it.price, quantity: counts[it.key] || 1 })),
    total_pence: Math.round(total * 100),
  }).then(() => {});
}, [email, keys, items, total]);

  return (
    <div>
      <p style={{ letterSpacing: '0.3em', textTransform: 'uppercase', color: '#A97B3F', fontSize: 13, fontWeight: 700 }}>Basket</p>
      <h1 style={{ fontSize: 44, margin: '12px 0 8px' }}>Your basket</h1>
      <p>{keys.length} item{keys.length > 1 ? 's' : ''}</p>
      <div style={{ display: 'grid', gap: 12, marginTop: 20 }}>
                {visibleItems.map((it) => (
          <div key={it.key} className="card" style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
            <BasketPhoto item={it} />
            <div style={{ flex: 1 }}>
              <strong>{it.name}</strong>
              {it.island && <p style={{ margin: '2px 0', fontSize: 12, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#A97B3F', fontWeight: 700 }}>{it.island}</p>}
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
          const lineItems = visibleItems.map((it) => ({ name: it.name, priceInPence: Math.round(it.price * 100), quantity: counts[it.key] || 1 }))
          lineItems.push({ name: 'Delivery — Flat rate UK', priceInPence: 595, quantity: 1 })
          localStorage.setItem('cane-compass-last-order', JSON.stringify({ items, counts, total, email, savedAt: Date.now() }))
          const res = await fetch('/api/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ lineItems, email }) })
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