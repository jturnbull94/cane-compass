import { createClient } from '@supabase/supabase-js'
import { Resend } from 'resend'

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SECRET_KEY!
)

const resend = new Resend(process.env.RESEND_API_KEY)

const SWEETNESS = ['low', 'medium', 'high']
const OCCASION = ['sipping', 'mixing', 'gifting']
const BUDGET = ['any', 'under30', '30-45', 'over45']
const EXPERIENCE = ['any', 'new', 'explorer', 'geek']

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}))

  // Honeypot: real users never fill this
  if (body.website) return Response.json({ ok: true })

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: 'Enter a valid email address' }, { status: 400 })
  }

  const a = body.answers || {}
  const answers = {
    island: typeof a.island === 'string' ? a.island.slice(0, 50) : 'Any',
    funk: Number.isInteger(a.funk) && a.funk >= 1 && a.funk <= 5 ? a.funk : 3,
    sweetness: SWEETNESS.includes(a.sweetness) ? a.sweetness : 'medium',
    occasion: OCCASION.includes(a.occasion) ? a.occasion : 'sipping',
    budget: BUDGET.includes(a.budget) ? a.budget : 'any',
    experience: EXPERIENCE.includes(a.experience) ? a.experience : 'any',
  }

  const rawIds: unknown[] = Array.isArray(body.resultRumIds) ? body.resultRumIds : []
  const rumIds: number[] = [...new Set(
    rawIds.filter((n): n is number => typeof n === 'number' && Number.isInteger(n))
  )].slice(0, 3)

  if (rumIds.length === 0) {
    return Response.json({ error: 'No quiz result to save' }, { status: 400 })
  }

  const { data: rums, error: rumError } = await supabaseAdmin
    .from('rums')
    .select('id, name, slug, island, price_pence, best_serve')
    .in('id', rumIds)
    .eq('is_active', true)

  if (rumError || !rums || rums.length === 0) {
    return Response.json({ error: 'Could not find those rums' }, { status: 400 })
  }

  // Keep the quiz ranking order
  const ordered: any[] = rumIds
    .map((id: number) => rums.find((r: any) => r.id === id))
    .filter(Boolean)

  const marketingConsent = body.marketingConsent === true

  const { error: insertError } = await supabaseAdmin.from('quiz_results').insert({
    email,
    answers,
    result_rum_ids: ordered.map((r: any) => r.id),
    top_rum_id: ordered[0].id,
    marketing_consent: marketingConsent,
  })

  if (insertError) {
    console.error('Quiz result insert failed', insertError)
    return Response.json({ error: 'Could not save your result' }, { status: 500 })
  }

  if (marketingConsent) {
    const { data: existing } = await supabaseAdmin
      .from('email_signups')
      .select('email, unsubscribed_at')
      .ilike('email', email.replace(/[%_\\]/g, '\\$&'))
      .limit(1)

    if (!existing || existing.length === 0) {
      await supabaseAdmin.from('email_signups').insert({ email })
    } else if (existing[0].unsubscribed_at) {
      await supabaseAdmin.from('email_signups')
        .update({ unsubscribed_at: null })
        .ilike('email', email.replace(/[%_\\]/g, '\\$&'))
    }
  }

  const rumsHtml = ordered.map((r: any, i: number) => `
    <div style="border:1px solid #eee;border-radius:12px;padding:16px;margin:0 0 12px;">
      <div style="font-size:12px;letter-spacing:2px;color:#A97B3F;font-weight:bold;">${i === 0 ? 'YOUR TOP MATCH' : 'ALSO WORTH A LOOK'}${r.island ? ' · ' + r.island.toUpperCase() : ''}</div>
      <div style="font-family:Georgia,serif;font-size:22px;margin:6px 0;">${r.name}</div>
      ${r.price_pence ? `<div style="font-size:16px;">£${(r.price_pence / 100).toFixed(2)}</div>` : ''}
      ${r.best_serve ? `<div style="font-size:14px;opacity:0.8;margin-top:4px;">Best for: ${r.best_serve}</div>` : ''}
      ${r.slug ? `<div style="margin-top:10px;"><a href="https://www.cane-compass.co.uk/shop/${r.slug}" style="color:#142733;font-weight:bold;">View this rum →</a></div>` : ''}
    </div>
  `).join('')

  const { error: emailError } = await resend.emails.send({
    from: 'James at Cane Compass <james@cane-compass.co.uk>',
    to: email,
    subject: `Your rum match: ${ordered[0].name} 🧭`,
    html: `
      <div style="background:#F3EBDD;padding:24px 0;font-family:Arial,sans-serif;color:#142733;">
        <div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;">
          <div style="background:#142733;padding:24px;text-align:center;">
            <div style="font-family:Georgia,serif;font-size:28px;letter-spacing:3px;color:#ffffff;">CANE COMPASS</div>
            <div style="font-size:12px;letter-spacing:2px;color:#C9A86A;margin-top:6px;">YOUR QUIZ RESULT</div>
          </div>
          <div style="padding:28px;">
            <h1 style="font-family:Georgia,serif;font-size:26px;margin:0 0 12px;">Here's your match</h1>
            <p style="font-size:16px;line-height:1.6;">Based on your answers — ${answers.island === 'Any' ? 'any island' : answers.island}, funk ${answers.funk}/5, ${answers.sweetness} sweetness, for ${answers.occasion} — these are the bottles we'd point you at:</p>
            ${rumsHtml}
            <p style="font-size:14px;opacity:0.7;">You asked us to email this result from cane-compass.co.uk/quiz.${marketingConsent ? ' You also opted in to occasional emails from Cane Compass, you can unsubscribe from any of those.' : ''}</p>
            <p style="font-size:14px;opacity:0.7;">— James, Cane Compass<br>Cane Compass Ltd · Company No. 17450161<br>71-75 Shelton Street, Covent Garden, London, WC2H 9JQ</p>
          </div>
        </div>
      </div>
    `,
  })

  if (emailError) {
    console.error('Quiz result email failed', emailError)
    return Response.json({ error: 'Result saved, but the email failed to send' }, { status: 502 })
  }

  return Response.json({ ok: true })
}