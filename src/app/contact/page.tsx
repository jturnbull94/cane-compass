export default function Contact() {
  return (
    <div>
      <p style={{ letterSpacing: '0.3em', textTransform: 'uppercase', color: '#A97B3F', fontSize: 13, fontWeight: 700 }}>Contact</p>
      <h1 style={{ fontSize: 44, margin: '12px 0 16px' }}>Contact us</h1>
      <p style={{ lineHeight: 1.7, opacity: 0.9, maxWidth: 700 }}>
        Questions about an order, a rum, delivery, or returns? Send us a message and we&apos;ll get back to you as soon as we can.
      </p>

      <div className="card" style={{ marginTop: 24, maxWidth: 600 }}>
        <h2 style={{ fontSize: 28 }}>Email us</h2>
        <p style={{ lineHeight: 1.6, opacity: 0.85 }}>
          Email: <strong>james@cane-compass.co.uk</strong><br />
          We aim to reply within 1-2 working days.
        </p>
        <p style={{ fontSize: 14, opacity: 0.8, lineHeight: 1.6 }}>
          For order help, please include: your order email, what you ordered, and what happened (with photos if damaged).
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 20, marginTop: 20 }}>
        <div className="card">
          <h2 style={{ fontSize: 26 }}>Order help</h2>
          <p style={{ opacity: 0.85 }}>Missing, damaged, or wrong item? Email us within 48 hours of delivery.</p>
        </div>
        <div className="card">
          <h2 style={{ fontSize: 26 }}>Rum advice</h2>
          <p style={{ opacity: 0.85 }}>Not sure what to buy? Take the <a href="/quiz" style={{ fontWeight: 700 }}>Quiz</a>, or email us what you like.</p>
        </div>
      </div>
    </div>
  )
}