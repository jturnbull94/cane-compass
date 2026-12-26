export const metadata = {
  title: 'Barbados Rum Guide: What Bajan Rum Tastes Like',
  description: 'Barbados rum, often called Bajan rum, explained in plain English. Flavour, stills, Mount Gay Eclipse vs Black Barrel, best serves, and which bottle to buy first.',
}

export default function BarbadosRumGuide() {
  return (
    <div>
      <p style={{ letterSpacing: '0.3em', textTransform: 'uppercase', color: '#A97B3F', fontSize: 13, fontWeight: 700 }}>Guides · Barbados</p>
      <h1 style={{ fontSize: 44, margin: '12px 0 16px' }}>Barbados rum: balanced, rounded, quietly confident.</h1>
      <p style={{ lineHeight: 1.7, opacity: 0.9, maxWidth: 700 }}>
        Rum from Barbados is often called <strong>Bajan rum</strong>, Bajan being the word for
        someone or something from Barbados. If Jamaican rum is the loud one and Guyanese rum is
        the dark, rich one, Barbados rum sits in the middle: rounded, gently spiced, and very
        easy to get on with. It is where many people should start, and where plenty of rum
        drinkers happily stay.
      </p>

      <h2 style={{ fontSize: 30, margin: '32px 0 12px' }}>What does Bajan rum taste like?</h2>
      <p style={{ lineHeight: 1.7, opacity: 0.9, maxWidth: 700 }}>
        Expect vanilla, toasted oak, banana, apricot and soft baking spice, with a dryness at the
        finish that stops it feeling sweet or heavy. Barbados rum is usually a blend of pot still
        rum, which brings flavour and body, and column still rum, which brings lightness and
        balance. That blend is the whole point: character without rough edges.
      </p>
      <p style={{ lineHeight: 1.7, opacity: 0.9, maxWidth: 700 }}>
        Barbados also has a strong estate tradition. Mount Gay, the island&apos;s best-known
        distillery, dates to 1703 and is widely regarded as the world&apos;s oldest commercial
        rum distillery. When people search for Bajan estate rum, this is usually what they mean:
        rum made, aged and blended on the island, rather than bulk spirit shipped elsewhere.
      </p>

      <h2 style={{ fontSize: 30, margin: '32px 0 12px' }}>Which Barbados rum should you buy first?</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 20, marginTop: 20 }}>
        <div className="card">
          <h3 style={{ fontSize: 24 }}>Mount Gay Eclipse · £25.95</h3>
          <p style={{ opacity: 0.85, lineHeight: 1.6 }}>
            The starting point. Bright, fruity and approachable, made for mixing and for a first
            proper rum and ginger or Rum Punch. If you are moving up from supermarket spiced rum
            or white rum and cola, start here.
          </p>
          <p style={{ marginTop: 12 }}>
            <a href="/shop/mount-gay-eclipse" style={{ fontWeight: 700 }}>See Mount Gay Eclipse →</a>
          </p>
        </div>
        <div className="card">
          <h3 style={{ fontSize: 24 }}>Mount Gay Black Barrel · £44.95</h3>
          <p style={{ opacity: 0.85, lineHeight: 1.6 }}>
            The step up. Finished in deeply charred bourbon barrels, so more vanilla, toasted
            coconut, dried fruit and spice, with enough weight to sip neat or use in an Old
            Fashioned. Buy this if you already like whisky or aged rum.
          </p>
          <p style={{ marginTop: 12 }}>
            <a href="/shop/mount-gay-black-barrel" style={{ fontWeight: 700 }}>See Mount Gay Black Barrel →</a>
          </p>
        </div>
      </div>

      <h2 style={{ fontSize: 30, margin: '32px 0 12px' }}>How to drink Barbados rum</h2>
      <p style={{ lineHeight: 1.7, opacity: 0.9, maxWidth: 700 }}>
        <strong>Eclipse</strong> is built for long drinks: ginger ale with lime, Rum Punch, or a
        simple rum and cola where you can still taste the rum. <strong>Black Barrel</strong> works
        neat, over one big ice cube, or in an Old Fashioned with a little demerara syrup and
        bitters. Both make a very good Daiquiri if you prefer a drier, more grown-up version.
        See our <a href="/cocktails" style={{ fontWeight: 700 }}>cocktail recipes</a> for serves.
      </p>

      <h2 style={{ fontSize: 30, margin: '32px 0 12px' }}>Barbados vs Jamaica vs Guyana</h2>
      <p style={{ lineHeight: 1.7, opacity: 0.9, maxWidth: 700 }}>
        Barbados is balance. Jamaica is funk: ripe banana, pineapple and pot still character that
        divides opinion in the best way. Guyana is depth: dark Demerara richness, dried fruit and
        molasses weight from wooden stills. None is better, they are different moods. Not sure
        which mood is yours? Take the <a href="/quiz" style={{ fontWeight: 700 }}>rum quiz</a>,
        then log what you taste in your <a href="/journal" style={{ fontWeight: 700 }}>Journal</a>.
      </p>

      <h2 style={{ fontSize: 30, margin: '32px 0 12px' }}>Common questions</h2>
      <p style={{ lineHeight: 1.7, opacity: 0.9, maxWidth: 700 }}>
        <strong>Is Bajan rum the same as Barbados rum?</strong><br />
        Yes. Bajan simply means from Barbados.
      </p>
      <p style={{ lineHeight: 1.7, opacity: 0.9, maxWidth: 700 }}>
        <strong>Is Barbados rum sweet?</strong><br />
        Generally no. Good Bajan rum is relatively dry, with sweetness coming from oak and fruit
        flavours rather than added sugar.
      </p>
      <p style={{ lineHeight: 1.7, opacity: 0.9, maxWidth: 700 }}>
        <strong>Eclipse or Black Barrel?</strong><br />
        Eclipse for mixing and first bottles. Black Barrel for sipping, gifts, and whisky drinkers
        crossing over.
      </p>

      <p style={{ marginTop: 28, opacity: 0.85, lineHeight: 1.6 }}>
        Browse the <a href="/shop" style={{ fontWeight: 700 }}>full rum shelf</a> or read more
        <a href="/guides" style={{ fontWeight: 700 }}> island guides</a>. UK delivery £5.95 flat,
        you must be 18+ to purchase alcohol.
      </p>
    </div>
  )
}