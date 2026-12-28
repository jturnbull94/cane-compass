export const metadata = {
  title: 'Rum Guides',
  description: 'Plain-English guides to Caribbean rum styles: Barbados, Guyana and Jamaica. What they taste like, how they are made, and which bottle to start with.',
}

export default function Guides() {
  return (
    <div>
      <p style={{ letterSpacing: '0.3em', textTransform: 'uppercase', color: '#A97B3F', fontSize: 13, fontWeight: 700 }}>Guides</p>
      <h1 style={{ fontSize: 44, margin: '12px 0 16px' }}>Rum, island by island.</h1>
      <p style={{ lineHeight: 1.7, opacity: 0.9, maxWidth: 700 }}>
        Caribbean rum is not one flavour. Where it is made, what still made it, and how it is aged
        change everything in the glass. These guides explain each island style in plain English,
        and point you to a bottle we actually stock.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 20, marginTop: 28 }}>
        <div className="card">
          <h2 style={{ fontSize: 26 }}>Barbados Rum</h2>
          <p style={{ opacity: 0.85, lineHeight: 1.6 }}>
            Balanced, rounded, gently spiced. What Bajan rum tastes like, and whether to start
            with Mount Gay Eclipse or Black Barrel.
          </p>
          <p style={{ marginTop: 12 }}>
            <a href="/guides/barbados-rum" style={{ fontWeight: 700 }}>Read the Barbados guide →</a>
          </p>
        </div>
        <div className="card">
          <h2 style={{ fontSize: 26 }}>Guyanese Rum</h2>
          <p style={{ opacity: 0.85, lineHeight: 1.6 }}>
            Dark, rich and Demerara-deep. What Guyanese rum tastes like, and whether to start
            with El Dorado 8YO or 12YO.
          </p>
          <p style={{ marginTop: 12 }}>
            <a href="/guides/guyanese-rum" style={{ fontWeight: 700 }}>Read the Guyanese guide →</a>
          </p>
        </div>
        <div className="card">
          <h2 style={{ fontSize: 26 }}>Jamaican Rum</h2>
          <p style={{ opacity: 0.85, lineHeight: 1.6 }}>
            Pot still funk, tropical fruit and real character. Appleton, Hampden, Worthy Park
            and Wray and Nephew, from gentle to full funk.
          </p>
          <p style={{ marginTop: 12 }}>
            <a href="/guides/jamaican-rum" style={{ fontWeight: 700 }}>Read the Jamaican guide →</a>
          </p>
        </div>
      </div>
    </div>
  )
}