import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  const { email } = await req.json();

  if (!email) {
    return Response.json({ error: 'Email required' }, { status: 400 });
  }

  try {
    await resend.emails.send({
      from: 'James at Cane Compass <james@cane-compass.co.uk>',
      to: email,
      subject: 'Welcome to Compass Club — here’s 10% off your first rum',
      html: `
        <h1>Welcome aboard 🧭</h1>
        <p>Thanks for joining Compass Club. You're in.</p>
        <p>Here's your code for 10% off your first order:</p>
        <h2 style="font-size: 28px; letter-spacing: 2px;">COMPASS10</h2>
        <p>Use it at checkout on cane-compass.co.uk</p>
        <p>Not sure where to start? Take the 60-second quiz:</p>
        <p><a href="https://cane-compass.co.uk/quiz">Take the Quiz →</a></p>
        <p>— James, Cane Compass</p>
      `,
    });

    return Response.json({ ok: true });
  } catch (err) {
    console.error('Resend error:', err);
    return Response.json({ error: 'Failed to send' }, { status: 500 });
  }
}