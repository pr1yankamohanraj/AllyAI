import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const CRISIS_KEYWORDS = [
  'suicide', 'kill myself', 'end my life', 'want to die', 'hurt myself', 'self-harm', 'overdose', 'can\'t go on', 'no reason to live', 'give up on life', 'take my life', 'hang myself', 'cut myself', 'jump off', 'emergency', 'crisis', 'die', 'harm myself'
];

function containsCrisis(message: string) {
  const lower = message.toLowerCase();
  return CRISIS_KEYWORDS.some(keyword => lower.includes(keyword));
}

export async function POST(request: Request) {
  try {
    const { message } = await request.json();
    if (!message || typeof message !== 'string') {
      return NextResponse.json({ error: 'Message required' }, { status: 400 });
    }

    if (containsCrisis(message)) {
      return NextResponse.json({
        reply: "I'm so sorry you're feeling this way. Your safety matters deeply. If you are in immediate danger or having thoughts of self-harm, please call 911 or reach out to a trusted person or crisis hotline right away. You are not alone, and there are people who care and want to help."
      });
    }

    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content:
            'You are AllyAI, a trauma-informed, supportive chatbot for survivors. Always respond with empathy, caution, and practical support. Never give medical or legal advice. If a user is in crisis, gently encourage them to reach out to a trusted person or professional.'
        },
        { role: 'user', content: message }
      ],
      temperature: 0.4,
      max_tokens: 300,
      response_format: { type: 'text' }
    });

    const reply = response.choices[0]?.message?.content || 'Sorry, I could not process your request.';
    return NextResponse.json({ reply });
  } catch (err) {
    console.error('AI chat error:', err);
    return NextResponse.json({ error: 'AI chat error' }, { status: 500 });
  }
} 