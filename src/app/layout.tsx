import './globals.css'
import AgeGate from '../components/AgeGate'
import EmailSignup from '../components/EmailSignup'

export const metadata = {
  title: 'Cane Compass | UK Rum Shop',
  description: 'A carefully chosen collection of Caribbean rum — with flavours, stills, and serves.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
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
              <a href="/journal" style={{ color: '#F3EBDD', textDecoration: 'none' }}>Journal</a>
              <a href="/orders" style={{ color: '#F3EBDD', textDecoration: 'none' }}>Orders</a>
              <a href="/basket" style={{ color: '#C9A86A', textDecoration: 'none' }}>Basket →</a>
            </nav>
          </div>
        </header>

        <main style={{ maxWidth: 1100, margin: '0 auto', padding: '32px 20px' }}>
          {children}
        </main>

        <footer style={{ background: '#142733', color: '#F3EBDD', padding: '32px 24px', marginTop: 40 }}>
          <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20 }}>
            <div>
              <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 24, margin: '0 0 6px' }}>Cane Compass</p>
              <p style={{ fontSize: 14, opacity: 0.8, margin: 0 }}>UK Rum Shop • Darlington, England</p>
              <p style={{ fontSize: 14, opacity: 0.8, margin: '6px 0 0' }}>Find your rum. Tell its story.</p>
              <div style={{ marginTop: 16 }}>
              <p style={{ fontSize: 14, fontWeight: 700, margin: '0 0 4px' }}>Get rum news + tastings</p>
              <p style={{ fontSize: 13, opacity: 0.8, margin: 0 }}>New rums, cocktails, and shop drops. No spam.</p>
              <EmailSignup source="footer" />
</div>
            </div>
            <div style={{ fontSize: 14, lineHeight: 2 }}>
            <a href="/shop" style={{ color: '#F3EBDD', textDecoration: 'none', display: 'block' }}>Shop rum</a>
            <a href="/quiz" style={{ color: '#F3EBDD', textDecoration: 'none', display: 'block' }}>Take the quiz</a>
            <a href="/cocktails" style={{ color: '#F3EBDD', textDecoration: 'none', display: 'block' }}>Cocktails</a>
            <a href="/journal" style={{ color: '#F3EBDD', textDecoration: 'none', display: 'block' }}>Journal</a>
            <a href="/about" style={{ color: '#F3EBDD', textDecoration: 'none', display: 'block' }}>About</a>
            <a href="/delivery" style={{ color: '#F3EBDD', textDecoration: 'none', display: 'block' }}>Delivery &amp; Returns</a>
            <a href="/contact" style={{ color: '#F3EBDD', textDecoration: 'none', display: 'block' }}>Contact</a>
            <a href="/privacy" style={{ color: '#F3EBDD', textDecoration: 'none', display: 'block' }}>Privacy</a>
            <a href="/terms" style={{ color: '#F3EBDD', textDecoration: 'none', display: 'block' }}>Terms</a>
</div>
          </div>
          <div style={{ maxWidth: 1100, margin: '24px auto 0', paddingTop: 16, borderTop: '1px solid rgba(243,235,221,0.2)', fontSize: 12, opacity: 0.7, textAlign: 'center' }}>
            © {new Date().getFullYear()} Cane Compass. Please drink responsibly. You must be 18+ to purchase alcohol.
          </div>
        </footer>
        <AgeGate />
      </body>
    </html>
  )
}