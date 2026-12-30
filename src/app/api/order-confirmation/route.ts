import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  if (!process.env.CRON_SECRET || req.headers.get('x-cron-secret') !== process.env.CRON_SECRET) {
    return Response.json({ error: 'Unauthorised' }, { status: 401 });
  }
  const { email, orderId, total, items } = await req.json();

  const itemsHtml = (items || []).map((i: any) => 
    `<li>${i.name || i.rum_name || 'Rum'} x ${i.quantity || 1} — £${Number(i.price || 0).toFixed(2)}</li>`
  ).join('');

  await resend.emails.send({
    from: 'James at Cane Compass <james@cane-compass.co.uk>',
    to: email,
    bcc: 'james@cane-compass.co.uk',
    subject: `Order #${orderId} confirmed — thank you! 🧭`,
    html: `
      <div style="background:#F3EBDD;padding:24px 0;font-family:Arial,sans-serif;color:#142733;">
        <div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;">
          <div style="background:#142733;padding:24px;text-align:center;">
            <div style="font-family:Georgia,serif;font-size:28px;letter-spacing:3px;color:#ffffff;">CANE COMPASS</div>
            <div style="font-size:12px;letter-spacing:2px;color:#C9A86A;margin-top:6px;">ORDER CONFIRMED</div>
          </div>
          <div style="padding:28px;">
            <h1 style="font-family:Georgia,serif;font-size:26px;margin:0 0 12px;">Thank you! Your order is confirmed</h1>
            <p style="font-size:16px;line-height:1.6;">Order <strong>#${orderId}</strong></p>
            <p style="font-size:16px;line-height:1.6;">We're packing it now. We'll email you again when it ships.</p>
            <h3 style="font-family:Georgia,serif;">What you ordered:</h3>
            <ul style="font-size:15px;line-height:1.7;">${itemsHtml}</ul>
            <p style="font-size:16px;"><strong>Total: £${Number(total || 0).toFixed(2)}</strong> (includes £5.95 delivery)</p>
            <p style="font-size:14px;opacity:0.7;">Any problems? Reply to this email — it comes straight to me.<br>— James, Cane Compass<br>Cane Compass Ltd · Company No. 17450161<br>71-75 Shelton Street, Covent Garden, London, WC2H 9JQ</p>
          </div>
        </div>
      </div>
    `,
  });
// Alert to James
await resend.emails.send({
  from: 'Cane Compass Orders <james@cane-compass.co.uk>',
  to: 'james@cane-compass.co.uk',
  subject: `NEW ORDER #${orderId} — £${Number(total || 0).toFixed(2)}`,
  html: `
    <div style="font-family:Arial,sans-serif;padding:20px;">
      <h2>New order #${orderId}</h2>
      <p><strong>Customer:</strong> ${email}</p>
      <p><strong>Total:</strong> £${Number(total || 0).toFixed(2)}</p>
      <ul>${itemsHtml}</ul>
      <p><a href="https://www.cane-compass.co.uk/admin">Open Admin →</a></p>
    </div>
  `,
});
  return Response.json({ ok: true });
}