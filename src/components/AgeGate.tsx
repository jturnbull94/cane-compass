'use client'

import { useEffect, useState } from 'react'

export default function AgeGate() {
  const [show, setShow] = useState(false)
  const [denied, setDenied] = useState(false)

  useEffect(() => {
    const verified = localStorage.getItem('cane-compass-age-verified')
    if (!verified) setShow(true)
  }, [])

  if (!show) return null

  if (denied) {
    return (
      <div style={{
        position: 'fixed', inset: 0, background: '#142733', color: '#F3EBDD',
        display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999, padding: 20, textAlign: 'center',
      }}>
        <div>
          <h1 style={{ fontSize: 36 }}>Sorry</h1>
          <p style={{ opacity: 0.85, lineHeight: 1.6 }}>
            You must be 18 or over to view Cane Compass.<br />
            Please come back when you&apos;re 18.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(20, 39, 51, 0.97)', color: '#F3EBDD',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999, padding: 20, textAlign: 'center',
    }}>
      <div style={{ maxWidth: 480 }}>
        <p style={{ letterSpacing: '0.3em', textTransform: 'uppercase', color: '#A97B3F', fontSize: 13, fontWeight: 700 }}>Cane Compass</p>
        <h1 style={{ fontSize: 42, margin: '12px 0' }}>Are you over 18?</h1>
        <p style={{ opacity: 0.85, lineHeight: 1.6 }}>
          This site sells alcohol. You must be 18 or over to enter.
          Please confirm your age to continue.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 24 }}>
          <button
            onClick={() => {
              localStorage.setItem('cane-compass-age-verified', 'yes')
              setShow(false)
            }}
            style={{ background: '#A97B3F', color: '#142733', padding: '14px 24px', borderRadius: 6, fontWeight: 700, fontSize: 16, cursor: 'pointer', border: 'none' }}
          >
            Yes, I&apos;m over 18
          </button>
          <button
            onClick={() => setDenied(true)}
            style={{ background: 'transparent', color: '#F3EBDD', padding: '14px 24px', borderRadius: 6, fontWeight: 700, fontSize: 16, cursor: 'pointer', border: '1px solid #F3EBDD' }}
          >
            No, I&apos;m under 18
          </button>
        </div>
        <p style={{ fontSize: 12, opacity: 0.6, marginTop: 16 }}>
          By entering, you agree you are 18 or over. Please drink responsibly.
        </p>
      </div>
    </div>
  )
}