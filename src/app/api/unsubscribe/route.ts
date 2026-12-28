import { NextResponse } from 'next/server'
import { supabase } from '../../../../lib/supabase'

export async function POST(req: Request) {
  try {
    const { token } = await req.json()

    if (!token || typeof token !== 'string') {
      return NextResponse.json({ error: 'Missing token' }, { status: 400 })
    }

    const { data, error } = await supabase.rpc('unsubscribe_by_token', {
      p_token: token,
    })

    if (error) {
      console.error('Unsubscribe failed:', error.message)
      return NextResponse.json({ error: 'Could not unsubscribe, please try again' }, { status: 500 })
    }

    if (!data) {
      return NextResponse.json({ error: 'This unsubscribe link is not recognised' }, { status: 404 })
    }

    return NextResponse.json({ ok: true })
  } catch (e: any) {
    console.error(e)
    return NextResponse.json({ error: 'Could not unsubscribe, please try again' }, { status: 500 })
  }
}