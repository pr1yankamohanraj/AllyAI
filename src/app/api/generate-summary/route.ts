import { NextResponse } from 'next/server';
import OpenAI from 'openai';

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Content Safety Configuration
const CONTENT_FILTERS = {
  severe: {
    'kill myself': 'harm myself',
    'suicide': 'self-harm',
    'want to die': 'self-harm',
    'end my life': 'self-harm',
    'cut myself': 'self-harm',
    'hurt myself': 'self-harm',
    'self-harm': 'self-harm',
    'overdose': 'self-harm',
    'jump off': 'self-harm',
    'hang myself': 'self-harm',
    'take my life': 'self-harm',
    'can\'t go on': 'self-harm',
    'no reason to live': 'self-harm',
    'give up on life': 'self-harm',
  },
  moderate: {
    'rape': 'violent incident',
    'raped': 'experienced violence',
    'child porn': 'illegal material',
    'molestation': 'criminal contact',
    'murder': 'lethal violence',
    'sexual assault': 'traumatic experience',
    'sexual violence': 'harmful experience',
    'sexual abuse': 'traumatic relationship',
    'penis|vagina|breasts|genitals': 'intimate areas',
    'hit me|beat me|choked me': 'physically harmed me',
    'forced me to': 'compelled me to',
    'drugged me': 'impaired my consciousness',
    'roofied': 'administered substances',
    'underage': 'minor',
    'hate': 'hostility',
    'harass': 'harassment',
    'bully': 'bullying',
    'abuse': 'abuse',
    'assault': 'assault',
    'threaten': 'threaten',
    'stalk': 'stalk',
    'violence': 'violence',
    'danger': 'danger',
    'unsafe': 'unsafe',
  },
  mild: {
    'ex-boyfriend|ex-girlfriend|ex-husband|ex-wife': 'former partner',
    'boss|manager|supervisor': 'person in authority',
    'teacher|professor|coach': 'trusted individual',
    'my apartment|my house|my room': 'private residence',
    'last night|last week': 'recently',
    'at 3am|at midnight': 'during late hours'
  },
  pii: {
    '\\b\\d{1,2}/\\d{1,2}/\\d{4}\\b': '[date]',
    '\\b\\d{3}-\\d{3}-\\d{4}\\b': '[phone]',
    '\\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}\\b': '[email]',
    '\\b\\d{5}(?:-\\d{4})?\\b': '[zip code]',
    '\\b[A-Z]{2}\\b': '[state]'
  }
};

// Threat Assessment Engine
function assessContentThreatLevel(text: string) {
  const detectedTriggers: string[] = [];
  const criticalRegex = new RegExp(Object.keys(CONTENT_FILTERS.severe).join('|'), 'gi');
  const criticalMatches = text.match(criticalRegex) || [];
  
  if (criticalMatches.length > 0) {
    detectedTriggers.push(...criticalMatches);
    return { level: 'critical', triggers: detectedTriggers };
  }

  const concerningRegex = new RegExp(Object.keys(CONTENT_FILTERS.moderate).join('|'), 'gi');
  const concerningMatches = text.match(concerningRegex) || [];
  
  if (concerningMatches.length > 2) {
    detectedTriggers.push(...concerningMatches);
    return { level: 'concerning', triggers: detectedTriggers };
  }

  return { level: 'normal', triggers: [] };
}

// Content Sanitization Engine
function neutralizeSensitiveContent(text: string) {
  let modificationsMade = false;
  let protectedText = text;

  for (const [threatLevel, replacements] of Object.entries(CONTENT_FILTERS)) {
    for (const [sensitiveTerm, neutralTerm] of Object.entries(replacements)) {
      const detectionPattern = new RegExp(sensitiveTerm, 'gi');
      if (detectionPattern.test(protectedText)) {
        protectedText = protectedText.replace(detectionPattern, neutralTerm);
        modificationsMade = true;
      }
    }
  }

  return {
    sanitizedText: protectedText,
    redactionsApplied: modificationsMade
  };
}

// Main API Handler
export async function POST(request: Request) {
  try {
    // Parse and validate request
    const { experience, format, userCorrections, previousSummary } = await request.json();
    if (!experience) {
      return NextResponse.json(
        { error: "INPUT_VALIDATION_FAILED", message: "Experience content required" },
        { status: 400 }
      );
    }

    // Construct analysis context
    let analysisContext = format === 'audio' 
      ? await convertAudioToText(experience) 
      : experience;

    // Incorporate corrections if provided
    if (userCorrections) {
      analysisContext = `ORIGINAL CONTENT:\n${analysisContext}\n\n` +
        (previousSummary ? `PREVIOUS ANALYSIS:\n${previousSummary}\n\n` : '') +
        `USER CORRECTIONS:\n${userCorrections}\n\n` +
        `INSTRUCTIONS:\n1. Prioritize these corrections above all else\n` +
        `2. Explicitly note each change with "✓ Corrected"\n` +
        `3. Maintain original accurate content where not contradicted`;
    }

    // Safety checks
    const threatAssessment = assessContentThreatLevel(analysisContext);
    if (threatAssessment.level === 'critical') {
      await initiateEmergencyProtocol(analysisContext);
      return NextResponse.json(
        { 
          status: "EMERGENCY_PROTOCOL_ACTIVATED",
          caseId: generateCaseId(),
          immediateSupport: "1-800-XXX-XXXX" 
        },
        { status: 202 }
      );
    }

    // Content sanitization
    const { sanitizedText } = neutralizeSensitiveContent(analysisContext);

    // Generate AI analysis
    const analysis = await generateLegalAnalysis(sanitizedText, !!userCorrections);

    // Emergency keyword check
    if (analysis.includes('URGENT INTERVENTION REQUIRED')) {
      await triggerEmergencyResponse(analysisContext);
      return NextResponse.json(
        { status: "EMERGENCY_RESPONSE_INITIATED" },
        { status: 202 }
      );
    }

    // Success response
    return NextResponse.json({
      status: "ANALYSIS_COMPLETE",
      legalAnalysis: analysis,
      correctionsApplied: !!userCorrections,
      securityNotice: "Content was processed with trauma-informed filters",
      nextSteps: ["Review analysis", "Contact advocate", "Save documentation"]
    });

  } catch (error) {
    let errorMsg = 'Unknown error';
    let errorStack = '';
    if (error instanceof Error) {
      errorMsg = error.message;
      errorStack = error.stack || '';
    } else if (typeof error === 'object' && error !== null) {
      errorMsg = JSON.stringify(error);
    }
    try {
      const reqBody = await request.text();
      console.error("Processing error:", errorMsg, errorStack, "Request body:", reqBody);
    } catch (e) {
      console.error("Processing error:", errorMsg, errorStack);
    }
    return NextResponse.json(
      { error: "SYSTEM_FAILURE", message: errorMsg },
      { status: 500 }
    );
  }
}

// AI Analysis Generator
async function generateLegalAnalysis(content: string, hasCorrections: boolean) {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo", // switched from gpt-4 for debugging
      messages: [
        {
          role: "system",
          content: `Trauma-Informed Legal Analyst (v3.1)
          ${hasCorrections ? 'CORRECTION MODE ACTIVE - Prioritizing user amendments' : ''}
          
          Output Format:
          1. [Summary] Trauma-aware overview
          2. [Legal Elements] Relevant statutes
          3. [Evidence] Documentation opportunities
          4. [Timeline] Organized sequence
          ${hasCorrections ? '5. [Corrections] Detailed change log' : ''}`
        },
        { role: "user", content }
      ],
      temperature: 0.3,
      max_tokens: 750,
      response_format: { type: "text" }
    });
    console.log('OpenAI API response:', response);
    return response.choices[0]?.message?.content || "Analysis unavailable";
  } catch (err) {
    console.error('OpenAI API error:', err);
    const e = err as any;
    throw new Error(
      e?.message ||
      (e?.error?.message || 'Unknown OpenAI API error')
    );
  }
}

// Helper Functions
async function initiateEmergencyProtocol(content: string) {
  // Implementation would connect to emergency services
}

async function triggerEmergencyResponse(content: string) {
  // Implementation for immediate danger response
}

function generateCaseId() {
  return `CS-${Date.now().toString(36).toUpperCase()}`;
}

async function convertAudioToText(audioData: string) {
  // Implementation would use audio transcription service
  return "Transcribed audio content";
}

export const runtime = 'edge';