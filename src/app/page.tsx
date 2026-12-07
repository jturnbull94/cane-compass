'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'

type Rum = {
  id: number
  name: string
  island: string | null
  funk: number | null
  sweetness: string | null
  oak: number | null
  abv: number | null
  best_serve: string | null
}

export default function Home() {
  const [rums, setRums] = useState<Rum[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function loadRums() {
      const { data, error } = await supabase
        .from('rums')
        .select('*')
        .order('name')

      if (error) setError(error.message)
      else setRums(data || [])
      setLoading(false)
    }
    loadRums()
  }, [])

  if (loading) return <p>Loading rums...</p>
  if (error) return <p style={{ color: 'red' }}>Error loading rums: {error}</p>

  return (
    <div>
      {/* HERO */}
      <div style={{ textAlign: 'center', padding: '48px 16px 32px' }}>
        <img src="/logo-full.png" alt="Cane Compass" style={{ maxWidth: 320, width: '100%', height: 'auto', marginBottom: 16 }} />
        <p style={{ letterSpacing: '0.3em', textTransform: 'uppercase', color: '#A97B3F', fontSize: 13, fontWeight: 700, margin: 0 }}>
          Discover Caribbean Rum
        </p>
        <h1 style={{ fontSize: 52, margin: '12px 0', lineHeight: 1.1 }}>
          Find your next favourite rum.
        </h1>
        <p style={{ fontSize: 18, maxWidth: 600, margin: '0 auto 24px', opacity: 0.85 }}>
          A carefully chosen collection, with stories and tasting notes to help you explore.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="/quiz" style={{ background: '#142733', color: '#F3EBDD', padding: '14px 28px', borderRadius: 6, textDecoration: 'none', fontWeight: 600 }}>
            Help me choose →
          </a>
          <a href="#rums" style={{ background: 'transparent', color: '#142733', border: '1px solid #A97B3F', padding: '14px 28px', borderRadius: 6, textDecoration: 'none', fontWeight: 600 }}>
            Shop rum
          </a>
        </div>
      </div>

      {/* RUM GRID */}
      <h2 id="rums" style={{ fontSize: 32, marginTop: 40 }}>Start your exploration</h2>
      <p style={{ opacity: 0.8 }}>{rums.length} rums in the collection</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20, marginTop: 20 }}>
        {rums.map((rum) => (
          <div key={rum.id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
            <p style={{ letterSpacing: '0.2em', textTransform: 'uppercase', color: '#A97B3F', fontSize: 12, fontWeight: 700, margin: 0 }}>
              {rum.island || 'Caribbean'}
            </p>
            <h3 style={{ fontSize: 26, margin: '8px 0' }}>{rum.name}</h3>
            <p style={{ fontSize: 14, margin: '4px 0', opacity: 0.85 }}>
              Funk: {'●'.repeat(rum.funk || 0)}{'○'.repeat(5 - (rum.funk || 0))} &nbsp;•&nbsp;
              Oak: {'●'.repeat(rum.oak || 0)}{'○'.repeat(5 - (rum.oak || 0))}
            </p>
            <p style={{ fontSize: 14, margin: '4px 0', opacity: 0.85, textTransform: 'capitalize' }}>
              Sweetness: {rum.sweetness || '—'} &nbsp;•&nbsp; ABV: {rum.abv ? `${rum.abv}%` : '—'}
            </p>
            {rum.best_serve && (
              <p style={{ fontSize: 14, margin: '4px 0 16px', fontStyle: 'italic' }}>
                Best for: {rum.best_serve}
              </p>
            )}
            <a href="/quiz" style={{ marginTop: 'auto', color: '#142733', fontWeight: 700, textDecoration: 'none' }}>
              Find your match →
            </a>
          </div>
        ))}
      </div>
    </div>
  )
}