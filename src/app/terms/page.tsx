export default function Terms() {
  return (
    <div>
      <p style={{ letterSpacing: '0.3em', textTransform: 'uppercase', color: '#A97B3F', fontSize: 13, fontWeight: 700 }}>Terms</p>
      <h1 style={{ fontSize: 44, margin: '12px 0 16px' }}>Terms &amp; Conditions</h1>

      <h2 style={{ fontSize: 28, marginTop: 24 }}>Age</h2>
      <p style={{ lineHeight: 1.7, opacity: 0.9 }}>You must be 18 or over to purchase alcohol from Cane Compass. By ordering, you confirm you are 18+. The courier may ask for ID on delivery.</p>

      <h2 style={{ fontSize: 28, marginTop: 24 }}>Orders &amp; Payment</h2>
      <ul style={{ lineHeight: 1.8, opacity: 0.9 }}>
        <li>All orders are subject to stock availability. We hold a small, curated inventory.</li>
        <li>Payment is taken securely via Stripe at checkout.</li>
        <li>Prices are in GBP (£) and include VAT where applicable.</li>
      </ul>

      <h2 style={{ fontSize: 28, marginTop: 24 }}>Delivery</h2>
      <p style={{ lineHeight: 1.7, opacity: 0.9 }}>Delivery is paid — we do not currently offer free delivery. UK only. See our <a href="/delivery" style={{ fontWeight: 700 }}>Delivery &amp; Returns page</a> for dispatch times and returns.</p>

      <h2 style={{ fontSize: 28, marginTop: 24 }}>Returns</h2>
      <p style={{ lineHeight: 1.7, opacity: 0.9 }}>Unopened bottles can be returned within 14 days of delivery. See <a href="/delivery" style={{ fontWeight: 700 }}>Delivery &amp; Returns</a> for damaged / wrong item instructions.</p>

      <h2 style={{ fontSize: 28, marginTop: 24 }}>Drink responsibly</h2>
      <p style={{ lineHeight: 1.7, opacity: 0.9 }}>Please drink responsibly. For help and advice, visit drinkaware.co.uk.</p>
    </div>
  )
}