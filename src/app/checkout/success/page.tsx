'use client'

import { useEffect, useState } from 'react'

export default function CheckoutSuccess() {
  const [status, setStatus] = useState<'saving' | 'saved' | 'failed'>('saving')
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    async function saveOrder() {
      try {
        const sessionId = new URLSearchParams(window.location.search).get('session_id')
        if (!sessionId) {
          throw new Error('Missing payment session. If you were charged, email james@cane-compass.co.uk and we will sort it.')
        }

        const res = await fetch('/api/save-order', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sessionId }),
        })
        const result = await res.json()

        if (!res.ok || !result.saved) {
          throw new Error(result.error || 'Order could not be saved')
        }

        localStorage.removeItem('cane-compass-basket')
        localStorage.removeItem('cane-compass-last-order')
        localStorage.removeItem('cane-compass-last-order-saved')
        setStatus('saved')
      } catch (e: any) {
        console.error('Order save failed', e)
        setStatus('failed')
        setErrorMsg(e.message || 'Order save failed')
      }
    }

    saveOrder()
  }, [])

  return (
    <div>
      <p style={{ letterSpacing: '0.3em', textTransform: 'uppercase', color: '#A97B3F', fontSize: 13, fontWeight: 700 }}>Thank you</p>
      <h1 style={{ fontSize: 44, margin: '12px 0' }}>Order confirmed</h1>
      <p style={{ opacity: 0.85, lineHeight: 1.6 }}>
        Thank you for your order. You&apos;ll receive a confirmation email shortly.
        <br />We&apos;ll be in touch about delivery.
      </p>
      {status === 'saving' && <p style={{ marginTop: 12 }}>Saving your order...</p>}
      {status === 'saved' && (
        <p style={{ marginTop: 12, background: '#F3EBDD', padding: '10px 14px', borderRadius: 8, fontSize: 14 }}>
          ✓ Your order has been saved. You can view it in <a href="/orders" style={{ color: '#142733', fontWeight: 700 }}>Orders</a>.
        </p>
      )}
      {status === 'failed' && (
        <p style={{ marginTop: 12, background: '#ffe9e9', padding: '10px 14px', borderRadius: 8, fontSize: 14 }}>
          ⚠ Order did not save: {errorMsg}
        </p>
      )}
      <a href="/shop" style={{ display: 'inline-block', marginTop: 20, background: '#142733', color: '#F3EBDD', padding: '12px 20px', borderRadius: 6, fontWeight: 700, textDecoration: 'none' }}>
        Back to Shop →
      </a>
      {' '}
      <a href="/orders" style={{ display: 'inline-block', marginTop: 20, background: '#F3EBDD', color: '#142733', border: '1px solid #142733', padding: '12px 20px', borderRadius: 6, fontWeight: 700, textDecoration: 'none' }}>
        View Orders →
      </a>
    </div>
  )
}