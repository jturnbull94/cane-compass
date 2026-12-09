export default function About() {
  return (
    <div>
      <p style={{ letterSpacing: '0.3em', textTransform: 'uppercase', color: '#A97B3F', fontSize: 13, fontWeight: 700 }}>About</p>
      <h1 style={{ fontSize: 44, margin: '12px 0 16px' }}>Find your rum. Tell its story.</h1>
      <p style={{ lineHeight: 1.7, opacity: 0.9, maxWidth: 700 }}>
        Cane Compass is a small UK rum shop, run from Darlington.
        We don&apos;t try to stock everything. We pick rums with a story — pot still funk from Jamaica,
        wooden still depth from Guyana, agricole freshness, spiced warmth — and we tell you what they actually taste like,
        what still made them, and what to mix them with.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 20, marginTop: 28 }}>
        <div className="card">
          <h2 style={{ fontSize: 26 }}>Curated, not endless</h2>
          <p style={{ opacity: 0.85, lineHeight: 1.6 }}>14 rums, chosen carefully. If it&apos;s on the shelf, we&apos;d drink it ourselves.</p>
        </div>
        <div className="card">
          <h2 style={{ fontSize: 26 }}>Flavours, not jargon</h2>
          <p style={{ opacity: 0.85, lineHeight: 1.6 }}>Every rum lists its real flavours, its still, and its best serve — Neat, Daiquiri, Rum Punch, Old Fashioned.</p>
        </div>
        <div className="card">
          <h2 style={{ fontSize: 26 }}>Taste + remember</h2>
          <p style={{ opacity: 0.85, lineHeight: 1.6 }}>Take the Quiz, taste it, log it in your Journal. Build your Rum Passport from Explorer to Master.</p>
        </div>
      </div>
      <p style={{ marginTop: 24, opacity: 0.8, lineHeight: 1.6 }}>
        Questions? See our <a href="/contact" style={{ fontWeight: 700 }}>Contact page</a> or <a href="/delivery" style={{ fontWeight: 700 }}>Delivery &amp; Returns</a>.
      </p>
    </div>
  )
}