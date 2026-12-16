import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function GET() {
  // Find baskets older than 1 hour, not yet emailed
  const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
  const { data } = await supabase.from('abandoned_baskets')
    .select('*')
    .is('emailed_at', null)
    .lt('created_at', oneHourAgo)
    .limit(20);

  for (const b of data || []) {
    // Check if they already ordered since abandoning
    const { data: orders } = await supabase.from('orders').select('id').eq('email', b.email).gt('created_at', b.created_at).limit(1);
    if (orders?.length) {
      await supabase.from('abandoned_baskets').update({ emailed_at: new Date().toISOString(), recovered: true }).eq('id', b.id);
      continue;
    }

    await fetch(`${process.env.NEXT_PUBLIC_SITE_URL}/api/abandoned-basket`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: b.email, items: b.items, total: b.total_pence / 100 }),
    });

    await supabase.from('abandoned_baskets').update({ emailed_at: new Date().toISOString() }).eq('id', b.id);
  }

  return Response.json({ sent: data?.length || 0 });
}