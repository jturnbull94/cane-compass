'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../../../lib/supabase'

type Cocktail = {
  id: number
  name: string
  rum_name: string | null
  style: string | null
  difficulty: string | null
  glass: string | null
  garnish: string | null
  ingredients: string[]
  method: string | null
}

export default function Cocktails() {
  const [cocktails, setCocktails] = useState<Cocktail[]>([])
  const [styleFilter, setStyleFilter] = useState('All')
  const [difficultyFilter, setDifficultyFilter] = useState('All')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase
      .from('cocktails')
      .select('*')
      .eq('is_active', true)
      .order('name')
      .then(({ data }: any) => {
        if (data) setCocktails(data)
        setLoading(false)
      })
  }, [])

  const filtered = cocktails.filter((c) => {
    if (styleFilter !== 'All' && c.style !== styleFilter) return false
    if (difficultyFilter !== 'All' && c.difficulty !== difficultyFilter) return false
    return true
  })

  if (loading) return <p>Loading cocktails...</p>

  return (
    <div>
      <p style={{ letterSpacing: '0.3em', textTransform: 'uppercase', color: '#A97B3F', fontSize: 13, fontWeight: 700 }}>Cocktails</p>
      <h1 style={{ fontSize: 44, margin: '12px 0 8px' }}>Cocktails</h1>
      <p style={{ opacity: 0.85, marginBottom: 20 }}>Real recipes, matched to rums we actually stock. Make them at home.</p>

      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 24 }}>
        <label style={{ fontWeight: 700, fontSize: 14, display: 'flex', alignItems: 'center', gap: 6 }}>
          Style:
          <select value={styleFilter} onChange={(e) => setStyleFilter(e.target.value)} style={{ padding: '8px 12px', borderRadius: 6, border: '1px solid #142733' }}>
            <option>All</option>
            <option>Classic</option>
            <option>Tiki</option>
            <option>Sipping</option>
          </select>
        </label>
        <label style={{ fontWeight: 700, fontSize: 14, display: 'flex', alignItems: 'center', gap: 6 }}>
          Difficulty:
          <select value={difficultyFilter} onChange={(e) => setDifficultyFilter(e.target.value)} style={{ padding: '8px 12px', borderRadius: 6, border: '1px solid #142733' }}>
            <option>All</option>
            <option>Easy</option>
            <option>Medium</option>
          </select>
        </label>
      </div>

      {filtered.length === 0 ? (
        <p>No cocktails match those filters. Try All / All.</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
          {filtered.map((c) => (
            <div key={c.id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
              <p style={{ letterSpacing: '0.2em', textTransform: 'uppercase', color: '#A97B3F', fontSize: 11, fontWeight: 700, margin: 0 }}>{c.style} • {c.difficulty}</p>
              <h2 style={{ fontSize: 28, margin: '8px 0 4px' }}>{c.name}</h2>
              <p style={{ fontSize: 14, opacity: 0.8, margin: '0 0 12px' }}>
                <strong>Rum:</strong> {c.rum_name || 'Any rum'} • <strong>Glass:</strong> {c.glass || '—'} • <strong>Garnish:</strong> {c.garnish || '—'}
              </p>
              <p style={{ fontWeight: 700, fontSize: 14, margin: '0 0 6px' }}>Ingredients:</p>
              <ul style={{ margin: '0 0 12px', paddingLeft: 18, fontSize: 14, lineHeight: 1.6 }}>
                {(c.ingredients || []).map((ing, i) => <li key={i}>{ing}</li>)}
              </ul>
              <p style={{ fontSize: 14, lineHeight: 1.6, opacity: 0.85, margin: '0 0 16px' }}>{c.method}</p>
              <a href="/shop" style={{ marginTop: 'auto', background: '#142733', color: '#F3EBDD', padding: '10px', borderRadius: 6, fontWeight: 700, textAlign: 'center', textDecoration: 'none' }}>
                Shop the rum →
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}