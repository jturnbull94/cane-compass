'use client'

import { useEffect } from 'react'

export default function CheckoutSuccess() {
  useEffect(() => {
    // Clear basket after successful payment
    localStorage.removeItem('cane-compass-basket')
  }, [])

  return (
    <div>
      <p style={{ letterSpacing: '0.3em', textTransform: 'uppercase', color: '#A97B3F', fontSize: 13, fontWeight: 700 }}>Thank you</p>
      <h1 style={{ fontSize: 44, margin: '12px 0' }}>Order confirmed</h1>
      <p style={{ opacity: 0.85, lineHeight: 1.6 }}>
        Thank you for your order. You&apos;ll receive a confirmation email from Stripe shortly.
        <br />We&apos;ll be in touch about delivery.
      </p>
      <a href="/shop" style={{ display: 'inline-block', marginTop: 20, background: '#142733', color: '#F3EBDD', padding: '12px 20px', borderRadius: 6, fontWeight: 700, textDecoration: 'none' }}>
        Back to Shop →
      </a>
    </div>
  )
}