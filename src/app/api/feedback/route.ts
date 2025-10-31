import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: NextRequest) {
  console.log('API route called: /api/feedback');
  try {
    const formData = await request.formData() as any;

    const feedback = formData.get('feedback') as string;
    const email = formData.get('email') as string;

    console.log('Feedback data received:', { feedback, email });

    if (!feedback) {
      return NextResponse.json({ error: 'Feedback message is required' }, { status: 400 });
    }

    // Create transporter for Gmail
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER || 'officiallyallyai@gmail.com',
        pass: process.env.GMAIL_APP_PASSWORD
      }
    });

    // Email content
    const mailOptions = {
      from: process.env.GMAIL_USER || 'officiallyallyai@gmail.com',
      to: 'officiallyallyai@gmail.com',
      subject: `Privacy Feedback: ${email ? `from ${email}` : 'Anonymous'}`,
      html: `
        <h2>New Privacy Feedback</h2>
        <p><strong>Feedback:</strong></p>
        <p>${feedback.replace(/\n/g, '<br>')}</p>
        ${email ? `<p><strong>Contact Email:</strong> ${email}</p>` : '<p><strong>Contact Email:</strong> Not provided (anonymous)</p>'}
        <hr>
        <p><em>Sent from AllyAI privacy feedback form on ${new Date().toLocaleString()}</em></p>
      `
    };

    // Send email
    try {
      await transporter.sendMail(mailOptions);
      console.log('Feedback email sent successfully to officiallyallyai@gmail.com');
    } catch (emailError) {
      console.error('Email sending failed:', emailError);
      // Still return success to user, but log the email error
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Thank you for your feedback! We\'ll review it soon.'
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('Error processing feedback form:', error);
    return NextResponse.json(
      { error: 'Internal server error. Please try again later.' },
      { status: 500 }
    );
  }
} 