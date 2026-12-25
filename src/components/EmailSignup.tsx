'use client'

import { useState } from 'react'
import { supabase } from '../../lib/supabase'

export default function EmailSignup({ source = 'footer' }: { source?: string }) {
  const [email, setEmail] = useState('')
  const [firstName, setFirstName] = useState('')
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (!email.includes('@')) {
      setError('Please enter a valid email.')
      return
    }
    const { error } = await supabase
      .from('email_signups')
      .insert([{ email: email.trim().toLowerCase(), first_name: firstName.trim() || null, source }])
    if (error) {
      if (error.code === '23505') {
        setDone(true)
      } else {
        setError(error.message)
      }
      return
    }
    setDone(true)
        // Send welcome email via Resend
    try {
      await fetch('/api/welcome', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim().toLowerCase(), firstName: firstName.trim() || null }),
      });
    } catch {
      // Don't block signup if email fails
    }
  }

  if (done) {
    return (
      <p style={{ color: '#C9A86A', fontWeight: 700, margin: 0 }}>
        Thanks{firstName.trim() ? `, ${firstName.trim()}` : ''} – you&apos;re on the list! We&apos;ll be in touch.
      </p>
    )
  }

  return (
    <form onSubmit={submit} style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 10 }}>
      <input
        type="text"
        value={firstName}
        onChange={(e) => setFirstName(e.target.value)}
        placeholder="First name (optional)"
        autoComplete="given-name"
        style={{ flex: 1, minWidth: 140, background: '#fff', color: '#142733' }}
      />
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email"
        autoComplete="email"
        required
        style={{ flex: 1, minWidth: 180, background: '#fff', color: '#142733' }}
      />
      <button type="submit" style={{ background: '#A97B3F', color: '#142733', padding: '12px 18px', borderRadius: 8, fontWeight: 700, cursor: 'pointer', border: 'none' }}>
        Sign up
      </button>
      {error && <p style={{ width: '100%', color: '#ff9999', fontSize: 13, margin: 0 }}>{error}</p>}
    </form>
  )
}