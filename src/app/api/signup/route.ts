import { createClient } from '@supabase/supabase-js'

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SECRET_KEY!
)

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}))

  if (body.website) return Response.json({ ok: true })

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: 'Please enter a valid email.' }, { status: 400 })
  }

  const firstName = typeof body.firstName === 'string'
    ? body.firstName.trim().slice(0, 50) || null
    : null

  const source = typeof body.source === 'string' && /^[a-z0-9_-]{1,30}$/i.test(body.source)
    ? body.source
    : 'footer'

  const emailPattern = email.replace(/[%_\\]/g, '\\$&')

  const { data: existing, error: lookupError } = await supabaseAdmin
    .from('email_signups')
    .select('email, unsubscribed_at')
    .ilike('email', emailPattern)
    .limit(1)

  if (lookupError) {
    console.error('Signup lookup failed', lookupError)
    return Response.json({ error: 'Could not sign you up. Please try again.' }, { status: 500 })
  }

  let shouldSendWelcome = false

  if (!existing || existing.length === 0) {
    const { error: insertError } = await supabaseAdmin
      .from('email_signups')
      .insert({ email, first_name: firstName, source })

    if (insertError) {
      if (insertError.code === '23505') {
        return Response.json({ ok: true, alreadySubscribed: true })
      }
      console.error('Signup insert failed', insertError)
      return Response.json({ error: 'Could not sign you up. Please try again.' }, { status: 500 })
    }
    shouldSendWelcome = true
  } else if (existing[0].unsubscribed_at) {
    const { error: updateError } = await supabaseAdmin
      .from('email_signups')
      .update({ unsubscribed_at: null, first_name: firstName, source })
      .ilike('email', emailPattern)

    if (updateError) {
      console.error('Signup reactivation failed', updateError)
      return Response.json({ error: 'Could not sign you up. Please try again.' }, { status: 500 })
    }
    shouldSendWelcome = true
  } else {
    return Response.json({ ok: true, alreadySubscribed: true })
  }

  if (shouldSendWelcome) {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_SITE_URL}/api/welcome`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-cron-secret': process.env.CRON_SECRET || '',
        },
        body: JSON.stringify({ email, firstName }),
      })
      if (!res.ok) console.error('Welcome email route returned', res.status)
    } catch (e) {
      console.error('Welcome email failed', e)
    }
  }

  return Response.json({ ok: true })
}