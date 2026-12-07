'use client'


import { useEffect, useMemo, useState } from 'react'
import { supabase } from '../../../lib/supabase'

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

type ScoredRum = Rum & { score: number }

export default function Quiz() {
  const [allRums, setAllRums] = useState<Rum[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [island, setIsland] = useState<string>('Any')
  const [funk, setFunk] = useState<number>(3)
  const [sweetness, setSweetness] = useState<string>('medium')
  const [occasion, setOccasion] = useState<string>('sipping')

  // 1. Fetch ALL rums once - no filtering in Supabase anymore
  useEffect(() => {
    async function loadRums() {
      setLoading(true)
      setError(null)
      const { data, error } = await supabase.from('rums').select('*').order('name')
      if (error) {
        setError(error.message)
        setAllRums([])
      } else {
        setAllRums(data || [])
      }
      setLoading(false)
    }
    loadRums()
  }, [])

  // 2. SCORE + SORT in the browser - this is the new bit
  const scoredRums: ScoredRum[] = useMemo(() => {
    return allRums
      .map((rum) => {
        let score = 0

        // +1 if island matches - or if they said "Any", everyone gets it
        if (island === 'Any' || rum.island === island) score += 1

        // +1 if funk is within 1
        // e.g. they pick 4, rum is 3, 4 or 5 = +1
        if (Math.abs(rum.funk - funk) <= 1) score += 1

        // +1 if sweetness matches exactly
        if (rum.sweetness === sweetness) score += 1

        return { ...rum, score }
      })
      // Highest score first
      .sort((a, b) => b.score - a.score)
  }, [allRums, island, funk, sweetness])

  // --- 6. EMPTY STATE LOGIC ---
  const perfectMatches = scoredRums.filter((r) => r.score === 3)
  const hasPerfectMatch = perfectMatches.length > 0
  const closestMatches = scoredRums.filter((r) => r.score < 3).slice(0, 3)

  return (
    <main style={{ padding: 24, fontFamily: 'sans-serif', maxWidth: 700 }}>
      <h1>Find Your Rum</h1>
      <p>Answer 4 questions — we&apos;ll rank every rum for you.</p>

      <div style={{ border: '1px solid #ddd', padding: 20, borderRadius: 8, marginBottom: 24 }}>
        <div style={{ marginBottom: 20 }}>
          <label><strong>1. Which island?</strong></label>
          <br />
          <select value={island} onChange={(e) => setIsland(e.target.value)} style={{ padding: 8, width: '100%', marginTop: 6 }}>
            <option value="Any">Any island — surprise me</option>
            <option value="Jamaica">Jamaica</option>
            <option value="Barbados">Barbados</option>
            <option value="Guyana">Guyana</option>
            <option value="Cuba">Cuba</option>
            <option value="Venezuela">Venezuela</option>
          </select>
        </div>

        <div style={{ marginBottom: 20 }}>
          <label><strong>2. How funky do you like it?</strong></label>
          <br />
          <input type="range" min={1} max={5} value={funk} onChange={(e) => setFunk(Number(e.target.value))} style={{ width: '100%' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
            <span>1 — Clean & smooth</span>
            <strong>Funk: {funk} / 5</strong>
            <span>5 — Full funk</span>
          </div>
        </div>

        <div style={{ marginBottom: 20 }}>
          <label><strong>3. How sweet?</strong></label>
          <br />
          <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
            {['low', 'medium', 'high'].map((level) => (
              <button key={level} onClick={() => setSweetness(level)} style={{ padding: '8px 16px', borderRadius: 20, cursor: 'pointer', background: sweetness === level ? '#111' : '#fff', color: sweetness === level ? '#fff' : '#111', border: '1px solid #111', textTransform: 'capitalize' }}>
                {level}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label><strong>4. What&apos;s it for?</strong></label>
          <br />
          <select value={occasion} onChange={(e) => setOccasion(e.target.value)} style={{ padding: 8, width: '100%', marginTop: 6 }}>
            <option value="sipping">Sipping neat / on ice</option>
            <option value="mixing">Mixing cocktails</option>
            <option value="gifting">Gifting someone</option>
          </select>
        </div>
      </div>

            <h2>Your matches</h2>

      {loading && <p>Loading…</p>}
      {!loading && error && <p style={{ color: 'red' }}>Error: {error}</p>}

      {/* CASE 1: Table really is empty */}
      {!loading && !error && scoredRums.length === 0 && <p>No rums in the database yet.</p>}

      {/* CASE 2: No perfect match - show closest */}
      {!loading && !error && scoredRums.length > 0 && !hasPerfectMatch && (
        <>
          <div style={{ background: '#fff3cd', padding: 16, borderRadius: 8, marginBottom: 16 }}>
            <strong>No exact matches — here are the closest</strong>
            <br />
            Nothing scored 3/3 for {island} — Funk {funk}/5 — {sweetness}. These are the next-best, ranked by how close they are.
          </div>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {closestMatches.map((rum) => (
              <li key={rum.id} style={{ borderBottom: '1px solid #ddd', padding: '16px 0' }}>
                <strong>{rum.name}</strong>
                <span style={{ marginLeft: 8, background: '#eee', padding: '2px 8px', borderRadius: 20, fontSize: 12 }}>{rum.score}/3 match</span>
                <br />
                {rum.island} — Funk: {rum.funk}/5 — Sweetness: {rum.sweetness}
                <br />
                Best serve: {rum.best_serve} — £{rum.price}
              </li>
            ))}
          </ul>
        </>
      )}

      {/* CASE 3: We DO have perfect matches */}
      {!loading && !error && hasPerfectMatch && (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {perfectMatches.map((rum) => (
            <li key={rum.id} style={{ borderBottom: '1px solid #ddd', padding: '16px 0' }}>
              <strong>{rum.name}</strong>
              <span style={{ marginLeft: 8, background: '#111', color: '#fff', padding: '2px 8px', borderRadius: 20, fontSize: 12 }}>3/3 match</span>
              <br />
              {rum.island} — Funk: {rum.funk}/5 — Sweetness: {rum.sweetness}
              <br />
              Best serve: {rum.best_serve} — £{rum.price}
              <br />
              <span>⭐ Perfect match</span>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}