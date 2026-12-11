'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../../../lib/supabase'

type Rum = { id: number; name: string }
type Entry = {
  id: number
  rum_id: number
  rating: number
  notes: string | null
  created_at: string
  rum_name?: string
  rum?: string
  rums: { id?: number; name?: string; sku?: string }[] | { id?: number; name?: string; sku?: string } | null
}

export default function Journal() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [userEmail, setUserEmail] = useState<string | null>(null)
  const [userId, setUserId] = useState<string | null>(null)
  const [message, setMessage] = useState('')
  const [rums, setRums] = useState<Rum[]>([])
  const [selectedRum, setSelectedRum] = useState('')
  const [rating, setRating] = useState(3)
  const [notes, setNotes] = useState('')
  const [entries, setEntries] = useState<Entry[]>([])
  const [filterRum, setFilterRum] = useState('All')

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session?.user) {
        setUserEmail(data.session.user.email || null)
        setUserId(data.session.user.id)
      }
    })
    supabase.from('rums').select('id, name,sku').order('name').then(({ data }) => {
      if (data) setRums(data)
    })
  }, [])

  useEffect(() => {
    if (!userId) return
    supabase
      .from('journal_entries')
      .select('id, rum_id, rating, notes, created_at, rums(name, sku)')
      .eq('profile_id', userId)
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        if (data) setEntries(data as Entry[])
      })
  }, [userId])

  async function handleSignUp() {
    const { error } = await supabase.auth.signUp({ email, password })
    setMessage(error ? error.message : 'Check your email to confirm, then log in.')
  }

  async function handleLogin() {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) { setMessage(error.message); return }
    if (data.user) {
      setUserEmail(data.user.email || null)
      setUserId(data.user.id)
      // Ensure profile exists
      await supabase.from('profiles').upsert({
        id: data.user.id,
        display_name: (data.user.email || '').split('@')[0],
      })
      setMessage('Logged in!')
    }
  }

  async function handleLogout() {
    await supabase.auth.signOut()
    setUserEmail(null); setUserId(null); setEntries([]); setMessage('Logged out.')
  }

  async function handleSaveTasting(e: React.FormEvent) {
    e.preventDefault()
    if (!userId || !selectedRum) { setMessage('Pick a rum first.'); return }
    const { data, error } = await supabase
      .from('journal_entries')
      .insert({ profile_id: userId, rum_id: Number(selectedRum), rating, notes: notes || null })
      .select('id, rum_id, rating, notes, created_at, rums(name)')
      .single()
    if (error) { setMessage(error.message); return }
    if (data) setEntries([data as Entry, ...entries])
    setNotes(''); setRating(3); setMessage('Tasting saved!')
  }

  // --- PASSPORT ---
  const totalRums = rums.length
  const tastedCount = new Set(entries.map((e) => e.rum_id)).size
  const passportPercent = totalRums === 0 ? 0 : Math.round((tastedCount / totalRums) * 100)
  function getPassportLabel(p: number) {
    if (p >= 75) return 'Master'
    if (p >= 50) return 'Connoisseur'
    if (p >= 25) return 'Voyager'
    return 'Explorer'
  }
  const passportLabel = getPassportLabel(passportPercent)

  const inputStyle = {
    width: '100%', padding: 12, marginTop: 8, borderRadius: 6,
    border: '1px solid #A97B3F', fontFamily: 'DM Sans, sans-serif', fontSize: 16, background: '#FFFDF8',
  } as React.CSSProperties

  if (!userEmail) {
    return (
      <div>
        <p style={{ letterSpacing: '0.3em', textTransform: 'uppercase', color: '#A97B3F', fontSize: 13, fontWeight: 700 }}>My Journal</p>
        <h1 style={{ fontSize: 44, margin: '12px 0' }}>Log your tastings.</h1>
        <p style={{ opacity: 0.85 }}>Log in to save tastings and build your passport.</p>
        <div className="card" style={{ maxWidth: 480 }}>
          <label style={{ fontWeight: 700 }}>Email</label>
          <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" style={inputStyle} />
          <label style={{ fontWeight: 700, display: 'block', marginTop: 16 }}>Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" style={inputStyle} />
          <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
            <button onClick={handleLogin} style={{ flex: 1, background: '#142733', color: '#F3EBDD', padding: 12, borderRadius: 6, fontWeight: 700 }}>Log in</button>
            <button onClick={handleSignUp} style={{ flex: 1, background: 'transparent', color: '#142733', border: '1px solid #A97B3F', padding: 12, borderRadius: 6, fontWeight: 700 }}>Sign up</button>
          </div>
          {message && <p style={{ marginTop: 12 }}>{message}</p>}
        </div>
      </div>
    )
  }

  return (
    <div>
      <p style={{ letterSpacing: '0.3em', textTransform: 'uppercase', color: '#A97B3F', fontSize: 13, fontWeight: 700 }}>My Journal</p>
      <h1 style={{ fontSize: 44, margin: '12px 0 8px' }}>Welcome back.</h1>
      <p>Logged in as <strong>{userEmail}</strong> — <button onClick={handleLogout} style={{ background: 'none', border: 'none', color: '#142733', textDecoration: 'underline', cursor: 'pointer', fontWeight: 700 }}>Log out</button></p>

      {/* PASSPORT */}
      <div className="card" style={{ border: '2px solid #142733' }}>
        <p style={{ letterSpacing: '0.2em', textTransform: 'uppercase', color: '#A97B3F', fontSize: 12, fontWeight: 700, margin: 0 }}>🛂 Your Passport — {passportLabel}</p>
        <p style={{ fontSize: 40, margin: '8px 0', fontFamily: 'Cormorant Garamond, serif', fontWeight: 600 }}>{passportPercent}%</p>
        <p style={{ margin: '0 0 12px' }}>{tastedCount} of {totalRums} rums tasted</p>
        <div style={{ background: '#F3EBDD', height: 12, borderRadius: 6, overflow: 'hidden' }}>
          <div style={{ background: '#A97B3F', height: 12, width: `${passportPercent}%` }} />
        </div>
        <p style={{ fontSize: 13, margin: '12px 0 0', opacity: 0.8 }}>0–24% Explorer • 25–49% Voyager • 50–74% Connoisseur • 75%+ Master</p>
      </div>

      {/* LOG A TASTING */}
      <form onSubmit={handleSaveTasting} className="card" style={{ marginTop: 20 }}>
        <h2 style={{ fontSize: 28, margin: '0 0 12px' }}>Log a tasting</h2>
        <label style={{ fontWeight: 700 }}>Which rum?</label>
        <select value={selectedRum} onChange={(e) => setSelectedRum(e.target.value)} style={inputStyle}>
          <option value="">— Pick a rum —</option>
          {rums.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
        </select>
        <label style={{ fontWeight: 700, display: 'block', marginTop: 16 }}>Rating — {rating}/5</label>
        <input type="range" min={1} max={5} value={rating} onChange={(e) => setRating(Number(e.target.value))} style={{ width: '100%', accentColor: '#142733' }} />
        <label style={{ fontWeight: 700, display: 'block', marginTop: 12 }}>Notes</label>
        <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Funky, oaky, vanilla..." rows={3} style={inputStyle} />
        <button type="submit" style={{ background: '#142733', color: '#F3EBDD', padding: '14px 28px', borderRadius: 6, fontWeight: 700, width: '100%', marginTop: 16 }}>Save tasting</button>
        {message && <p style={{ marginTop: 12 }}>{message}</p>}
      </form>

      {/* PAST TASTINGS */}
      <div style={{ marginTop: 24 }}>
  <label style={{ fontWeight: 700, display: 'block', marginBottom: 8 }}>Filter by rum:</label>
  <select value={filterRum} onChange={(e) => setFilterRum(e.target.value)} style={inputStyle}>
    <option value="All">All rums</option>
   {[...new Set(entries.map((entry: any) => Array.isArray(entry.rums) ? entry.rums[0]?.name : entry.rums?.name || entry.rum_name || entry.rum))].filter(Boolean).map((name: any) => (
  <option key={String(name)} value={name}>{name}</option>
))}
  </select>
</div>
      <h2 style={{ fontSize: 32, marginTop: 32 }}>My tastings ({entries.length})</h2>
      {entries.length === 0 && <p>No tastings yet — log your first one above.</p>}
      <div style={{ display: 'grid', gap: 12 }}>
        {entries.filter((entry: any) => {
  const name = Array.isArray(entry.rums) ? entry.rums[0]?.name : entry.rums?.name || entry.rum_name || entry.rum
  return filterRum === 'All' || name === filterRum
}).map((entry) => (
          <div key={entry.id} className="card" style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
  {(() => {
    const rum = Array.isArray(entry.rums) ? entry.rums[0] : entry.rums
    const sku = rum?.sku || rum?.id
    if (!sku) return null
    return (
      <img
        src={`/rum/${sku}.jpg`}
        alt={rum?.name || ''}
        style={{ width: 70, height: 95, objectFit: 'contain', background: '#fff', borderRadius: 6, padding: 4, flexShrink: 0 }}
        onError={(e: any) => {
          const img = e.currentTarget
          if (img.src.endsWith('.jpg')) img.src = `/rum/${sku}.png`
          else if (img.src.endsWith('.png')) img.src = `/rum/${sku}.avif`
          else if (img.src.endsWith('.avif')) img.src = `/rum/${sku}.webp`
          else img.style.display = 'none'
        }}
      />
    )
  })()}
  <div style={{ flex: 1 }}>
    <strong style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 22 }}>
      {Array.isArray(entry.rums) ? entry.rums[0]?.name : entry.rums?.name || entry.rum_name || entry.rum
}
    </strong>
    <span> — {'★'.repeat(entry.rating)} ({entry.rating}/5)</span>
    <br />
    {entry.notes && <span>{entry.notes}<br /></span>}
    <span style={{ fontSize: 13, opacity: 0.7 }}>{new Date(entry.created_at).toLocaleDateString('en-GB')}</span>
    <br />
    <button
      onClick={async () => {
        if (!confirm(`Delete tasting for ${Array.isArray(entry.rums) ? entry.rums[0]?.name : 'this rum'}?`)) return
        await supabase.from('tastings').delete().eq('id', entry.id)
        setEntries((prev: any) => prev.filter((x: any) => x.id !== entry.id))
      }}
      style={{ background: 'none', border: 'none', color: '#B91C1C', fontWeight: 700, cursor: 'pointer', padding: 0, marginTop: 6, fontSize: 14 }}
    >
      Delete
    </button>
  </div>
</div>
        ))}
      </div>
    </div>
  )
}