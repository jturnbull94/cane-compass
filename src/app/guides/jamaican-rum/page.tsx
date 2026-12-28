export const metadata = {
  title: 'Jamaican Rum Guide: Pot Still Funk Explained',
  description: 'Jamaican rum explained in plain English. Pot still funk, Appleton vs Hampden vs Worthy Park, Wray and Nephew overproof, best serves, and which bottle to buy first.',
}

export default function JamaicanRumGuide() {
  return (
    <div>
      <p style={{ letterSpacing: '0.3em', textTransform: 'uppercase', color: '#A97B3F', fontSize: 13, fontWeight: 700 }}>Guides · Jamaica</p>
      <h1 style={{ fontSize: 44, margin: '12px 0 16px' }}>Jamaican rum: funk, fruit, character.</h1>
      <p style={{ lineHeight: 1.7, opacity: 0.9, maxWidth: 700 }}>
        Jamaican rum is the one people remember. Where Barbados is balanced and Guyana is rich,
        Jamaica is expressive: ripe banana, pineapple, tropical fruit and a savoury depth rum
        drinkers call <strong>funk</strong>. It comes from pot stills and long, flavourful
        fermentations. Some people taste it once and never go back. This guide helps you find
        your level, from gentle introduction to full funk.
      </p>

      <h2 style={{ fontSize: 30, margin: '32px 0 12px' }}>What is rum funk?</h2>
      <p style={{ lineHeight: 1.7, opacity: 0.9, maxWidth: 700 }}>
        Funk is shorthand for the intense fruity, almost overripe flavours created during
        fermentation and captured by a pot still. Think banana bread, pineapple, mango, a hint
        of olive brine or cheese rind in the most extreme examples. It sounds odd, tastes
        brilliant in the right drink, and is why Jamaican rum powers classic Mai Tais and
        Daiquiris. Esters are the flavour compounds responsible, and Jamaican distilleries
        measure them in marks, from light and clean to heavy and wild.
      </p>

      <h2 style={{ fontSize: 30, margin: '32px 0 12px' }}>Start here: Appleton Estate</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 20, marginTop: 20 }}>
        <div className="card">
          <h3 style={{ fontSize: 24 }}>Appleton Estate Signature · £27.95</h3>
          <p style={{ opacity: 0.85, lineHeight: 1.6 }}>
            The gentle introduction. Orange peel, apricot, molasses and soft spice, funk kept
            polite. Brilliant in a Daiquiri or with ginger ale. First Jamaican bottle for most
            people.
          </p>
          <p style={{ marginTop: 12 }}>
            <a href="/shop/appleton-estate-signature" style={{ fontWeight: 700 }}>See Appleton Signature →</a>
          </p>
        </div>
        <div className="card">
          <h3 style={{ fontSize: 24 }}>Appleton Estate 8YO Reserve · £34.95</h3>
          <p style={{ opacity: 0.85, lineHeight: 1.6 }}>
            More oak, dried fruit and spice, still approachable. Sips well, mixes beautifully.
            The step up when Signature feels too easy.
          </p>
          <p style={{ marginTop: 12 }}>
            <a href="/shop/appleton-estate-8yo-reserve" style={{ fontWeight: 700 }}>See Appleton 8YO →</a>
          </p>
        </div>
        <div className="card">
          <h3 style={{ fontSize: 24 }}>Appleton Estate 12YO Rare Casks · £49.95</h3>
          <p style={{ opacity: 0.85, lineHeight: 1.6 }}>
            The refined sipper. Cocoa, toasted oak, orange and long spice finish. Neat, slow,
            after dinner. Also the bottle in our 12YO gift set.
          </p>
          <p style={{ marginTop: 12 }}>
            <a href="/shop/appleton-estate-12yo-rare-casks" style={{ fontWeight: 700 }}>See Appleton 12YO →</a>
          </p>
        </div>
      </div>

      <h2 style={{ fontSize: 30, margin: '32px 0 12px' }}>Turn up the funk: Worthy Park and Hampden</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 20, marginTop: 20 }}>
        <div className="card">
          <h3 style={{ fontSize: 24 }}>Worthy Park Select · £32.95</h3>
          <p style={{ opacity: 0.85, lineHeight: 1.6 }}>
            Single estate, pot still, banana and spice with real presence. A great Mai Tai rum
            and the bridge between Appleton politeness and full funk.
          </p>
          <p style={{ marginTop: 12 }}>
            <a href="/shop/worthy-park-select" style={{ fontWeight: 700 }}>See Worthy Park Select →</a>
          </p>
        </div>
        <div className="card">
          <h3 style={{ fontSize: 24 }}>Worthy Park 109 · £39.95</h3>
          <p style={{ opacity: 0.85, lineHeight: 1.6 }}>
            The same estate character at 109 proof, 54.5% ABV. Bigger flavour, built for
            cocktails where rum must not get lost. A little goes a long way.
          </p>
          <p style={{ marginTop: 12 }}>
            <a href="/shop/worthy-park-109" style={{ fontWeight: 700 }}>See Worthy Park 109 →</a>
          </p>
        </div>
        <div className="card">
          <h3 style={{ fontSize: 24 }}>Hampden Estate 8YO · £69.50</h3>
          <p style={{ opacity: 0.85, lineHeight: 1.6 }}>
            The connoisseur bottle. High-ester, tropical, intense and unforgettable. For rum
            drinkers who want to understand what funk really means. Sip slowly, discuss loudly.
          </p>
          <p style={{ marginTop: 12 }}>
            <a href="/shop/hampden-estate-8yo" style={{ fontWeight: 700 }}>See Hampden Estate 8YO →</a>
          </p>
        </div>
      </div>

      <h2 style={{ fontSize: 30, margin: '32px 0 12px' }}>And the famous overproof</h2>
      <p style={{ lineHeight: 1.7, opacity: 0.9, maxWidth: 700 }}>
        <a href="/shop/wray-and-nephew-white-overproof" style={{ fontWeight: 700 }}>Wray and Nephew White Overproof, £31.95</a>,
        is a Jamaican icon at 63% ABV, about 126 proof. Unaged, intense, banana and funk at full
        volume. A small measure transforms Rum Punch and Ting. Respect it, measure it, never
        free-pour it like ordinary white rum.
      </p>

      <h2 style={{ fontSize: 30, margin: '32px 0 12px' }}>How to drink Jamaican rum</h2>
      <p style={{ lineHeight: 1.7, opacity: 0.9, maxWidth: 700 }}>
        Daiquiri for Signature and Worthy Park Select. Mai Tai for Select or 109. Neat for
        Appleton 12YO and Hampden. Rum Punch for Wray and Nephew, carefully. Ginger ale suits
        almost all of them. See our <a href="/cocktails" style={{ fontWeight: 700 }}>cocktail recipes</a> for
        serves, and <a href="/compare" style={{ fontWeight: 700 }}>compare rums</a> side by side.
      </p>

      <h2 style={{ fontSize: 30, margin: '32px 0 12px' }}>Jamaica vs Barbados vs Guyana</h2>
      <p style={{ lineHeight: 1.7, opacity: 0.9, maxWidth: 700 }}>
        Jamaica is character. <a href="/guides/barbados-rum" style={{ fontWeight: 700 }}>Barbados</a> is
        balance. <a href="/guides/guyanese-rum" style={{ fontWeight: 700 }}>Guyana</a> is dark
        richness. Many rum shelves need one of each. Not sure where to start? Take the
        <a href="/quiz" style={{ fontWeight: 700 }}> rum quiz</a>, then log what you taste in
        your <a href="/journal" style={{ fontWeight: 700 }}>Journal</a>.
      </p>

      <h2 style={{ fontSize: 30, margin: '32px 0 12px' }}>Common questions</h2>
      <p style={{ lineHeight: 1.7, opacity: 0.9, maxWidth: 700 }}>
        <strong>Is Jamaican rum sweet?</strong><br />
        Generally dry and fruity rather than sweet. The fruit flavours can give a sweet
        impression, but good Jamaican rum finishes dry.
      </p>
      <p style={{ lineHeight: 1.7, opacity: 0.9, maxWidth: 700 }}>
        <strong>What Jamaican rum should a beginner buy?</strong><br />
        Appleton Estate Signature. Friendly, versatile, fairly priced, and still unmistakably
        Jamaican.
      </p>
      <p style={{ lineHeight: 1.7, opacity: 0.9, maxWidth: 700 }}>
        <strong>What does overproof mean?</strong><br />
        Stronger than standard bottling strength. Wray and Nephew is 63% ABV, Worthy Park 109
        is 54.5% ABV. More flavour, more alcohol, smaller measures.
      </p>

      <p style={{ marginTop: 28, opacity: 0.85, lineHeight: 1.6 }}>
        Browse the <a href="/shop" style={{ fontWeight: 700 }}>full rum shelf</a> or read more
        <a href="/guides" style={{ fontWeight: 700 }}> island guides</a>. UK delivery £5.95 flat,
        you must be 18+ to purchase alcohol.
      </p>
    </div>
  )
}