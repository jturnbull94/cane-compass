import Link from 'next/link'

export default function Home() {
  return (
    <div>
      <div style={{
        background: '#142733', color: '#F3EBDD', borderRadius: 16,
        padding: '56px 32px', textAlign: 'center', marginBottom: 32,
      }}>
        <p style={{ letterSpacing: '0.35em', textTransform: 'uppercase', color: '#A97B3F', fontSize: 13, fontWeight: 700, margin: 0 }}>
          UK Rum Shop • Est. Darlington
        </p>
        <h1 style={{ fontSize: 64, margin: '16px 0 12px', lineHeight: 1 }}>
          Find your rum.<br />Tell its story.
        </h1>
        <p style={{ fontSize: 18, opacity: 0.85, maxWidth: 560, margin: '0 auto 28px', lineHeight: 1.6 }}>
          A carefully chosen collection of Caribbean rum — with flavours, stills, and serves, not just bottles.
          Take the quiz, taste it, log it in your journal.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/shop" style={{ background: '#A97B3F', color: '#142733', padding: '14px 28px', borderRadius: 8, fontWeight: 700, textDecoration: 'none', fontSize: 16 }}>
            Shop rum →
          </Link>
          <Link href="/quiz" style={{ background: 'transparent', color: '#F3EBDD', padding: '14px 28px', borderRadius: 8, fontWeight: 700, textDecoration: 'none', fontSize: 16, border: '1px solid #F3EBDD' }}>
            Take the quiz
          </Link>
        </div>
      </div>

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
          <p style={{ opacity: 0.85 }}>Not sure? Gift a tasting set. Coming to Shop next.</p>
          <Link href="/shop" style={{ fontWeight: 700, color: '#C9A86A' }}>Shop Gifts →</Link>
        </div>
      </div>

      <p style={{ textAlign: 'center', fontSize: 13, opacity: 0.6, marginTop: 32 }}>
        Please drink responsibly. You must be 18+ to purchase alcohol.
      </p>
    </div>
  )
}