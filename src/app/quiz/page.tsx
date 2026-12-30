'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../../../lib/supabase'


type Rum = {
  id: number
  name: string
  slug: string | null
  island: string | null
  funk: number | null
  sweetness: string | null
  oak: number | null
  abv: number | null
  best_serve: string | null
  price: number | null
  price_pence: number | null
  is_active: boolean | null
}

type Result = Rum & { score: number }

export default function Quiz() {
  const [rums, setRums] = useState<Rum[]>([])
  const [island, setIsland] = useState('Any')
  const [funk, setFunk] = useState(3)
  const [sweetness, setSweetness] = useState('medium')
  const [occasion, setOccasion] = useState('sipping')
  const [results, setResults] = useState<Result[]>([])
  const [hasSearched, setHasSearched] = useState(false)
  const [islands, setIslands] = useState<string[]>([])
  const [budget, setBudget] = useState('any')
  const [experience, setExperience] = useState('any')
  const [saveEmail, setSaveEmail] = useState('')
  const [marketingConsent, setMarketingConsent] = useState(false)
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle')
  const [saveMessage, setSaveMessage] = useState('')

  useEffect(() => {
    async function load() {
      const { data } = await supabase.from('rums').select('*').order('name')
      if (data) {
        setRums(data)
        const unique = Array.from(new Set(data.map((r: Rum) => r.island).filter(Boolean))) as string[]
        setIslands(unique)
      }
    }
    load()
  }, [])

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()

    const scored = rums.map((rum) => {
      let score = 0
      if (island !== 'Any' && rum.island === island) score++
      if (rum.funk !== null && Math.abs(rum.funk - funk) <= 1) score++
      if (rum.sweetness === sweetness) score++
      // occasion is a hint for best_serve, not a hard filter
      return { ...rum, score }
    })

    scored.sort((a, b) => b.score - a.score)

let filteredScored = scored
if (budget === 'under30') filteredScored = filteredScored.filter((r: any) => Number(r.price) < 30)
if (budget === '30-45') filteredScored = filteredScored.filter((r: any) => Number(r.price) >= 30 && Number(r.price) <= 45)
if (budget === 'over45') filteredScored = filteredScored.filter((r: any) => Number(r.price) > 45)

// Show top 3, or all 3/3 if there are any
const top = filteredScored.filter((r) => r.score === 3)
const finalResults = top.length > 0 ? top.slice(0, 3) : filteredScored.slice(0, 3)
setResults(finalResults)
    setHasSearched(true)
    setSaveStatus('idle')
    setSaveMessage('')
    try {
      localStorage.setItem('cane_quiz_result', JSON.stringify({
        answers: { island, funk, sweetness, occasion, budget, experience },
        resultRumIds: finalResults.map((r) => r.id),
        savedAt: new Date().toISOString(),
      }))
    } catch {}
  }

  async function saveResult(e: React.FormEvent) {
    e.preventDefault()
    if (results.length === 0) return
    setSaveStatus('saving')
    setSaveMessage('')
    try {
      const res = await fetch('/api/quiz-result', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: saveEmail,
          answers: { island, funk, sweetness, occasion, budget, experience },
          resultRumIds: results.map((r) => r.id),
          marketingConsent,
          website: '',
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'Could not save your result')
      setSaveStatus('saved')
      setSaveMessage('Done — your result is on its way to ' + saveEmail.trim().toLowerCase())
    } catch (err: any) {
      setSaveStatus('error')
      setSaveMessage(err.message || 'Could not save your result')
    }
  }


  const selectStyle = {
    width: '100%',
    padding: 12,
    marginTop: 8,
    borderRadius: 6,
    border: '1px solid #A97B3F',
    fontFamily: 'DM Sans, sans-serif',
    fontSize: 16,
    background: '#FFFDF8',
  } as React.CSSProperties

  const labelStyle = {
    fontWeight: 700,
    color: '#142733',
    fontSize: 16,
  } as React.CSSProperties

  return (
    <div>
      <p style={{ letterSpacing: '0.3em', textTransform: 'uppercase', color: '#A97B3F', fontSize: 13, fontWeight: 700, margin: 0 }}>
        Help me choose
      </p>
      <h1 style={{ fontSize: 44, margin: '12px 0 8px' }}>Which rum is for you?</h1>
      <p style={{ fontSize: 18, opacity: 0.85, marginBottom: 24 }}>
        Start with your taste and budget. We&apos;ll find your match.
      </p>

      <form onSubmit={handleSearch} style={{ display: 'grid', gap: 16 }}>
        {/* ISLAND */}
        <div className="card">
          <label style={labelStyle}>Which island do you fancy?</label>
          <select value={island} onChange={(e) => setIsland(e.target.value)} style={selectStyle}>
            <option value="Any">Any island — surprise me</option>
            {islands.map((i) => (
              <option key={i} value={i}>{i}</option>
            ))}
          </select>
        </div>

        {/* FUNK */}
        <div className="card">
          <label style={labelStyle}>How funky? — {funk}/5</label>
          <p style={{ fontSize: 14, opacity: 0.7, margin: '4px 0' }}>1 = clean & smooth, 5 = full-on Jamaican funk</p>
          <input
            type="range"
            min={1}
            max={5}
            value={funk}
            onChange={(e) => setFunk(Number(e.target.value))}
            style={{ width: '100%', marginTop: 8, accentColor: '#142733' }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, opacity: 0.7 }}>
            <span>1 — Clean</span><span>3 — Balanced</span><span>5 — Funky</span>
          </div>
        </div>

        {/* SWEETNESS */}
        <div className="card">
          <label style={labelStyle}>How sweet?</label>
          <select value={sweetness} onChange={(e) => setSweetness(e.target.value)} style={selectStyle}>
            <option value="low">Low — dry, oaky</option>
            <option value="medium">Medium — balanced</option>
            <option value="high">High — sweet, rich</option>
          </select>
        </div>

        {/* OCCASION */}
        <div className="card">
          <label style={labelStyle}>What&apos;s it for?</label>
          <select value={occasion} onChange={(e) => setOccasion(e.target.value)} style={selectStyle}>
            <option value="sipping">Sipping — neat / on ice</option>
            <option value="mixing">Mixing — cocktails</option>
            <option value="gifting">Gifting — something special</option>
          </select>
        </div>

        <div className="card">
  <label style={labelStyle}>What&apos;s your budget?</label>
  <select value={budget} onChange={(e) => setBudget(e.target.value)} style={selectStyle}>
    <option value="any">Any — surprise me</option>
    <option value="under30">Under £30</option>
    <option value="30-45">£30 - £45</option>
    <option value="over45">Over £45 — treat me</option>
  </select>
</div>

<div className="card">
  <label style={labelStyle}>How do you like to drink it?</label>
  <select value={experience} onChange={(e) => setExperience(e.target.value)} style={selectStyle}>
    <option value="any">Any</option>
    <option value="new">New to rum — keep it smooth</option>
    <option value="explorer">Explorer — I want something different</option>
    <option value="geek">Rum geek — give me the funky stuff</option>
  </select>
</div>
        <button type="submit" style={{ background: '#142733', color: '#F3EBDD', padding: '14px 28px', borderRadius: 6, fontSize: 16, fontWeight: 700, width: '100%' }}>
          Find my rum →
        </button>
      </form>

      {/* RESULTS */}
      {hasSearched && (
        <div style={{ marginTop: 32 }}>
          <h2 style={{ fontSize: 32, margin: '0 0 16px' }}>Your matches</h2>
          {results.length === 0 && <p>No matches — try loosening your filters.</p>}
          <div style={{ display: 'grid', gap: 16 }}>
            {results.map((rum) => (
              <div key={rum.id} className="card">
                <p style={{ letterSpacing: '0.2em', textTransform: 'uppercase', color: '#A97B3F', fontSize: 12, fontWeight: 700, margin: 0 }}>
                  {rum.island} — {rum.score}/3 match
                </p>
                <h3 style={{ fontSize: 26, margin: '8px 0' }}>{rum.name}</h3>
                <p style={{ textTransform: 'capitalize', margin: '4px 0' }}>
                  Sweetness: {rum.sweetness} • Funk: {rum.funk}/5 • ABV: {rum.abv}%
                </p>
                {rum.best_serve && <p style={{ fontStyle: 'italic', margin: '4px 0 0' }}>Best for: {rum.best_serve}</p>}
                {rum.price_pence != null && (
                  <p style={{ fontSize: 18, fontWeight: 700, margin: '8px 0 0' }}>£{(rum.price_pence / 100).toFixed(2)}</p>
                )}
                {rum.slug && (
                  <p style={{ margin: '8px 0 0' }}>
                    <a href={`/shop/${rum.slug}`} style={{ color: '#142733', fontWeight: 700 }}>View this rum →</a>
                  </p>
                )}
              </div>
            ))}
          </div>
          <p style={{ fontSize: 14, opacity: 0.7, marginTop: 12 }}>
            Showing closest matches for: {island === 'Any' ? 'any island' : island}, funk {funk}, {sweetness} sweetness, for {occasion}.
          </p>
          {results.length > 0 && (
            <div className="card" style={{ marginTop: 20 }}>
              <h3 style={{ fontSize: 22, margin: '0 0 8px' }}>Email me my result</h3>
              <p style={{ fontSize: 15, opacity: 0.85, margin: '0 0 12px' }}>
                We&apos;ll send your matches so you can come back to them later.
              </p>
              {saveStatus === 'saved' ? (
                <p style={{ fontSize: 16, fontWeight: 700, margin: 0 }}>{saveMessage}</p>
              ) : (
                <form onSubmit={saveResult} style={{ display: 'grid', gap: 12 }}>
                  <input
                    type="email"
                    required
                    value={saveEmail}
                    onChange={(e) => setSaveEmail(e.target.value)}
                    placeholder="you@example.co.uk"
                    style={selectStyle}
                    aria-label="Email address"
                  />
                  <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 14, lineHeight: 1.5 }}>
                    <input
                      type="checkbox"
                      checked={marketingConsent}
                      onChange={(e) => setMarketingConsent(e.target.checked)}
                      style={{ marginTop: 3, width: 'auto', flexShrink: 0 }}
                    />
                    <span style={{ flex: 1 }}>Also send me occasional emails about new bottles, guides and offers. Optional, untick any time via unsubscribe.</span>
                  </label>
                  <button
                    type="submit"
                    disabled={saveStatus === 'saving'}
                    style={{ background: '#142733', color: '#F3EBDD', padding: '14px 28px', borderRadius: 6, fontSize: 16, fontWeight: 700, width: '100%' }}
                  >
                    {saveStatus === 'saving' ? 'Sending...' : 'Send my result →'}
                  </button>
                  {saveStatus === 'error' && (
                    <p style={{ color: '#b00020', fontSize: 14, margin: 0 }}>{saveMessage}</p>
                  )}
                </form>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}