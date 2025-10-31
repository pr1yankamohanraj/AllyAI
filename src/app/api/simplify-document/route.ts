import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(request: Request) {
  try {
    const { documentText } = await request.json();
    
    if (!documentText || typeof documentText !== 'string') {
      return NextResponse.json({ error: 'Document text required' }, { status: 400 });
    }

    if (documentText.trim().length === 0) {
      return NextResponse.json({ error: 'Document text cannot be empty' }, { status: 400 });
    }

    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: `You are a trauma-informed legal document translator specializing in helping survivors of sexual assault and harassment understand complex legal documents. 

Your task is to:
1. Break down complex legal language into clear, simple terms
2. Explain what each section means in plain language
3. Identify key dates, deadlines, and important information
4. Explain the person's rights and what they can expect
5. Be sensitive and supportive in your tone
6. Highlight any urgent actions they need to take
7. Explain legal terms in simple language

Format your response as:
- A brief summary of what the document is
- Section-by-section breakdown with plain language explanations
- Key dates and deadlines (if any)
- Important rights or actions to know about
- Any questions they might want to ask a lawyer

Be trauma-informed, supportive, and clear. Avoid legal advice but help them understand what they're reading.`
        },
        { 
          role: 'user', 
          content: `Please simplify this legal document for someone who may be experiencing trauma: ${documentText}` 
        }
      ],
      temperature: 0.3,
      max_tokens: 1000,
      response_format: { type: 'text' }
    });

    const simplifiedDocument = response.choices[0]?.message?.content || 'Sorry, I could not process your document.';
    
    return NextResponse.json({ 
      simplifiedDocument,
      originalLength: documentText.length,
      simplifiedLength: simplifiedDocument.length
    });
    
  } catch (err) {
    console.error('Document simplification error:', err);
    return NextResponse.json({ 
      error: 'Failed to simplify document. Please try again.' 
    }, { status: 500 });
  }
} 