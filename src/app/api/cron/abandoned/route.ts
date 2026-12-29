import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SECRET_KEY!
);

function authorised(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  const auth = req.headers.get('authorization');
  const header = req.headers.get('x-cron-secret');
  return auth === `Bearer ${secret}` || header === secret;
}

export async function GET(req: Request) {
  if (!authorised(req)) {
    return Response.json({ error: 'Unauthorised' }, { status: 401 });
  }

  // Find baskets older than 1 hour, not yet emailed
  const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
  const { data } = await supabase.from('abandoned_baskets')
    .select('*')
    .is('emailed_at', null)
    .lt('created_at', oneHourAgo)
    .limit(20);

  let sent = 0;
  let recovered = 0;
  let failed = 0;

  for (const b of data || []) {
    // Check if they already ordered since abandoning, case-insensitive
    const emailPattern = b.email.replace(/[%_\\]/g, '\\$&');
    const { data: orders } = await supabase.from('orders')
      .select('id')
      .ilike('email', emailPattern)
      .gt('created_at', b.created_at)
      .limit(1);

    if (orders?.length) {
      await supabase.from('abandoned_baskets')
        .update({ emailed_at: new Date().toISOString(), recovered: true })
        .eq('id', b.id);
      recovered++;
      continue;
    }

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_SITE_URL}/api/abandoned-basket`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-cron-secret': process.env.CRON_SECRET!,
        },
        body: JSON.stringify({ email: b.email, items: b.items, total: b.total_pence / 100 }),
      });

      if (!res.ok) throw new Error(`Email route returned ${res.status}`);

      // Only mark emailed after the email actually sent
      await supabase.from('abandoned_baskets')
        .update({ emailed_at: new Date().toISOString() })
        .eq('id', b.id);
      sent++;
    } catch (e) {
      console.error('Abandoned basket email failed for basket', b.id, e);
      failed++;
    }
  }

  return Response.json({ found: data?.length || 0, sent, recovered, failed });
}