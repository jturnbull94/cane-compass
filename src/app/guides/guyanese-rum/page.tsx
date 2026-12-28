export const metadata = {
  title: 'Guyanese Rum Guide: Demerara Rum Explained',
  description: 'Guyanese rum explained in plain English. Demerara sugar, wooden stills, El Dorado 8YO vs 12YO, flavour, best serves, and which bottle to buy first.',
}

export default function GuyaneseRumGuide() {
  return (
    <div>
      <p style={{ letterSpacing: '0.3em', textTransform: 'uppercase', color: '#A97B3F', fontSize: 13, fontWeight: 700 }}>Guides · Guyana</p>
      <h1 style={{ fontSize: 44, margin: '12px 0 16px' }}>Guyanese rum: dark, rich, Demerara-deep.</h1>
      <p style={{ lineHeight: 1.7, opacity: 0.9, maxWidth: 700 }}>
        If Barbados rum is balance and Jamaican rum is funk, Guyanese rum is depth. It comes from
        Guyana on the north coast of South America, made with Demerara sugar and molasses, and
        the best of it has a weight and richness other islands do not quite match. Dried fruit,
        dark sugar, spice and oak, in a glass that feels like evening.
      </p>

      <h2 style={{ fontSize: 30, margin: '32px 0 12px' }}>What does Guyanese rum taste like?</h2>
      <p style={{ lineHeight: 1.7, opacity: 0.9, maxWidth: 700 }}>
        Expect raisins, prunes, dark toffee, vanilla, cinnamon and a molasses richness underneath.
        It often tastes sweeter than Barbados rum, though much of that impression comes from
        flavour rather than added sugar. The finish tends to be long, warm and woody.
      </p>
      <p style={{ lineHeight: 1.7, opacity: 0.9, maxWidth: 700 }}>
        The secret is the stills. Guyana&apos;s Diamond Distillery, home of El Dorado, keeps
        historic wooden stills still working, including wooden pot and column stills that exist
        almost nowhere else. Wooden still depth is not marketing language, it is literally how
        this rum gets its character. When people talk about Demerara rum, they mean rum from
        this region and tradition, named after the Demerara river and its sugar.
      </p>

      <h2 style={{ fontSize: 30, margin: '32px 0 12px' }}>Which Guyanese rum should you buy first?</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 20, marginTop: 20 }}>
        <div className="card">
          <h3 style={{ fontSize: 24 }}>El Dorado 8YO · £35.95</h3>
          <p style={{ opacity: 0.85, lineHeight: 1.6 }}>
            The introduction. Rich and rounded with dried fruit and spice, versatile enough for
            a Rum Old Fashioned, a dark Daiquiri twist, or sipping over ice. Start here if you
            like spiced rum but want the real thing underneath.
          </p>
          <p style={{ marginTop: 12 }}>
            <a href="/shop/el-dorado-8yo" style={{ fontWeight: 700 }}>See El Dorado 8YO →</a>
          </p>
        </div>
        <div className="card">
          <h3 style={{ fontSize: 24 }}>El Dorado 12YO · £42.95</h3>
          <p style={{ opacity: 0.85, lineHeight: 1.6 }}>
            The sipper. Older, deeper, more oak, dried fruit and dark sugar, with a longer finish.
            This is an after-dinner rum, neat or with one ice cube. Buy this for whisky drinkers,
            cigar weather, and slow evenings.
          </p>
          <p style={{ marginTop: 12 }}>
            <a href="/shop/el-dorado-12yo" style={{ fontWeight: 700 }}>See El Dorado 12YO →</a>
          </p>
        </div>
      </div>

      <h2 style={{ fontSize: 30, margin: '32px 0 12px' }}>How to drink Guyanese rum</h2>
      <p style={{ lineHeight: 1.7, opacity: 0.9, maxWidth: 700 }}>
        <strong>8YO</strong> handles cocktails with backbone: Old Fashioned, Rum Punch with a
        darker base, or ginger beer for a rich Dark and Stormy style serve. <strong>12YO</strong>
        deserves neat first, then decide if it needs ice. Both pair well with dark chocolate,
        which sounds like a sales line until you try it. See our
        <a href="/cocktails" style={{ fontWeight: 700 }}> cocktail recipes</a> for serves.
      </p>

      <h2 style={{ fontSize: 30, margin: '32px 0 12px' }}>Guyana vs Barbados vs Jamaica</h2>
      <p style={{ lineHeight: 1.7, opacity: 0.9, maxWidth: 700 }}>
        Guyana is depth. <a href="/guides/barbados-rum" style={{ fontWeight: 700 }}>Barbados</a> is
        balance, rounded and dry. Jamaica is funk, ripe fruit and pot still character. If you
        want comfort and richness, start in Guyana. Not sure? Take the
        <a href="/quiz" style={{ fontWeight: 700 }}> rum quiz</a>, then log what you taste in
        your <a href="/journal" style={{ fontWeight: 700 }}>Journal</a>.
      </p>

      <h2 style={{ fontSize: 30, margin: '32px 0 12px' }}>Common questions</h2>
      <p style={{ lineHeight: 1.7, opacity: 0.9, maxWidth: 700 }}>
        <strong>What is Demerara rum?</strong><br />
        Rum from the Demerara region of Guyana, traditionally made from Demerara sugar and
        molasses. El Dorado is the best-known example.
      </p>
      <p style={{ lineHeight: 1.7, opacity: 0.9, maxWidth: 700 }}>
        <strong>Is Guyanese rum sweet?</strong><br />
        It tastes rich and rounded, with dried fruit and dark sugar flavours. It is fuller than
        Barbados rum, but good bottles are not syrupy.
      </p>
      <p style={{ lineHeight: 1.7, opacity: 0.9, maxWidth: 700 }}>
        <strong>El Dorado 8YO or 12YO?</strong><br />
        8YO for cocktails and first bottles. 12YO for sipping neat and gifts.
      </p>

      <p style={{ marginTop: 28, opacity: 0.85, lineHeight: 1.6 }}>
        Browse the <a href="/shop" style={{ fontWeight: 700 }}>full rum shelf</a> or read more
        <a href="/guides" style={{ fontWeight: 700 }}> island guides</a>. UK delivery £5.95 flat,
        you must be 18+ to purchase alcohol.
      </p>
    </div>
  )
}