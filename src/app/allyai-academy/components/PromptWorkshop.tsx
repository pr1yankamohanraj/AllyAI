"use client";

import React, { useState } from 'react';

const traumaInformedKeywords = [
  'thank you for sharing',
  'i believe you',
  'you are not alone',
  'your feelings are valid',
  'here for you',
  'support',
  'safe',
  'take your time',
  'not your fault'
];

function isTraumaInformed(text: string) {
  const lower = text.toLowerCase();
  return traumaInformedKeywords.some((kw) => lower.includes(kw));
}

function exampleAllyAIResponse(prompt: string) {
  if (isTraumaInformed(prompt)) {
    return 'AllyAI: Thank you for your thoughtful, supportive prompt. This response centers the user’s feelings and safety.';
  }
  return 'AllyAI: Consider using more validating, supportive language. Trauma-informed prompts avoid blame and offer safety.';
}

const samplePrompts = [
  'Why didn’t you tell someone sooner?',
  'You should just try to move on.',
  'Are you sure that’s what happened?',
  'It could have been worse.',
  'You need to be strong and get over it.'
];

export default function PromptWorkshop({ onComplete }: { onComplete?: () => void }) {
  const [input, setInput] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isGood, setIsGood] = useState<boolean|null>(null);
  const [mode, setMode] = useState<'write' | 'edit' | null>(null);
  const [editPromptIdx, setEditPromptIdx] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const good = isTraumaInformed(input);
    setIsGood(good);
    setSubmitted(true);
    if (good && onComplete) {
      onComplete();
    }
  };

  const handleReset = () => {
    setInput('');
    setSubmitted(false);
    setIsGood(null);
    setMode(null);
  };

  return (
    <div className="space-y-4">
      <div className="font-semibold text-[#5c4db0]">Prompt Workshop</div>
      <p>Write a trauma-informed prompt in the perspective of a supporter speaking to a survivor. Offer them words of solace. Submit to see how AllyAI would respond.</p>
      <div className="mb-2 text-sm text-gray-700">
        <span className="font-semibold">Examples:</span>
        <ul className="list-disc ml-6 mt-1">
          <li>"Thank you for trusting me with your story. You’re not alone."</li>
          <li>"Your feelings are valid. I’m here for you, no matter what."</li>
          <li>"It’s okay to take your time. Share only what you feel comfortable sharing."</li>
          <li>"What happened to you is not your fault."</li>
        </ul>
      </div>
      {mode === null && (
        <div className="flex gap-4">
          <button
            className="bg-[#b7a4f9] text-white px-4 py-2 rounded hover:bg-[#f0ebff] hover:text-[#5c4db0] font-semibold"
            onClick={() => { setMode('write'); setInput(''); }}
          >
            Write Your Own Prompt
          </button>
          <button
            className="bg-[#f0ebff] text-[#5c4db0] px-4 py-2 rounded border border-[#b7a4f9] font-semibold hover:bg-[#b7a4f9] hover:text-white"
            onClick={() => { setMode('edit'); setEditPromptIdx(0); setInput(samplePrompts[0]); }}
          >
            Edit a Provided Prompt
          </button>
        </div>
      )}
      {mode === 'edit' && !submitted && (
        <div className="mb-2">
          <div className="font-semibold text-gray-700 mb-1">Edit this prompt:</div>
          <div className="italic text-gray-800 mb-2">{samplePrompts[editPromptIdx]}</div>
          <div className="flex gap-2 mb-2">
            {samplePrompts.map((p, i) => (
              <button
                key={i}
                className={`px-3 py-1 rounded border ${editPromptIdx === i ? 'bg-[#b7a4f9] text-white' : 'bg-white text-[#5c4db0] border-[#b7a4f9]'}`}
                onClick={() => { setEditPromptIdx(i); setInput(samplePrompts[i]); }}
                type="button"
              >
                Prompt {i + 1}
              </button>
            ))}
          </div>
        </div>
      )}
      {mode && (
        <form onSubmit={handleSubmit} className="space-y-2">
          <textarea
            className="w-full border rounded p-2"
            rows={2}
            value={input}
            onChange={e => setInput(e.target.value)}
            disabled={submitted}
            placeholder={mode === 'write' ? 'Type your prompt here...' : ''}
          />
          {!submitted && (
            <button type="submit" className="bg-[#b7a4f9] text-white px-4 py-2 rounded hover:bg-[#f0ebff] hover:text-[#5c4db0] transition">Submit Prompt</button>
          )}
        </form>
      )}
      {submitted && (
        <div className={`p-3 rounded ${isGood ? 'bg-green-50 border-l-4 border-green-300 text-green-700' : 'bg-yellow-50 border-l-4 border-yellow-300 text-yellow-700'}`}>
          {isGood
            ? 'Great job! Your prompt is trauma-informed.'
            : 'This prompt could be more trauma-informed. Try using validating, supportive language.'}
          <div className="mt-2 text-sm text-gray-700">AllyAI Feedback:</div>
          <div className="italic text-gray-800">{exampleAllyAIResponse(input)}</div>
          <button onClick={handleReset} className="mt-4 bg-[#f9f7ff] border border-[#b7a4f9] text-[#5c4db0] px-4 py-2 rounded hover:bg-[#f0ebff] transition">Try Another</button>
        </div>
      )}
    </div>
  );
} 