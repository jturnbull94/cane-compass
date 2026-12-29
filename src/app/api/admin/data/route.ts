import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { isAdmin } from '../../../../../lib/admin-auth'

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SECRET_KEY!
)

export async function GET(req: Request) {
  if (!isAdmin(req)) {
    return NextResponse.json({ error: 'Unauthorised' }, { status: 401 })
  }

  const [ordersRes, rumsRes, signupsRes] = await Promise.all([
    supabaseAdmin.from('orders').select('*').order('created_at', { ascending: false }),
    supabaseAdmin.from('rums')
      .select('id, name, price, price_pence, stock_quantity, is_active')
      .order('name'),
    supabaseAdmin.from('email_signups')
      .select('email, first_name, created_at, unsubscribed_at')
      .order('created_at', { ascending: false }),
  ])

  if (ordersRes.error || rumsRes.error || signupsRes.error) {
    console.error('Admin data failed', ordersRes.error, rumsRes.error, signupsRes.error)
    return NextResponse.json({ error: 'Could not load admin data' }, { status: 500 })
  }

  return NextResponse.json({
    orders: ordersRes.data,
    rums: rumsRes.data,
    signups: signupsRes.data,
  })
}