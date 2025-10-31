import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { email, plan } = await req.json();
    if (!email || !plan) {
      return NextResponse.json({ error: 'Missing email or plan' }, { status: 400 });
    }
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: 'Missing RESEND_API_KEY' }, { status: 500 });
    }
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'noreply@allyai.org',
        to: email,
        subject: 'Your Crisis Plan',
        html: `<h2>Your Crisis Plan</h2><pre>${plan}</pre><p>This plan is private and for your eyes only. Stay safe.</p>`
      })
    });
    if (!response.ok) {
      const err = await response.json();
      return NextResponse.json({ error: err.error || 'Failed to send email' }, { status: 500 });
    }
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
} 