import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { createClient } from '@supabase/supabase-js'

const resend = new Resend(process.env.RESEND_API_KEY)
const SITE = 'https://www.cane-compass.co.uk'

function buildEmail(firstName: string | null, unsubscribeUrl: string) {
  const displayName = firstName
    ? firstName.charAt(0).toUpperCase() + firstName.slice(1)
    : ''
  const greeting = displayName ? `Hi ${displayName},` : 'Hi there,'

  const text = `${greeting}

Cane Compass has a new home: ${SITE}

We have rebuilt the shop around helping you choose well, not just buy a bottle. New on the site:

Island guides: Barbados, Guyana and Jamaica explained in plain English, including what rum funk actually means and which bottle to buy first.
${SITE}/guides

Rum quiz: answer a few questions and get a bottle matched to your taste.
${SITE}/quiz

Compare rums: put bottles side by side before you decide.
${SITE}/compare

Cocktail recipes: serves matched to the rums we stock.
${SITE}/cocktails

Your Journal: log what you taste, so your next bottle is an informed choice.
${SITE}/journal

To mark the launch, use COMPASS10 for 10% off your first order. Delivery is a flat £5.95 UK-wide, dispatched within 2 to 3 working days, courier 2 to 3 days after that. You must be 18+ to purchase alcohol.

Browse the shelf: ${SITE}/shop

Thanks,
James

Cane Compass Ltd, Company No. 17450161, 71-75 Shelton Street, Covent Garden, London, WC2H 9JQ
You are receiving this because you signed up for Cane Compass emails.
Unsubscribe: ${unsubscribeUrl}`

  const html = `
<div style="background:#F3EBDD;padding:24px 0;font-family:Arial,sans-serif;color:#142733;">
  <div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;">
    <div style="background:#142733;padding:24px;text-align:center;">
      <div style="font-family:Georgia,serif;font-size:28px;letter-spacing:3px;color:#ffffff;">CANE COMPASS</div>
      <div style="font-size:12px;letter-spacing:2px;color:#C9A86A;margin-top:6px;">CURATED RUM &nbsp;•&nbsp; DARLINGTON, UK</div>
    </div>
    <div style="padding:28px;">
      <h1 style="font-family:Georgia,serif;font-size:26px;margin:0 0 12px;">Our new site is live</h1>
      <p style="font-size:16px;line-height:1.6;">${greeting}</p>
      <p style="font-size:16px;line-height:1.6;">Cane Compass has a new home at <a href="${SITE}" style="color:#A97B3F;font-weight:bold;">cane-compass.co.uk</a>. We have rebuilt the shop around helping you choose well, not just buy a bottle.</p>
      <p style="font-size:16px;line-height:1.6;"><strong><a href="${SITE}/guides" style="color:#142733;">Island guides</a></strong> — Barbados, Guyana and Jamaica explained in plain English, including what rum funk actually means.</p>
      <p style="font-size:16px;line-height:1.6;"><strong><a href="${SITE}/quiz" style="color:#142733;">Rum quiz</a></strong> — answer a few questions and get a bottle matched to your taste.</p>
      <p style="font-size:16px;line-height:1.6;"><strong><a href="${SITE}/compare" style="color:#142733;">Compare rums</a></strong> — put bottles side by side before you decide.</p>
      <p style="font-size:16px;line-height:1.6;"><strong><a href="${SITE}/cocktails" style="color:#142733;">Cocktail recipes</a></strong> — serves matched to the rums we stock.</p>
      <p style="font-size:16px;line-height:1.6;"><strong><a href="${SITE}/journal" style="color:#142733;">Your Journal</a></strong> — log what you taste, so your next bottle is an informed choice.</p>
      <div style="text-align:center;background:#F3EBDD;border:1px dashed #A97B3F;border-radius:10px;padding:16px;margin:16px 0;">
        <div style="font-family:Georgia,serif;font-size:32px;letter-spacing:4px;">COMPASS10</div>
        <div style="font-size:13px;opacity:0.7;">10% off your first order, use at checkout</div>
      </div>
      <p style="font-size:16px;line-height:1.6;">Delivery is a flat £5.95 UK-wide, dispatched within 2 to 3 working days, courier 2 to 3 days after that. You must be 18+ to purchase alcohol.</p>
      <p style="text-align:center;margin:24px 0;">
        <a href="${SITE}/shop" style="background:#142733;color:#ffffff;padding:14px 28px;border-radius:8px;text-decoration:none;font-weight:bold;">Browse the rum shelf</a>
      </p>
      <p style="font-size:16px;line-height:1.6;">Thanks,<br/>James</p>
      <p style="font-size:12px;line-height:1.6;opacity:0.65;margin-top:28px;">
        Cane Compass Ltd, Company No. 17450161, 71-75 Shelton Street, Covent Garden, London, WC2H 9JQ<br/>
        You are receiving this because you signed up for Cane Compass emails.
        <a href="${unsubscribeUrl}" style="color:#A97B3F;">Unsubscribe</a>
      </p>
    </div>
  </div>
</div>`

  return { text, html }
}

export async function POST(req: Request) {
  try {
    const secret = req.headers.get('x-broadcast-secret')
    if (!process.env.BROADCAST_SECRET || secret !== process.env.BROADCAST_SECRET) {
      return NextResponse.json({ error: 'Unauthorised' }, { status: 401 })
    }

    const body = await req.json().catch(() => ({}))
    const mode = body.mode as string
    const testEmail = body.testEmail as string | undefined
    const onlyEmails = body.onlyEmails as string[] | undefined

    if (!['dry', 'test', 'live'].includes(mode)) {
      return NextResponse.json({ error: 'Mode must be dry, test or live' }, { status: 400 })
    }

    const supabaseAdmin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY || ''
    )

    const { data: subscribers, error } = await supabaseAdmin
      .from('email_signups')
      .select('email, first_name, unsubscribe_token')
      .is('unsubscribed_at', null)

    if (error) {
      console.error('Broadcast subscriber query failed:', error.message)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    const list = subscribers || []

    if (mode === 'dry') {
      return NextResponse.json({
        mode,
        recipients: list.length,
        withFirstName: list.filter((s) => s.first_name).length,
      })
    }

    const targets =
      mode === 'test'
        ? list.filter((s) => s.email.toLowerCase() === (testEmail || '').toLowerCase())
        : onlyEmails && onlyEmails.length
          ? list.filter((s) =>
              onlyEmails.some((e) => e.toLowerCase() === s.email.toLowerCase())
            )
          : list

    if (mode === 'test' && targets.length === 0) {
      return NextResponse.json(
        { error: 'Test email is not in subscriber list, add it via signup form first so unsubscribe token exists' },
        { status: 400 }
      )
    }

    let sent = 0
    const failures: string[] = []

    for (const sub of targets) {
      const unsubscribeUrl = `${SITE}/unsubscribe?token=${sub.unsubscribe_token}`
      const { text, html } = buildEmail(sub.first_name, unsubscribeUrl)

      const { error: sendError } = await resend.emails.send({
        from: 'James at Cane Compass <james@cane-compass.co.uk>',
        to: sub.email,
        subject: 'Our new site is live, plus 10% off your first rum',
        text,
        html,
        headers: {
          'List-Unsubscribe': `<${unsubscribeUrl}>`,
        },
      })

      if (sendError) {
        failures.push(sendError.message)
      } else {
        sent++
      }

      await new Promise((resolve) => setTimeout(resolve, 250))
    }

    return NextResponse.json({ mode, sent, failed: failures.length, failures })
  } catch (e: any) {
    console.error(e)
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}