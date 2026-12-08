'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../../../lib/supabase'

type Rum = {
  id: number
  name: string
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
}

export default function Shop() {
  const [rums, setRums] = useState<Rum[]>([])
  const [basket, setBasket] = useState<number[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase
      .from('rums')
      .select('id, name, island, brand, description, price, stock_quantity, is_active, still, flavours, best_serve, abv')
      .eq('is_active', true)
      .order('name')
      .then(({ data }: any) => {
        if (data) setRums(data)
        setLoading(false)
      })

    // Load basket from browser
    const saved = localStorage.getItem('cane-compass-basket')
    if (saved) setBasket(JSON.parse(saved))
  }, [])

  function addToBasket(id: number) {
    const next = [...basket, id]
    setBasket(next)
    localStorage.setItem('cane-compass-basket', JSON.stringify(next))
  }

  if (loading) return <p>Loading shop...</p>

  return (
    <div>
      <p style={{ letterSpacing: '0.3em', textTransform: 'uppercase', color: '#A97B3F', fontSize: 13, fontWeight: 700 }}>Shop</p>
      <h1 style={{ fontSize: 44, margin: '12px 0 8px' }}>Shop rum</h1>
      <p style={{ opacity: 0.85, marginBottom: 8 }}>
        A carefully chosen collection, with stories and tasting notes.
        {basket.length > 0 && <> — Basket: <strong>{basket.length} item{basket.length > 1 ? 's' : ''}</strong> <a href="/basket" style={{ color: '#142733', fontWeight: 700 }}>View basket →</a></>}
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20, marginTop: 24 }}>
        {rums.map((rum) => {
          const inStock = (rum.stock_quantity || 0) > 0
          return (
            <div key={rum.id} className="card" style={{ display: 'flex', flexDirection: 'column', opacity: inStock ? 1 : 0.6 }}>
              <p style={{ letterSpacing: '0.2em', textTransform: 'uppercase', color: '#A97B3F', fontSize: 12, fontWeight: 700, margin: 0 }}>
                {rum.island || 'Caribbean'} {rum.brand ? `• ${rum.brand}` : ''}
              </p>
              <h3 style={{ fontSize: 26, margin: '8px 0' }}>{rum.name}</h3>
              <p style={{ fontSize: 14, margin: '4px 0', opacity: 0.85 }}>
                {rum.still || ''}{rum.abv ? ` • ${rum.abv}% ABV` : ''}
              </p>
              {rum.flavours && rum.flavours.length > 0 && (
                <p style={{ fontSize: 14, margin: '4px 0' }}>
                  <strong>Flavours:</strong> {rum.flavours.join(', ')}
                </p>
              )}
              {rum.best_serve && (
                <p style={{ fontSize: 14, margin: '4px 0', fontStyle: 'italic' }}>
                  Best for: {rum.best_serve}
                </p>
              )}
              {rum.description && (
                <p style={{ fontSize: 14, margin: '8px 0', opacity: 0.8, lineHeight: 1.5 }}>
                  {rum.description.slice(0, 160)}{rum.description.length > 160 ? '…' : ''}
                </p>
              )}

              <div style={{ marginTop: 'auto', paddingTop: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 26, fontWeight: 600 }}>
                  {rum.price ? `£${Number(rum.price).toFixed(2)}` : '—'}
                </span>
                <span style={{ fontSize: 13, fontWeight: 700, color: inStock ? '#142733' : '#A97B3F' }}>
                  {inStock ? 'In Stock' : 'Out of stock'}
                </span>
              </div>

              <button
                onClick={() => addToBasket(rum.id)}
                disabled={!inStock}
                style={{
                  marginTop: 12, background: inStock ? '#142733' : '#ccc',
                  color: '#F3EBDD', padding: '12px', borderRadius: 6, fontWeight: 700, cursor: inStock ? 'pointer' : 'not-allowed',
                }}
              >
                {inStock ? 'Add to Basket' : 'Out of stock'}
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}