'use client'


import { useEffect, useState } from 'react'
import { supabase } from '../../../lib/supabase'

type Rum = { id: number; name: string; island: string }
type Entry = {
  id: number
  rum_id: number
  rating: number
  notes: string | null
  created_at: string
  rums: { name: string } | null
}

export default function Journal() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [userEmail, setUserEmail] = useState<string | null>(null)
  const [userId, setUserId] = useState<string | null>(null)

  // --- 5. TASTING FORM STATE ---
  const [rums, setRums] = useState<Rum[]>([])
  const [entries, setEntries] = useState<Entry[]>([])
    // --- 7. PASSPORT LEVEL ---
  const totalRums = rums.length
  const tastedCount = new Set(entries.map((e) => e.rum_id)).size
  const passportPercent = totalRums === 0 ? 0 : Math.round((tastedCount / totalRums) * 100)

  function getPassportLabel(percent: number) {
    if (percent >= 75) return 'Master'
    if (percent >= 50) return 'Connoisseur'
    if (percent >= 25) return 'Voyager'
    return 'Explorer'
  }
  const passportLabel = getPassportLabel(passportPercent)
  const [selectedRumId, setSelectedRumId] = useState<string>('')
  const [rating, setRating] = useState<number>(4)
  const [notes, setNotes] = useState('')

  // Check login
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUserEmail(data.session?.user.email ?? null)
      setUserId(data.session?.user.id ?? null)
    })
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserEmail(session?.user.email ?? null)
      setUserId(session?.user.id ?? null)
    })
    return () => listener.subscription.unsubscribe()
  }, [])

  // Load rums for the dropdown + load my entries when logged in
  useEffect(() => {
    if (!userId) return
    async function load() {
      const { data: rumsData } = await supabase.from('rums').select('id, name, island').order('name')
      if (rumsData) {
        setRums(rumsData)
        if (!selectedRumId && rumsData.length > 0) setSelectedRumId(String(rumsData[0].id))
      }
      const { data: entriesData } = await supabase
        .from('journal_entries')
        .select('id, rating, notes, created_at, rums(name)')
        .eq('profile_id', userId)
        .order('created_at', { ascending: false })
      if (entriesData) setEntries(entriesData as unknown as Entry[])
    }
    load()
  }, [userId])

  async function handleSignUp() {
    setLoading(true); setMessage(null)
    const { data, error } = await supabase.auth.signUp({ email, password })
    if (error) { setMessage('Sign up error: ' + error.message); setLoading(false); return }
    const user = data.user
    if (user) {
      await supabase.from('profiles').insert({ id: user.id, display_name: email.split('@')[0] })
    }
    setMessage('Account created! Now click Log in.'); setLoading(false)
  }

  async function handleLogin() {
    setLoading(true); setMessage(null)
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) { setMessage('Log in error: ' + error.message); setLoading(false); return }
    const user = data.user
    if (user) {
      const { data: existing } = await supabase.from('profiles').select('id').eq('id', user.id).single()
      if (!existing) await supabase.from('profiles').insert({ id: user.id, display_name: email.split('@')[0] })
    }
    setMessage('Logged in!'); setLoading(false)
  }

  async function handleLogout() {
    await supabase.auth.signOut()
    setMessage('Logged out.')
    setEntries([])
  }

  // --- SAVE TASTING ---
  async function handleSaveTasting() {
    if (!userId) { setMessage('Log in first.'); return }
    if (!selectedRumId) { setMessage('Pick a rum first.'); return }

    setLoading(true); setMessage(null)

    const { data, error } = await supabase
      .from('journal_entries')
      .insert({
        profile_id: userId,
        rum_id: Number(selectedRumId),
        rating: rating,
        notes: notes,
      })
      .select('id, rum_id, rating, notes, created_at, rums(name)')
      .single()

    if (error) {
      setMessage('Save error: ' + error.message)
    } else {
      setMessage('Tasting saved!')
      setNotes('')
      if (data) setEntries((prev) => [data as unknown as Entry, ...prev])
    }
    setLoading(false)
  }

  // NOT LOGGED IN - show login form
  if (!userEmail) {
    return (
      <main style={{ padding: 24, fontFamily: 'sans-serif', maxWidth: 600 }}>
        <h1>My Journal</h1>
        <p>Log in to save rums you&apos;ve tried.</p>
        <div style={{ border: '1px solid #ddd', padding: 20, borderRadius: 8 }}>
          <div style={{ marginBottom: 16 }}>
            <label><strong>Email</strong></label><br />
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" style={{ padding: 10, width: '100%', marginTop: 6, boxSizing: 'border-box' }} />
          </div>
          <div style={{ marginBottom: 16 }}>
            <label><strong>Password</strong></label><br />
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 6 characters" style={{ padding: 10, width: '100%', marginTop: 6, boxSizing: 'border-box' }} />
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button onClick={handleSignUp} disabled={loading} style={{ padding: '10px 16px', cursor: 'pointer', flex: 1 }}>Sign up</button>
            <button onClick={handleLogin} disabled={loading} style={{ padding: '10px 16px', cursor: 'pointer', flex: 1, background: '#111', color: '#fff' }}>Log in</button>
          </div>
          {message && <p style={{ marginTop: 16, background: '#f5f5f5', padding: 12, borderRadius: 6 }}>{message}</p>}
        </div>
      </main>
    )
  }

  // LOGGED IN - show tasting form + my entries
  return (
    <main style={{ padding: 24, fontFamily: 'sans-serif', maxWidth: 700 }}>
      <h1>My Journal</h1>
      <p>Logged in as <strong>{userEmail}</strong></p>
      <button onClick={handleLogout} style={{ padding: '8px 12px', cursor: 'pointer', marginBottom: 20 }}>Log out</button>

      {/* PASSPORT */}
      <div style={{ border: '2px solid #111', padding: 20, borderRadius: 8, marginBottom: 24, background: '#f9f9f9' }}>
        <h2 style={{ marginTop: 0 }}>🛂 Your Passport — {passportLabel}</h2>
        <p style={{ fontSize: 32, margin: '8px 0' }}>{passportPercent}%</p>
        <p>{tastedCount} of {totalRums} rums tasted</p>

        {/* Progress bar */}
        <div style={{ background: '#ddd', height: 12, borderRadius: 6, overflow: 'hidden' }}>
          <div style={{ background: '#111', height: 12, width: `${passportPercent}%` }} />
        </div>

        <p style={{ fontSize: 13, marginBottom: 0 }}>
          0–24% Explorer • 25–49% Voyager • 50–74% Connoisseur • 75%+ Master
        </p>
      </div>
      
      {/* TASTING FORM */}
      <div style={{ border: '1px solid #ddd', padding: 20, borderRadius: 8, marginBottom: 24 }}>
        <h2 style={{ marginTop: 0 }}>Log a tasting</h2>

        <div style={{ marginBottom: 16 }}>
          <label><strong>Which rum?</strong></label><br />
          <select value={selectedRumId} onChange={(e) => setSelectedRumId(e.target.value)} style={{ padding: 10, width: '100%', marginTop: 6 }}>
            {rums.map((rum) => (
              <option key={rum.id} value={rum.id}>{rum.name} — {rum.island}</option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: 16 }}>
          <label><strong>Rating: {rating} / 5</strong></label><br />
          <input type="range" min={1} max={5} value={rating} onChange={(e) => setRating(Number(e.target.value))} style={{ width: '100%' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}><span>1 — Not for me</span><span>5 — Loved it</span></div>
        </div>

        <div style={{ marginBottom: 16 }}>
          <label><strong>What did you taste?</strong></label><br />
          <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Banana, caramel, funky, smooth..." rows={3} style={{ padding: 10, width: '100%', marginTop: 6, boxSizing: 'border-box' }} />
        </div>

        <button onClick={handleSaveTasting} disabled={loading} style={{ padding: '12px 20px', cursor: 'pointer', background: '#111', color: '#fff', border: 'none', width: '100%' }}>
          {loading ? 'Saving…' : 'Save tasting'}
        </button>

        {message && <p style={{ marginTop: 12, background: '#f5f5f5', padding: 12, borderRadius: 6 }}>{message}</p>}
      </div>

      {/* MY ENTRIES */}
      <h2>My tastings ({entries.length})</h2>
      {entries.length === 0 && <p>No tastings yet — log your first one above.</p>}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {entries.map((entry) => (
          <li key={entry.id} style={{ borderBottom: '1px solid #ddd', padding: '16px 0' }}>
            <strong>{entry.rums?.name || 'Unknown rum'}</strong> — {'⭐'.repeat(entry.rating)} ({entry.rating}/5)
            <br />
            {entry.notes}
            <br />
            <span style={{ fontSize: 12, color: '#666' }}>{new Date(entry.created_at).toLocaleDateString('en-GB')}</span>
          </li>
        ))}
      </ul>
    </main>
  )
}