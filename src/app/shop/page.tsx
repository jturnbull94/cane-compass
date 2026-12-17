'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../../../lib/supabase'

type Rum = {
  id: number
  name: string
  sku: string | null
  slug: string | null
  island: string | null
  brand: string | null
  description: string | null
  price: number | null
  stock_quantity: number | null
  is_active: boolean | null
  still: string | null
  flavours: string[] | null
  best_serve: string | null
  abv: number | null
  alt_text?: string | null;
  seo_description?: string | null;
}

type GiftProduct = {
  id: number
  name: string
  product_type: string | null
  description: string | null
  price: number | null
  price_pence: number | null
  stock_quantity: number | null
  is_active: boolean | null
  image_url: string | null
  slug: string | null
  alt_text: string | null
}

const PHOTO_EXTS = ['jpg', 'png', 'avif', 'webp']

function RumPhoto({ sku, name, island, alt_text }: { sku: string | null, name: string, island: string | null, alt_text?: string | null }) {
  const [extIndex, setExtIndex] = useState(0)
  const [failed, setFailed] = useState(false)

  if (!sku || failed) {
    return (
      <div style={{ background: '#142733', color: '#F3EBDD', padding: '28px 20px 20px', textAlign: 'center' }}>
        <p style={{ letterSpacing: '0.25em', textTransform: 'uppercase', color: '#C9A86A', fontSize: 11, fontWeight: 700, margin: 0 }}>
          {island || 'Caribbean'}
        </p>
        <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 32, margin: '8px 0 0', lineHeight: 1.1 }}>
          {name}
        </p>
      </div>
    )
  }

  return (
    <div style={{ background: '#fff', textAlign: 'center', padding: 16 }}>
      <img
        src={`/rum/${sku}.${PHOTO_EXTS[extIndex]}`}
        alt={alt_text || name}
        style={{ width: '100%', height: 280, objectFit: 'contain' }}
        onError={() => {
          if (extIndex + 1 < PHOTO_EXTS.length) {
            setExtIndex(extIndex + 1)
          } else {
            setFailed(true)
          }
        }}
      />
      <p style={{ letterSpacing: '0.25em', textTransform: 'uppercase', color: '#A97B3F', fontSize: 11, fontWeight: 700, margin: '8px 0 0' }}>
        {island || 'Caribbean'}
      </p>
    </div>
  )
}

export default function Shop() {
  const [rums, setRums] = useState<Rum[]>([])
  const [gifts, setGifts] = useState<GiftProduct[]>([])
  const [basket, setBasket] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [justAdded, setJustAdded] = useState<string | null>(null)

  useEffect(() => {
    supabase
      .from('rums')
      .select('id, name, sku, slug, island, brand, description, price, stock_quantity, is_active, still, flavours, best_serve, abv, alt_text, seo_description')
      .eq('is_active', true)
      .order('name')
      .then(({ data }: any) => { if (data) setRums(data) })

        supabase
      .from('shop_products')
      .select('*')
      .eq('is_active', true)
      .order('id')
      .then(({ data }: any) => {
        if (data) setGifts(data)
        setLoading(false)
      })

    const saved = localStorage.getItem('cane-compass-basket')
    if (saved) setBasket(JSON.parse(saved))
  }, [])

  function addToBasket(key: string) {
  const next = [...basket, key]
  setBasket(next)
  localStorage.setItem('cane-compass-basket', JSON.stringify(next))
  setJustAdded(key)
  setTimeout(() => setJustAdded(null), 2000)
}

  function giftPrice(g: GiftProduct) {
    if (g.price) return Number(g.price)
    if (g.price_pence) return Number(g.price_pence) / 100
    return 0
  }

  if (loading) return <p>Loading shop...</p>

  return (
    <div>
      <p style={{ letterSpacing: '0.3em', textTransform: 'uppercase', color: '#A97B3F', fontSize: 13, fontWeight: 700 }}>Shop</p>
      <h1 style={{ fontSize: 44, margin: '12px 0 8px' }}>Shop rum</h1>
      {justAdded && (
  <div style={{ background: '#142733', color: '#F3EBDD', padding: '12px 16px', borderRadius: 8, fontWeight: 700, fontSize: 15, display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
    <span>✓ Added to basket</span>
    <a href="/basket" style={{ color: '#C9A86A', fontWeight: 700 }}>View Basket →</a>
  </div>
)}
      <p style={{ opacity: 0.85, marginBottom: 8 }}>
        A carefully chosen collection, with stories and tasting notes.
        {basket.length > 0 && <> — Basket: <strong>{basket.length} item{basket.length > 1 ? 's' : ''}</strong> <a href="/basket" style={{ color: '#142733', fontWeight: 700 }}>View basket →</a></>}
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20, marginTop: 24 }}>
        {rums.map((rum) => {
          const inStock = (rum.stock_quantity || 0) > 0
          return (
            <div key={`rum-${rum.id}`} className="card" style={{ display: 'flex', flexDirection: 'column', opacity: inStock ? 1 : 0.6, padding: 0, overflow: 'hidden' }}>
                            <a href={`/shop/${rum.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                <RumPhoto sku={rum.sku} name={rum.name} island={rum.island} alt_text={rum.alt_text} />
              </a>

              <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <a href={`/shop/${rum.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                  <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 24, margin: '0 0 8px', lineHeight: 1.15 }}>{rum.name}</p>
                </a>
                <p style={{ fontSize: 13, margin: '0 0 6px', opacity: 0.7, letterSpacing: '0.05em', textTransform: 'uppercase', fontWeight: 700 }}>
                  {rum.brand || ''} {rum.still ? `• ${rum.still}` : ''}{rum.abv ? ` • ${rum.abv}%` : ''}
                </p>
                {rum.flavours && rum.flavours.length > 0 && (
                  <p style={{ fontSize: 14, margin: '6px 0', lineHeight: 1.5 }}>
                    <strong style={{ color: '#A97B3F' }}>Flavours:</strong> {rum.flavours.join(', ')}
                  </p>
                )}
                {rum.best_serve && (
                  <p style={{ fontSize: 14, margin: '6px 0' }}>
                    <span style={{ background: '#F3EBDD', padding: '4px 10px', borderRadius: 20, fontWeight: 700, fontSize: 13 }}>
                      Best for: {rum.best_serve}
                    </span>
                  </p>
                )}
                {(rum.seo_description || rum.description) && (
                  <p style={{ fontSize: 14, margin: '10px 0 0', opacity: 0.8, lineHeight: 1.6 }}>
                     {(rum.seo_description || rum.description || '').slice(0, 140)}{(rum.seo_description || rum.description || '').length > 140 ? '...' : ''}
                  </p>
            )}
                <div style={{ marginTop: 'auto', paddingTop: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(20,39,51,0.1)' }}>
                  <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 28, fontWeight: 600 }}>
                    {rum.price ? `£${Number(rum.price).toFixed(2)}` : '—'}
                  </span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: inStock ? '#142733' : '#A97B3F' }}>
                    {inStock ? 'In Stock' : 'Out of stock'}
                  </span>
                </div>
                <button
                   onClick={() => addToBasket(`rum-${rum.id}`)}
                    disabled={!inStock}
                    style={{ marginTop: 12, background: justAdded === `rum-${rum.id}` ? '#A97B3F' : inStock ? '#142733' : '#ccc', color: '#F3EBDD', padding: '12px', borderRadius: 8, fontWeight: 700, cursor: inStock ? 'pointer' : 'not-allowed', border: 'none' }}
                    >
                    {justAdded === `rum-${rum.id}` ? 'Added ✓' : inStock ? 'Add to Basket' : 'Out of stock'}
                </button>
              </div>
            </div>
          )
        })}
      </div>

      <h2 style={{ fontSize: 36, marginTop: 48 }}>Gifts &amp; Glasses</h2>
      <p style={{ opacity: 0.85 }}>Perfect for gifting — or for tasting your rum properly.</p>
      {gifts.length === 0 ? (
        <p style={{ opacity: 0.8, marginTop: 12 }}>No gift products yet — check Supabase &gt; shop_products.</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20, marginTop: 20 }}>
          {gifts.map((g) => {
            const inStock = (g.stock_quantity ?? 1) > 0
            const price = giftPrice(g)
            return (
              <div key={`gift-${g.id}`} className="card" style={{ display: 'flex', flexDirection: 'column', opacity: inStock ? 1 : 0.6, padding: 0, overflow: 'hidden' }}>
                                {g.image_url ? (
                  <div style={{ background: '#fff', textAlign: 'center', padding: 16 }}>
                    <img
                      src={g.image_url}
                      alt={g.alt_text || g.name}
                      style={{ width: '100%', height: 280, objectFit: 'contain' }}
                    />
                    <p style={{ letterSpacing: '0.25em', textTransform: 'uppercase', color: '#A97B3F', fontSize: 11, fontWeight: 700, margin: '8px 0 0' }}>
                      {g.product_type === 'gift_set' ? 'Gift Set' : 'Glassware'}
                    </p>
                  </div>
                ) : (
                  <div style={{ background: '#A97B3F', color: '#142733', padding: '28px 20px 20px', textAlign: 'center' }}>
                    <p style={{ letterSpacing: '0.25em', textTransform: 'uppercase', fontSize: 11, fontWeight: 700, margin: 0 }}>
                      {g.product_type === 'gift_set' ? 'Gift Set' : 'Glassware'}
                    </p>
                    <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 30, margin: '8px 0 0', lineHeight: 1.1 }}>{g.name}</p>
                  </div>
                )}
                                <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                                    <a href={`/shop/${g.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                    <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 24, margin: '0 0 8px', lineHeight: 1.15 }}>{g.name}</p>
                  </a>
                  {g.description && <p style={{ fontSize: 14, margin: '0 0 12px', opacity: 0.8, lineHeight: 1.6 }}>{g.description.slice(0, 160)}</p>}
                  <div style={{ marginTop: 'auto', paddingTop: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(20,39,51,0.1)' }}>
                    <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 28, fontWeight: 600 }}>£{price.toFixed(2)}</span>
                    <span style={{ fontSize: 13, fontWeight: 700 }}>{inStock ? 'In Stock' : 'Out of stock'}</span>
                  </div>
                  <button
                    onClick={() => addToBasket(`gift-${g.id}`)}
                    disabled={!inStock}
                    style={{ marginTop: 12, background: justAdded === `gift-${g.id}` ? '#A97B3F' : inStock ? '#142733' : '#ccc', color: '#F3EBDD', padding: '12px', borderRadius: 8, fontWeight: 700, cursor: inStock ? 'pointer' : 'not-allowed', border: 'none' }}
                    >
                    {justAdded === `gift-${g.id}` ? 'Added ✓' : inStock ? 'Add to Basket' : 'Out of stock'}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}