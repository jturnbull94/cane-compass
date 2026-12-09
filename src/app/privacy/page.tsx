export default function Privacy() {
  return (
    <div>
      <p style={{ letterSpacing: '0.3em', textTransform: 'uppercase', color: '#A97B3F', fontSize: 13, fontWeight: 700 }}>Privacy</p>
      <h1 style={{ fontSize: 44, margin: '12px 0 16px' }}>Privacy Policy</h1>
      <p style={{ opacity: 0.8 }}>Last updated: December 2026</p>

      <h2 style={{ fontSize: 28, marginTop: 24 }}>What we collect</h2>
      <ul style={{ lineHeight: 1.8, opacity: 0.9 }}>
        <li><strong>Email signup</strong> — if you sign up in the footer, we store your email to send you rum news, tastings, and shop drops. You can unsubscribe at any time by emailing us.</li>
        <li><strong>Journal</strong> — if you create an account and log tastings, we store your tastings to show your Rum Passport.</li>
        <li><strong>Orders</strong> — payments are handled securely by Stripe. We do not see or store your card details.</li>
      </ul>

      <h2 style={{ fontSize: 28, marginTop: 24 }}>What we don&apos;t do</h2>
      <ul style={{ lineHeight: 1.8, opacity: 0.9 }}>
        <li>We do not sell your data.</li>
        <li>We do not share your email with third parties, except to send the emails you signed up for.</li>
      </ul>

      <h2 style={{ fontSize: 28, marginTop: 24 }}>Your rights</h2>
      <p style={{ lineHeight: 1.7, opacity: 0.9 }}>
        You can ask us to delete your email signup or your Journal data at any time — email <strong>james@cane-compass.co.uk</strong>.
      </p>
    </div>
  )
}