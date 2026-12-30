import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  if (!process.env.CRON_SECRET || req.headers.get('x-cron-secret') !== process.env.CRON_SECRET) {
    return Response.json({ error: 'Unauthorised' }, { status: 401 })
  }
    const { email, firstName } = await req.json();
  const safeFirstName = typeof firstName === 'string'
    ? firstName.trim().replace(/[<>&"']/g, '').slice(0, 40)
    : '';
    const displayName = safeFirstName
    ? safeFirstName.charAt(0).toUpperCase() + safeFirstName.slice(1)
    : '';
  const greeting = displayName ? `Hi ${displayName},` : 'Hi there,';

  if (!email) {
    return Response.json({ error: 'Email required' }, { status: 400 });
  }

  try {
    await resend.emails.send({
      from: 'James at Cane Compass <james@cane-compass.co.uk>',
      to: email,
      subject: 'Welcome to Compass Club — here’s 10% off your first rum',
      html: `
        <div style="background:#F3EBDD;padding:24px 0;font-family:Arial,sans-serif;color:#142733;">
          <div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;">
            <div style="background:#142733;padding:24px;text-align:center;">
              <div style="font-family:Georgia,serif;font-size:28px;letter-spacing:3px;color:#ffffff;">CANE COMPASS</div>
              <div style="font-size:12px;letter-spacing:2px;color:#C9A86A;margin-top:6px;">CURATED RUM &nbsp;•&nbsp; DARLINGTON, UK</div>
            </div>
            <div style="padding:28px;">
              <h1 style="font-family:Georgia,serif;font-size:26px;margin:0 0 12px;">Welcome aboard 🧭</h1>
                 <p style="font-size:16px;line-height:1.6;">${greeting}</p>
              <p style="font-size:16px;line-height:1.6;">Thanks for joining Compass Club. You're in.</p>
              <p style="font-size:16px;line-height:1.6;">Here's your code for 10% off your first order:</p>
              <div style="text-align:center;background:#F3EBDD;border:1px dashed #A97B3F;border-radius:10px;padding:16px;margin:16px 0;">
                <div style="font-family:Georgia,serif;font-size:32px;letter-spacing:4px;">COMPASS10</div>
                <div style="font-size:13px;opacity:0.7;">Use at checkout on cane-compass.co.uk</div>
              </div>
              <p style="font-size:16px;line-height:1.6;">Not sure where to start? Take the 60-second quiz:</p>
              <p style="text-align:center;margin:20px 0;"><a href="https://www.cane-compass.co.uk/quiz" style="display:inline-block;background:#142733;color:#fff;text-decoration:none;padding:12px 24px;border-radius:24px;font-size:15px;">Take the Quiz →</a></p>
              <p style="font-size:14px;opacity:0.7;">— James, Cane Compass<br>Cane Compass Ltd · Company No. 17450161<br>71-75 Shelton Street, Covent Garden, London, WC2H 9JQ</p>
            </div>
            <div style="background:#F3EBDD;padding:14px;text-align:center;font-size:12px;opacity:0.7;">You joined Compass Club at cane-compass.co.uk</div>
          </div>
        </div>
      `,
    });

    return Response.json({ ok: true });
  } catch (err) {
    console.error('Resend error:', err);
    return Response.json({ error: 'Failed to send' }, { status: 500 });
  }
}
