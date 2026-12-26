'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../../../../lib/supabase'

export default function CheckoutSuccess() {
  const [status, setStatus] = useState<'saving' | 'saved' | 'failed'>('saving')
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    async function saveOrder() {
      const raw = localStorage.getItem('cane-compass-last-order')
      if (!raw) {
        localStorage.removeItem('cane-compass-basket')
        setStatus('failed')
        setErrorMsg('No order found in basket. If you were charged, email james@cane-compass.co.uk and we will sort it.')
        return
      }

      if (localStorage.getItem('cane-compass-last-order-saved') === raw) {
        setStatus('saved')
        return
      }

      try {
        const lastOrder = JSON.parse(raw)
        const items = (lastOrder.items || []).map((it: any) => ({
          name: it.name,
          price: it.price,
          quantity: lastOrder.counts?.[it.key] || 1,
        }))
          const sessionId = new URLSearchParams(window.location.search).get('session_id')
        if (!sessionId) throw new Error('Missing payment session. If you were charged, email james@cane-compass.co.uk and we will sort it.')

        const verifyRes = await fetch(`/api/verify-session?session_id=${encodeURIComponent(sessionId)}`)
        const verified = await verifyRes.json()
        if (!verifyRes.ok || !verified.paid) {
          throw new Error(verified.error || 'Payment could not be verified')
        }

        const totalPence = verified.totalPence
        const deliveryPence = verified.deliveryPence
        const subtotalPence = totalPence - deliveryPence

        // 1. Save order — and actually check if it worked
        const { data, error } = await supabase.from('orders').insert({
          email: verified.email || lastOrder.email || null,
          items,
          subtotal_pence: subtotalPence,
          delivery_pence: deliveryPence,
          total_pence: totalPence,
          status: 'paid',
          stripe_session_id: sessionId,
        }).select().single()

        if (error) {
          if (error.code === '23505') {
            localStorage.setItem('cane-compass-last-order-saved', raw)
            localStorage.removeItem('cane-compass-basket')
            setStatus('saved')
            return
          }
          throw error
        }

        // Deduct stock, including gift set components. Only runs after a
        // successful new order insert, so duplicates cannot deduct twice.
        const stockItems = (lastOrder.items || []).map((it: any) => ({
          key: it.key,
          quantity: lastOrder.counts?.[it.key] || 1,
        }))
        const { error: stockError } = await supabase.rpc('deduct_order_stock', {
          p_items: stockItems,
        })
        if (stockError) {
          console.error('Stock deduction failed', stockError)
        }

        // 2. Send confirmation email to customer + alert to you
        const orderEmail = verified.email || lastOrder.email
        if (orderEmail) {
          await fetch('/api/order-confirmation', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              email: orderEmail,
              orderId: data?.id || 'Unknown',
              total: totalPence / 100,
              items,
            }),
          })
        }

        localStorage.setItem('cane-compass-last-order-saved', raw)
        localStorage.removeItem('cane-compass-basket')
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
          ⚠️ Order did not save: {errorMsg}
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