'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import EmailSignup from '@/components/EmailSignup'

export default function Home() {
  const [rums, setRums] = useState<any[]>([])
const [mounted, setMounted] = useState(false)
useEffect(() => {
  setMounted(true)
  supabase.from('rums').select('id, name, sku, price_pence, stock_quantity').gt('stock_quantity', 0).order('id').then(({ data }: any) => setRums(data || []))
}, [])
  return (
    <div>
      <div style={{
        background: '#142733', color: '#F3EBDD', borderRadius: 16,
        padding: '56px 32px', textAlign: 'center', marginBottom: 32,
      }}>
        <p style={{ letterSpacing: '0.35em', textTransform: 'uppercase', color: '#A97B3F', fontSize: 13, fontWeight: 700, margin: 0 }}>
          UK Rum Shop • Est. Darlington
        </p>
        <section style={{ background: '#142733', color: '#F3EBDD', padding: '56px 20px', textAlign: 'center' }}>
  <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 56, lineHeight: 1.05, margin: '0 0 12px' }}>
    Rum, with a sense of direction.
  </h1>
  <p style={{ fontSize: 18, opacity: 0.85, maxWidth: 620, margin: '0 auto 24px', lineHeight: 1.6 }}>
    Buy curated Jamaican, Barbados and Guyanese rum online in the UK. A small shop with no noise, just the good stuff, £5.95 flat delivery. Find your rum, taste it, log it in your Journal.
  </p>
  <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
    <a href="/shop" style={{ background: '#A97B3F', color: '#fff', padding: '14px 28px', borderRadius: 8, fontWeight: 700, textDecoration: 'none', fontSize: 16 }}>Shop the Rums →</a>
    <a href="/quiz" style={{ background: 'transparent', color: '#F3EBDD', padding: '14px 28px', borderRadius: 8, fontWeight: 700, textDecoration: 'none', fontSize: 16, border: '2px solid #C9A86A' }}>Take the Quiz</a>
  </div>
</section>
      </div>

      {/* Featured Rums */}
<section style={{ padding: '40px 20px', maxWidth: 1100, margin: '0 auto' }}>
  <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 34, margin: '0 0 8px' }}>Featured Rums</h2>
  <p style={{ opacity: 0.7, margin: '0 0 20px' }}>Start here — four favourites, all in stock.</p>
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
    {rums.slice(0, 4).map((r: any) => (
      <div key={r.id} className="card" style={{ textAlign: 'center', padding: 16 }}>
        <img src={`/rum/${r.sku || r.id}.jpg`} alt={r.name} style={{ width: 110, height: 150, objectFit: 'contain', background: '#fff', borderRadius: 6, padding: 6 }}
          onError={(e: any) => {
            const img = e.currentTarget
            if (img.src.endsWith('.jpg')) img.src = `/rum/${r.sku || r.id}.png`
            else if (img.src.endsWith('.png')) img.src = `/rum/${r.sku || r.id}.avif`
            else if (img.src.endsWith('.avif')) img.src = `/rum/${r.sku || r.id}.webp`
            else img.style.display = 'none'
          }} />
        <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 22, margin: '12px 0 4px' }}>{r.name}</h3>
        <p style={{ fontWeight: 700, margin: '0 0 12px' }}>£{(Number(r.price_pence || 0) / 100).toFixed(2)}</p>
        <a href="/shop" style={{ background: '#142733', color: '#fff', padding: '10px 18px', borderRadius: 6, fontWeight: 700, textDecoration: 'none', display: 'inline-block' }}>View in Shop</a>
      </div>
    ))}
  </div>
  <p style={{ marginTop: 16 }}><a href="/shop" style={{ fontWeight: 700, color: '#142733' }}>See all 14 rums →</a></p>
</section>

{/* Featured Cocktails */}
<section style={{ padding: '20px 20px 40px', maxWidth: 1100, margin: '0 auto' }}>
  <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 34, margin: '0 0 8px' }}>Drink It Your Way</h2>
  <p style={{ opacity: 0.7, margin: '0 0 20px' }}>Real recipes, matched to rums you can buy here.</p>
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
    {[
      { name: 'Daiquiri', desc: 'Rum, lime, sugar. Clean, sharp, perfect.', href: '/cocktails' },
      { name: 'Old Fashioned — Rum Style', desc: 'Aged rum, sugar, bitters. Slow sipper.', href: '/cocktails' },
      { name: 'Mai Tai', desc: 'Aged + funky rum, orgeat, lime. Tiki classic.', href: '/cocktails' },
    ].map((c) => (
      <a key={c.name} href={c.href} style={{ textDecoration: 'none', color: 'inherit' }}>
        <div className="card" style={{ padding: 20 }}>
          <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 24, margin: '0 0 8px' }}>{c.name}</h3>
          <p style={{ margin: '0 0 12px', lineHeight: 1.6 }}>{c.desc}</p>
          <span style={{ fontWeight: 700, color: '#A97B3F' }}>View recipe →</span>
        </div>
      </a>
    ))}
  </div>
</section>

{/* Email Signup */}
<section style={{ padding: '0 20px 40px', maxWidth: 1100, margin: '0 auto' }}>
  <div style={{ background: '#142733', color: '#F3EBDD', borderRadius: 12, padding: '32px 28px', textAlign: 'center' }}>
    <p style={{ fontSize: 13, letterSpacing: 2, textTransform: 'uppercase', color: '#C9A86A', fontWeight: 700, margin: '0 0 8px' }}>The Compass Club</p>
    <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 34, margin: '0 0 10px' }}>First taste goes to the club.</h2>
    <p style={{ fontSize: 16, opacity: 0.85, maxWidth: 560, margin: '0 auto 20px', lineHeight: 1.6 }}>
      Join the list and get new rums, tasting notes and a cocktail recipe before anyone else — plus first dibs when a small batch lands.
    </p>
    <div style={{ display: 'flex', gap: 20, justifyContent: 'center', flexWrap: 'wrap', fontSize: 14, marginBottom: 20, opacity: 0.9 }}>
      <span>✦ New drops first</span>
      <span>✦ Tasting notes, not spam</span>
      <span>✦ One cocktail a month</span>
    </div>
    <div style={{ maxWidth: 520, margin: '0 auto' }}>
      <EmailSignup source="home-compass-club" />
    </div>
    <p style={{ fontSize: 13, opacity: 0.6, margin: '12px 0 0' }}>One email a month. Unsubscribe anytime.</p>
  </div>
</section>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 20 }}>
        <div className="card">
          <h2 style={{ fontSize: 28 }}>Shop</h2>
          <p style={{ opacity: 0.85 }}>14 rums, 2 glasses, 2 gift sets. Real stock, real prices, real flavours.</p>
          <Link href="/shop" style={{ fontWeight: 700 }}>Browse Shop →</Link>
        </div>
        <div className="card">
          <h2 style={{ fontSize: 28 }}>Quiz</h2>
          <p style={{ opacity: 0.85 }}>Island, funk, sweetness, occasion. We&apos;ll match you to your rum in 30 seconds.</p>
          <Link href="/quiz" style={{ fontWeight: 700 }}>Take the Quiz →</Link>
        </div>
        <div className="card">
          <h2 style={{ fontSize: 28 }}>Journal</h2>
          <p style={{ opacity: 0.85 }}>Taste it, rate it, remember it. Build your Rum Passport — Explorer to Master.</p>
          <Link href="/journal" style={{ fontWeight: 700 }}>Open Journal →</Link>
        </div>
        <div className="card">
          <h2 style={{ fontSize: 28 }}>Compare</h2>
          <p style={{ opacity: 0.85 }}>Pot vs Wooden vs Column still. Funk, sweetness, oak — side by side.</p>
          <Link href="/compare" style={{ fontWeight: 700 }}>Compare Rums →</Link>
        </div>
        <div className="card">
          <h2 style={{ fontSize: 28 }}>Cocktails</h2>
          <p style={{ opacity: 0.85 }}>Daiquiri, Rum Punch, Old Fashioned, Neat. Recipes + which rum is best for each.</p>
          <Link href="/cocktails" style={{ fontWeight: 700 }}>Make a Cocktail →</Link>
        </div>
        <div className="card" style={{ background: '#142733', color: '#F3EBDD' }}>
          <h2 style={{ fontSize: 28, color: '#F3EBDD' }}>Gift Sets</h2>
          <p style={{ opacity: 0.85 }}>Not sure? Gift a bottle with two tasting glasses.</p>
          <Link href="/shop" style={{ fontWeight: 700, color: '#C9A86A' }}>Shop Gifts →</Link>
        </div>
      </div>

      <p style={{ textAlign: 'center', fontSize: 13, opacity: 0.6, marginTop: 32 }}>
        Please drink responsibly. You must be 18+ to purchase alcohol.
      </p>
    </div>
  )
}