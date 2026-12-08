import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import AgeGate from '../components/AgeGate'

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["600"],
  variable: "--font-display",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Cane Compass | Caribbean Rums",
  description: "Discover Caribbean rum — find your next favourite rum.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${cormorant.variable} ${dmSans.variable}`}>
        {/* NAV */}
        <header style={{ background: '#142733', padding: '12px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <a href="/" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none', color: '#F3EBDD' }}>
            <img src="/logo-small.png" alt="Cane Compass" style={{ height: 44, width: 'auto' }} />
            <span style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 600, fontSize: 24, letterSpacing: '0.05em' }}>
              CANE COMPASS
            </span>
          </a>
          <nav style={{ display: 'flex', gap: 20 }}>
            <a href="/" style={{ color: '#F3EBDD', textDecoration: 'none' }}>Home</a>
            <a href="/quiz" style={{ color: '#F3EBDD', textDecoration: 'none' }}>Quiz</a>
            <a href="/journal" style={{ color: '#F3EBDD', textDecoration: 'none' }}>Journal</a>
            <a href="/compare" style={{ color: '#F3EBDD', textDecoration: 'none' }}>Compare</a>
            <a href="/shop" style={{ color: '#F3EBDD', textDecoration: 'none' }}>Shop</a>
            <a href="/cocktails" style={{ color: '#F3EBDD', textDecoration: 'none' }}>Cocktails</a>
          </nav>
        </header>

        {/* PAGE CONTENT */}
        <main style={{ maxWidth: 1100, margin: '0 auto', padding: '24px' }}>
          {children}
        </main>

        {/* FOOTER */}
        <footer style={{ background: '#142733', color: '#F3EBDD', padding: '24px', textAlign: 'center', marginTop: 48 }}>
          <p style={{ margin: 0, fontFamily: 'Cormorant Garamond, serif', fontSize: 20 }}>CANE COMPASS — Discover Caribbean Rum</p>
          <p style={{ margin: '8px 0 0', fontSize: 13, opacity: 0.8 }}>Please drink responsibly. You must be 18+ to purchase alcohol.</p>
        </footer>
        <AgeGate />
      </body>
    </html>
  );
}