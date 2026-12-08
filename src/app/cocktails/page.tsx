'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../../../lib/supabase'

type Rum = {
  id: number
  name: string
  island: string | null
  best_serve: string | null
  flavours: string[] | null
  price: number | null
}

const COCKTAILS: Record<string, { ingredients: string[], method: string, garnish: string }> = {
  'Daiquiri': {
    ingredients: ['50ml white / light rum', '25ml fresh lime juice', '15ml sugar syrup'],
    method: 'Shake all with ice, strain into a chilled coupe.',
    garnish: 'Lime wheel',
  },
  'Rum Punch': {
    ingredients: ['50ml dark rum', '25ml fresh lime juice', '25ml orange juice', '15ml sugar syrup', 'Dash of Angostura bitters', 'Grated nutmeg'],
    method: 'Shake with ice, strain over fresh ice in a highball.',
    garnish: 'Orange slice + nutmeg',
  },
  'Old Fashioned': {
    ingredients: ['50ml aged rum', '10ml demerara sugar syrup', '2 dashes Angostura bitters', 'Orange peel'],
    method: 'Stir with ice for 30 seconds, strain over one large cube.',
    garnish: 'Orange peel, expressed',
  },
  'Neat': {
    ingredients: ['50ml aged rum', 'A few drops of water (optional)'],
    method: 'Pour into a tulip / Glencairn glass. Let it breathe 2 minutes.',
    garnish: 'Nothing — just the rum',
  },
  'Ginger Beer': {
    ingredients: ['50ml spiced rum', '150ml ginger beer', 'Lime wedge'],
    method: 'Build over ice in a highball, stir gently.',
    garnish: 'Lime wedge',
  },
  'Mojito': {
    ingredients: ['50ml light rum', '25ml lime juice', '15ml sugar syrup', 'Fresh mint', 'Soda water'],
    method: 'Muddle mint + lime + sugar, add rum + ice, top with soda.',
    garnish: 'Mint sprig + lime',
  },
  'Ti Punch': {
    ingredients: ['60ml agricole / light rum', '10ml cane syrup', 'Lime coin'],
    method: 'Build in a small glass, stir, add ice if you like.',
    garnish: 'Lime coin, squeezed',
  },
}

export default function Cocktails() {
  const [rums, setRums] = useState<Rum[]>([])
  const [selectedServe, setSelectedServe] = useState('Daiquiri')

  useEffect(() => {
    supabase
      .from('rums')
      .select('id, name, island, best_serve, flavours, price')
      .eq('is_active', true)
      .order('name')
      .then(({ data }: any) => { if (data) setRums(data) })
  }, [])

  const cocktail = COCKTAILS[selectedServe] || COCKTAILS['Daiquiri']
  const matchingRums = rums.filter((r) => r.best_serve === selectedServe)

  return (
    <div>
      <p style={{ letterSpacing: '0.3em', textTransform: 'uppercase', color: '#A97B3F', fontSize: 13, fontWeight: 700 }}>Cocktails</p>
      <h1 style={{ fontSize: 44, margin: '12px 0 8px' }}>Make it at home</h1>
      <p style={{ opacity: 0.85 }}>Pick a serve — we&apos;ll show you the recipe + which of our rums is best for it.</p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 20 }}>
        {Object.keys(COCKTAILS).map((serve) => (
          <button
            key={serve}
            onClick={() => setSelectedServe(serve)}
            style={{
              padding: '10px 18px', borderRadius: 20, cursor: 'pointer', fontWeight: 700,
              background: selectedServe === serve ? '#142733' : '#F3EBDD',
              color: selectedServe === serve ? '#F3EBDD' : '#142733',
              border: '1px solid #142733',
            }}
          >
            {serve}
          </button>
        ))}
      </div>

      <div className="card" style={{ marginTop: 24 }}>
        <h2 style={{ fontSize: 32, margin: '0 0 12px' }}>{selectedServe}</h2>
        <h3 style={{ margin: '12px 0 6px' }}>Ingredients</h3>
        <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.8 }}>
          {cocktail.ingredients.map((ing) => <li key={ing}>{ing}</li>)}
        </ul>
        <h3 style={{ margin: '16px 0 6px' }}>Method</h3>
        <p style={{ margin: 0, lineHeight: 1.6 }}>{cocktail.method}</p>
        <p style={{ margin: '12px 0 0', fontStyle: 'italic' }}>Garnish: {cocktail.garnish}</p>
      </div>

      <h3 style={{ marginTop: 28 }}>Best rums for a {selectedServe}</h3>
      {matchingRums.length === 0 ? (
        <p style={{ opacity: 0.8 }}>No rum is tagged as best for {selectedServe} yet — try Daiquiri, Neat, or Rum Punch.</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16, marginTop: 12 }}>
          {matchingRums.map((rum) => (
            <div key={rum.id} className="card">
              <h4 style={{ fontSize: 22, margin: '0 0 6px' }}>{rum.name}</h4>
              <p style={{ fontSize: 14, margin: '4px 0', opacity: 0.85 }}>{rum.island || ''}</p>
              {rum.flavours && <p style={{ fontSize: 14, margin: '4px 0' }}>Flavours: {rum.flavours.join(', ')}</p>}
              <p style={{ fontSize: 18, fontWeight: 700, margin: '10px 0 0' }}>{rum.price ? `£${Number(rum.price).toFixed(2)}` : ''}</p>
              <a href="/shop" style={{ color: '#142733', fontWeight: 700, fontSize: 14 }}>View in Shop →</a>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}