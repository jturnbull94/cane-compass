'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../../../lib/supabase'

type Rum = {
  id: number
  name: string
  sku: string | null
  island: string | null
  brand: string | null
  price: number | null
  flavours: string[] | null
  still: string | null
  funk: number | null
  sweetness: string | null
  oak: number | null
  abv: number | null
  best_serve: string | null
  description: string | null
}

function Dots({ value }: { value: number | null }) {
  const v = value || 0
  return <span>{'●'.repeat(v)}{'○'.repeat(5 - v)} ({v}/5)</span>
}

export default function Compare() {
  const [rums, setRums] = useState<Rum[]>([])
  const [leftId, setLeftId] = useState('')
  const [rightId, setRightId] = useState('')

  useEffect(() => {
    supabase.from('rums').select('*').order('name').then(({ data }) => {
      if (data) {
        setRums(data)
        if (data.length >= 2) {
          setLeftId(String(data[0].id))
          setRightId(String(data[1].id))
        }
      }
    })
  }, [])

  const left = rums.find((r) => String(r.id) === leftId)
  const right = rums.find((r) => String(r.id) === rightId)

  const selectStyle = {
    width: '100%', padding: 12, marginTop: 8, borderRadius: 6,
    border: '1px solid #A97B3F', fontFamily: 'DM Sans, sans-serif', fontSize: 16, background: '#FFFDF8',
  } as React.CSSProperties

  function Row({ label, leftVal, rightVal }: { label: string; leftVal: React.ReactNode; rightVal: React.ReactNode }) {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, padding: '12px 0', borderBottom: '1px solid #F3EBDD', alignItems: 'center' }}>
        <div style={{ fontWeight: 700, color: '#142733' }}>{label}</div>
        <div>{leftVal}</div>
        <div>{rightVal}</div>
      </div>
    )
  }

  return (
    <div>
      <p style={{ letterSpacing: '0.3em', textTransform: 'uppercase', color: '#A97B3F', fontSize: 13, fontWeight: 700 }}>Compare</p>
      <h1 style={{ fontSize: 44, margin: '12px 0 8px' }}>Which one wins?</h1>
      <p style={{ opacity: 0.85, marginBottom: 24 }}>Pick two rums, see them side-by-side.</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div className="card">
          <label style={{ fontWeight: 700 }}>Rum 1</label>
          <select value={leftId} onChange={(e) => setLeftId(e.target.value)} style={selectStyle}>
            {rums.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
        </div>
        <div className="card">
          <label style={{ fontWeight: 700 }}>Rum 2</label>
          <select value={rightId} onChange={(e) => setRightId(e.target.value)} style={selectStyle}>
            {rums.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
        </div>
      </div>

      {left && right && (
        <div className="card" style={{ marginTop: 20 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, paddingBottom: 12, borderBottom: '2px solid #142733' }}>
            <div></div>
            <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 24, fontWeight: 600 }}>{left.name}</div>
            <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 24, fontWeight: 600 }}>{right.name}</div>
          </div>

{/* Photo row */}
<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', padding: '16px 0', borderBottom: '1px solid rgba(20,39,51,0.1)', alignItems: 'center' }}>
  <strong>Photo</strong>
  {[left, right].map((r: any, i: number) => (
  <div key={i} style={{ textAlign: 'center' }}>
    {r?.sku ? (
      <img
        src={`/rum/${r.sku}.jpg`}
        alt={r.name}
          style={{ width: 160, height: 220, objectFit: 'contain', background: '#fff', borderRadius: 6, padding: 8 }}
          onError={(e: any) => {
            const img = e.currentTarget
            if (img.src.endsWith('.jpg')) img.src = `/rum/${r.sku}.png`
else if (img.src.endsWith('.png')) img.src = `/rum/${r.sku}.avif`
else if (img.src.endsWith('.avif')) img.src = `/rum/${r.sku}.webp`
else img.style.display = 'none'
          }}
        />
      ) : (
        
        <span style={{ opacity: 0.6 }}>No photo</span>
      )}
    </div>
  ))}
</div>

{/* Price row */}
<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', padding: '12px 0', borderBottom: '1px solid rgba(20,39,51,0.08)' }}>
  <strong>Price</strong>
  <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 24, fontWeight: 600 }}>£{Number((left as any)?.price || 0).toFixed(2)}</span>
  <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 24, fontWeight: 600 }}>£{Number((right as any)?.price || 0).toFixed(2)}</span>
</div>

{/* Flavours row */}
<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', padding: '12px 0', borderBottom: '1px solid rgba(20,39,51,0.08)' }}>
  <strong>Flavours</strong>
  <span>{((left as any)?.flavours || []).join(', ') || '—'}</span>
  <span>{((right as any)?.flavours || []).join(', ') || '—'}</span>
</div>

{/* Still row */}
<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', padding: '12px 0', borderBottom: '1px solid rgba(20,39,51,0.08)' }}>
  <strong>Still</strong>
  <span>{(left as any)?.still || '—'}</span>
  <span>{(right as any)?.still || '—'}</span>
</div>

          <Row label="Island" leftVal={left.island || '—'} rightVal={right.island || '—'} />
          <Row label="Funk" leftVal={<Dots value={left.funk} />} rightVal={<Dots value={right.funk} />} />
          <Row label="Sweetness" leftVal={<span style={{ textTransform: 'capitalize' }}>{left.sweetness || '—'}</span>} rightVal={<span style={{ textTransform: 'capitalize' }}>{right.sweetness || '—'}</span>} />
          <Row label="Oak" leftVal={<Dots value={left.oak} />} rightVal={<Dots value={right.oak} />} />
          <Row label="ABV" leftVal={left.abv ? `${left.abv}%` : '—'} rightVal={right.abv ? `${right.abv}%` : '—'} />
          <Row label="Best for" leftVal={left.best_serve || '—'} rightVal={right.best_serve || '—'} />
          {/* Add to Basket row */}
<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', padding: '16px 0 0', alignItems: 'center' }}>
  <strong></strong>
  {[left, right].map((r: any, i: number) => (
    <button
      key={i}
      onClick={() => {
        const saved = JSON.parse(localStorage.getItem('cane-compass-basket') || '[]')
        saved.push(`rum-${r.id}`)
        localStorage.setItem('cane-compass-basket', JSON.stringify(saved))
        alert(`${r.name} added to basket`)
      }}
      style={{ background: '#142733', color: '#F3EBDD', padding: '12px', borderRadius: 6, fontWeight: 700, cursor: 'pointer', border: 'none', margin: '0 8px' }}
    >
      Add to Basket →
    </button>
  ))}
</div>

          {leftId === rightId && (
            <p style={{ marginTop: 16, fontStyle: 'italic', color: '#A97B3F' }}>
              You&apos;re comparing the same rum to itself — pick a different one on the right to see the difference.
            </p>
          )}
        </div>
      )}
    </div>
  )
}