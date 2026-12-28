export default function Delivery() {
  return (
    <div>
      <p style={{ letterSpacing: '0.3em', textTransform: 'uppercase', color: '#A97B3F', fontSize: 13, fontWeight: 700 }}>Delivery &amp; Returns</p>
      <h1 style={{ fontSize: 44, margin: '12px 0 16px' }}>Delivery &amp; Returns</h1>

      <h2 style={{ fontSize: 28, marginTop: 24 }}>Delivery</h2>
      <ul style={{ lineHeight: 1.8, opacity: 0.9 }}>
        <li><strong>UK only</strong> — we currently deliver to UK addresses only.</li>
        <li><strong>Paid delivery</strong> — flat rate £5.95 per order, charged at checkout. We do not currently offer free delivery.</li>
        <li><strong>Dispatch</strong> — orders are packed carefully and dispatched within 2-3 working days.</li>
        <li><strong>Courier delivery</strong> — allow a further 2-3 working days after dispatch.</li>
        <li><strong>Age check</strong> — you must be 18+ to order. The courier may ask for ID on delivery.</li>
        <li><strong>Packaging</strong> — bottles are packed securely to travel safely.</li>
      </ul>

      <h2 style={{ fontSize: 28, marginTop: 28 }}>Returns</h2>
      <ul style={{ lineHeight: 1.8, opacity: 0.9 }}>
        <li><strong>Damaged / wrong item</strong> — contact us within 48 hours of delivery with photos, and we&apos;ll sort a replacement or refund.</li>
        <li><strong>Change of mind</strong> — unopened bottles can be returned within 14 days of delivery. Contact us first for return instructions. Return postage is at your cost unless the item was damaged or wrong.</li>
        <li><strong>Opened bottles</strong> — we can&apos;t accept returns on opened bottles, unless faulty.</li>
      </ul>

      <p style={{ marginTop: 24, opacity: 0.85 }}>
        Need help with an order? <a href="/contact" style={{ fontWeight: 700 }}>Contact us</a> — tell us your order email + what happened, and we&apos;ll reply as soon as we can.
      </p>
    </div>
  )
}