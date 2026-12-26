export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, message } = req.body || {};

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Please fill in all fields.' });
  }

  // Log submission in Vercel Function Logs
  console.log('New portfolio contact message:', {
    name,
    email,
    message,
    receivedAt: new Date().toISOString(),
  });

  // Optional: If you add RESEND_API_KEY in Vercel Environment Variables, this sends an email automatically
  if (process.env.RESEND_API_KEY) {
    try {
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Portfolio Contact <onboarding@resend.dev>',
          to: ['varun568j@gmail.com'],
          subject: `Portfolio Message from ${name}`,
          text: `Name: ${name}
Email: ${email}

Message:
${message}`,
        }),
      });
    } catch (emailErr) {
      console.error('Resend email error:', emailErr);
    }
  }

  return res.status(200).json({
    ok: true,
    message: 'Message sent successfully! I will get back to you soon.',
  });
}
