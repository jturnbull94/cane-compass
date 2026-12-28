'use client'

import { useEffect, useState } from 'react'

export default function Unsubscribe() {
  const [token, setToken] = useState<string | null>(null)
  const [state, setState] = useState<'ready' | 'working' | 'done' | 'error'>('ready')
  const [message, setMessage] = useState('')

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    setToken(params.get('token'))
  }, [])

  async function handleUnsubscribe() {
    if (!token) {
      setState('error')
      setMessage('This unsubscribe link is missing its token. Please use the link from the email.')
      return
    }

    setState('working')
    try {
      const res = await fetch('/api/unsubscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Something went wrong')
      setState('done')
    } catch (e: any) {
      setState('error')
      setMessage(e.message)
    }
  }

  return (
    <div>
      <p style={{ letterSpacing: '0.3em', textTransform: 'uppercase', color: '#A97B3F', fontSize: 13, fontWeight: 700 }}>Email</p>
      <h1 style={{ fontSize: 44, margin: '12px 0 16px' }}>Unsubscribe</h1>

      {state === 'done' ? (
        <p style={{ lineHeight: 1.7, opacity: 0.9, maxWidth: 640 }}>
          You have been unsubscribed. You will not receive further marketing emails from Cane Compass.
          Order emails, if you place an order, are separate.
        </p>
      ) : (
        <>
          <p style={{ lineHeight: 1.7, opacity: 0.9, maxWidth: 640 }}>
            Click the button to stop marketing emails from Cane Compass. This will not affect
            order confirmation or delivery emails.
          </p>
          <button
            onClick={handleUnsubscribe}
            disabled={state === 'working'}
            style={{ marginTop: 20, padding: '12px 22px', fontWeight: 700, cursor: 'pointer' }}
          >
            {state === 'working' ? 'Unsubscribing...' : 'Unsubscribe me'}
          </button>
          {state === 'error' && (
            <p style={{ marginTop: 16, color: '#b00020', lineHeight: 1.6 }}>{message}</p>
          )}
        </>
      )}

      <p style={{ marginTop: 28, opacity: 0.85 }}>
        Changed your mind? <a href="/" style={{ fontWeight: 700 }}>Return to Cane Compass</a>
      </p>
    </div>
  )
}