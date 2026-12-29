import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
    if (req.headers.get('x-cron-secret') !== process.env.CRON_SECRET) {
    return Response.json({ error: 'Unauthorised' }, { status: 401 });
  }
  const { email, items, total } = await req.json();

  if (!email || !items?.length) {
    return Response.json({ error: 'Email + items required' }, { status: 400 });
  }

  const itemsHtml = (items || []).map((i: any) => 
    `<li>${i.name} x ${i.quantity || 1} — £${Number(i.price || 0).toFixed(2)}</li>`
  ).join('');

  const { error } = await resend.emails.send({
    from: 'James at Cane Compass <james@cane-compass.co.uk>',
    to: email,
    subject: `You left something in your basket 🧭 — still want it?`,
    html: `
      <div style="background:#F3EBDD;padding:24px 0;font-family:Arial,sans-serif;color:#142733;">
        <div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;">
          <div style="background:#142733;padding:24px;text-align:center;">
            <div style="font-family:Georgia,serif;font-size:28px;letter-spacing:3px;color:#ffffff;">CANE COMPASS</div>
            <div style="font-size:12px;letter-spacing:2px;color:#C9A86A;margin-top:6px;">YOU LEFT SOMETHING BEHIND</div>
          </div>
          <div style="padding:28px;">
            <h1 style="font-family:Georgia,serif;font-size:26px;margin:0 0 12px;">Still thinking about it?</h1>
            <p style="font-size:16px;line-height:1.6;">You left these in your basket — they're still saved for you:</p>
            <ul style="font-size:15px;line-height:1.7;">${itemsHtml}</ul>
            <p style="font-size:16px;"><strong>Total: £${Number(total || 0).toFixed(2)}</strong> (includes £5.95 delivery)</p>
            <p style="font-size:16px;line-height:1.6;">Stock is limited on some of these — especially Hampden 8YO and Appleton 12YO.</p>
            <p style="text-align:center;margin:20px 0;"><a href="https://www.cane-compass.co.uk/basket" style="display:inline-block;background:#142733;color:#fff;text-decoration:none;padding:12px 24px;border-radius:24px;font-size:15px;">Complete Your Order →</a></p>
            <p style="font-size:14px;opacity:0.7;">Not sure which one to pick? Take the 60-second quiz:<br><a href="https://www.cane-compass.co.uk/quiz" style="color:#142733;">cane-compass.co.uk/quiz</a></p>
            <p style="font-size:14px;opacity:0.7;">— James, Cane Compass<br>Cane Compass Ltd · Company No. 17450161<br>71-75 Shelton Street, Covent Garden, London, WC2H 9JQ</p>
          </div>
          <div style="background:#F3EBDD;padding:14px;text-align:center;font-size:12px;opacity:0.7;">If you already bought this, ignore this email — your order is on its way.</div>
        </div>
      </div>
    `,
  });

  if (error) {
    console.error('Abandoned basket email failed', error);
    return Response.json({ error: 'Email failed' }, { status: 502 });
  }

  return Response.json({ ok: true });
}