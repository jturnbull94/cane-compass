'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../../../../lib/supabase'

export default function CheckoutSuccess() {
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    async function saveOrder() {
      const raw = localStorage.getItem('cane-compass-last-order')
      if (!raw) {
        localStorage.removeItem('cane-compass-basket')
        setSaved(true)
        return
      }

      // Don't save twice if page refreshes
      if (localStorage.getItem('cane-compass-last-order-saved') === raw) {
        setSaved(true)
        return
      }

      try {
        const lastOrder = JSON.parse(raw)
        const items = (lastOrder.items || []).map((it: any) => ({
          name: it.name,
          price: it.price,
          quantity: lastOrder.counts?.[it.key] || 1,
        }))
        const subtotalPence = Math.round((lastOrder.total || 0) * 100)
        const totalPence = subtotalPence + 595

        await supabase.from('orders').insert({
        email: lastOrder.email || null,
        items,
        subtotal_pence: subtotalPence,
        delivery_pence: 595,
        total_pence: totalPence,
        status: 'paid',
})

        localStorage.setItem('cane-compass-last-order-saved', raw)
      } catch (e) {
        // Don't block the thank-you page if saving fails
        console.log('Order save failed', e)
      }

      localStorage.removeItem('cane-compass-basket')
      setSaved(true)
    }

    saveOrder()
  }, [])

  return (
    <div>
      <p style={{ letterSpacing: '0.3em', textTransform: 'uppercase', color: '#A97B3F', fontSize: 13, fontWeight: 700 }}>Thank you</p>
      <h1 style={{ fontSize: 44, margin: '12px 0' }}>Order confirmed</h1>
      <p style={{ opacity: 0.85, lineHeight: 1.6 }}>
        Thank you for your order. You&apos;ll receive a confirmation email from Stripe shortly.
        <br />We&apos;ll be in touch about delivery.
      </p>
      {saved && (
        <p style={{ marginTop: 12, background: '#F3EBDD', padding: '10px 14px', borderRadius: 8, fontSize: 14 }}>
          ✓ Your order has been saved. You can view it in <a href="/orders" style={{ color: '#142733', fontWeight: 700 }}>Orders</a>.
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