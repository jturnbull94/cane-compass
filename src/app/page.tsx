'use client'

export const dynamic = 'force-dynamic'

import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'

type Rum = {
  id: number
  name: string
  island: string
  funk: number
  sweetness: string
  oak: number
  flavours: string[]
  price: number
  abv: number
  best_serve: string
  description: string
}

export default function Home() {
  const [rums, setRums] = useState<Rum[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function loadRums() {
      setLoading(true)
      setError(null)

      const { data, error } = await supabase
        .from('rums')
        .select('*')
        .order('name')

      if (error) {
        setError(error.message)
        setRums([])
      } else {
        setRums(data || [])
      }

      setLoading(false)
    }

    loadRums()
  }, [])

  // 1. LOADING STATE - never blank
  if (loading) {
    return (
      <main style={{ padding: 24, fontFamily: 'sans-serif' }}>
        <h1>Cane Compass</h1>
        <p>Loading…</p>
      </main>
    )
  }

  // 2. ERROR STATE - show the actual error, don't hide it
  if (error) {
    return (
      <main style={{ padding: 24, fontFamily: 'sans-serif' }}>
        <h1>Cane Compass</h1>
        <p style={{ color: 'red' }}>Error loading rums: {error}</p>
        <p>Check Supabase Table Editor + .env.local keys, then refresh.</p>
      </main>
    )
  }

  // 3. EMPTY STATE - table is working, but no rows
  if (rums.length === 0) {
    return (
      <main style={{ padding: 24, fontFamily: 'sans-serif' }}>
        <h1>Cane Compass</h1>
        <p>No rums found. The query worked, but the table is empty.</p>
      </main>
    )
  }

  // 4. SUCCESS STATE
  return (
    <main style={{ padding: 24, fontFamily: 'sans-serif' }}>
      <h1>Cane Compass</h1>
      <p>{rums.length} rums in the shop</p>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {rums.map((rum) => (
          <li key={rum.id} style={{ borderBottom: '1px solid #ddd', padding: '16px 0' }}>
            <strong>{rum.name}</strong>
            <br />
            {rum.island} — Funk: {rum.funk}/5 — Sweetness: {rum.sweetness}
            <br />
            Best serve: {rum.best_serve}
            <br />
            £{rum.price}
          </li>
        ))}
      </ul>
    </main>
  )
}