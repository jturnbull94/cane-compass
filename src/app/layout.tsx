import './globals.css'
import AgeGate from '../components/AgeGate'
import EmailSignup from '../components/EmailSignup'
import Script from 'next/script';

export const metadata = {
  metadataBase: new URL('https://www.cane-compass.co.uk'),
  title: {
    default: 'Specialist Caribbean Rum Shop UK | Cane Compass',
    template: '%s | Cane Compass',
  },
  description: 'Buy curated Jamaican, Barbados and Guyanese rum online in the UK. Flavours, stills and serves explained. £5.95 flat delivery from a small Darlington rum shop.',
  openGraph: {
    type: 'website',
    siteName: 'Cane Compass',
    title: 'Cane Compass | UK Rum Shop',
    description: 'A carefully chosen collection of Caribbean rum, with flavours, stills, and serves.',
    url: 'https://www.cane-compass.co.uk',
    locale: 'en_GB',
  },
  twitter: {
    card: 'summary',
    title: 'Cane Compass | UK Rum Shop',
    description: 'A carefully chosen collection of Caribbean rum, with flavours, stills, and serves.',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Script
  src="https://www.googletagmanager.com/gtag/js?id=G-MM3YJSN8PY"
  strategy="afterInteractive"
/>
<Script id="google-analytics" strategy="afterInteractive">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-MM3YJSN8PY');
  `}
</Script>
        <header style={{ background: '#142733', color: '#F3EBDD', padding: '16px 24px' }}>
          <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <a href="/" style={{ color: '#F3EBDD', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
              <img
                src="/logo-small.png"
                alt="Cane Compass"
                style={{ width: 40, height: 40, objectFit: 'contain', borderRadius: 6, background: '#F3EBDD', padding: 3 }}/>
                <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 26, fontWeight: 600, letterSpacing: '0.05em' }}>
                Cane Compass
              </span>
            </a>
            <nav style={{ display: 'flex', gap: 18, flexWrap: 'wrap', fontSize: 15, fontWeight: 600 }}>
              <a href="/" style={{ color: '#F3EBDD', textDecoration: 'none' }}>Home</a>
              <a href="/shop" style={{ color: '#F3EBDD', textDecoration: 'none' }}>Shop</a>
              <a href="/quiz" style={{ color: '#F3EBDD', textDecoration: 'none' }}>Quiz</a>
              <a href="/compare" style={{ color: '#F3EBDD', textDecoration: 'none' }}>Compare</a>
              <a href="/cocktails" style={{ color: '#F3EBDD', textDecoration: 'none' }}>Cocktails</a>
              <a href="/guides" style={{ color: '#F3EBDD', textDecoration: 'none' }}>Guides</a>
              <a href="/journal" style={{ color: '#F3EBDD', textDecoration: 'none' }}>Journal</a>
              <a href="/orders" style={{ color: '#F3EBDD', textDecoration: 'none' }}>Orders</a>
              <a href="/basket" style={{ color: '#C9A86A', textDecoration: 'none' }}>Basket →</a>
            </nav>
          </div>
        </header>

        <main style={{ maxWidth: 1100, margin: '0 auto', padding: '32px 20px' }}>
          {children}
        </main>

        <footer style={{ background: '#142733', color: '#F3EBDD', padding: '40px 20px 24px', marginTop: 40 }}>
          <div style={{ maxWidth: 1100, margin: '0 auto 32px', textAlign: 'center', paddingBottom: 28, borderBottom: '1px solid rgba(243,235,221,0.2)' }}>
  <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 26, margin: '0 0 6px' }}>Get rum news + tastings</p>
  <p style={{ fontSize: 14, opacity: 0.8, margin: '0 0 14px' }}>New rums, cocktails, and shop drops. No spam.</p>
  <div style={{ display: 'flex', justifyContent: 'center' }}>
    <EmailSignup source="footer" />
  </div>
</div>
  <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: '1.3fr 1fr 1fr', gap: 32 }}>
    {/* Brand */}
    <div>
      <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 26, margin: '0 0 8px' }}>Cane Compass</p>
      <p style={{ fontSize: 14, opacity: 0.8, margin: '0 0 4px' }}>UK Rum Shop • Darlington, England</p>
      <p style={{ fontSize: 14, opacity: 0.8, margin: '0 0 4px' }}>Delivery — £5.95 flat, UK only</p>
      <p style={{ fontSize: 14, opacity: 0.8, margin: '0 0 4px' }}>james@cane-compass.co.uk</p>
      <p style={{ fontSize: 14, opacity: 0.8, margin: '12px 0 0' }}>Find your rum. Tell its story.</p>
    </div>

    {/* Explore */}
    <div style={{ fontSize: 14, lineHeight: 2 }}>
      <p style={{ fontWeight: 700, margin: '0 0 8px', fontSize: 13, letterSpacing: 1, textTransform: 'uppercase', opacity: 0.7 }}>Explore</p>
      <a href="/shop" style={{ color: '#F3EBDD', textDecoration: 'none', display: 'block' }}>Shop rum</a>
      <a href="/quiz" style={{ color: '#F3EBDD', textDecoration: 'none', display: 'block' }}>Take the quiz</a>
      <a href="/cocktails" style={{ color: '#F3EBDD', textDecoration: 'none', display: 'block' }}>Cocktails</a>
      <a href="/guides" style={{ color: '#F3EBDD', textDecoration: 'none', display: 'block' }}>Rum guides</a>
      <a href="/journal" style={{ color: '#F3EBDD', textDecoration: 'none', display: 'block' }}>Journal</a>
    </div>

    {/* Help + Signup */}
    <div style={{ fontSize: 14, lineHeight: 2 }}>
      <p style={{ fontWeight: 700, margin: '0 0 8px', fontSize: 13, letterSpacing: 1, textTransform: 'uppercase', opacity: 0.7 }}>Help</p>
      <a href="/about" style={{ color: '#F3EBDD', textDecoration: 'none', display: 'block' }}>About</a>
      <a href="/delivery" style={{ color: '#F3EBDD', textDecoration: 'none', display: 'block' }}>Delivery &amp; Returns</a>
      <a href="/contact" style={{ color: '#F3EBDD', textDecoration: 'none', display: 'block' }}>Contact</a>
      <a href="/privacy" style={{ color: '#F3EBDD', textDecoration: 'none', display: 'block' }}>Privacy</a>
      <a href="/terms" style={{ color: '#F3EBDD', textDecoration: 'none', display: 'block' }}>Terms</a>
    </div>
  </div>
  <div style={{ maxWidth: 1100, margin: '28px auto 0', paddingTop: 16, borderTop: '1px solid rgba(243,235,221,0.2)', fontSize: 13, textAlign: 'center', opacity: 0.7 }}>
    © {new Date().getFullYear()} Cane Compass. Please drink responsibly. You must be 18+ to purchase alcohol.
  <br />
  Cane Compass Ltd · Company No. 17450161 · Registered office: 71-75 Shelton Street, Covent Garden, London, WC2H 9JQ
  </div>
</footer>
        <AgeGate />
      </body>
    </html>
  )
}