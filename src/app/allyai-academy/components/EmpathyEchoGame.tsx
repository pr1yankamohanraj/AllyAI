"use client";

import React, { useState } from 'react';

const prompts = [
  {
    story: '"I feel like nobody understands what I’m going through."',
    empathetic: 'It makes sense you feel that way. You’re not alone, and your feelings are valid.'
  },
  {
    story: '"I’m scared to talk about what happened."',
    empathetic: 'It’s okay to feel scared. You can share as much or as little as you want, and I’ll support you.'
  },
  {
    story: '"Sometimes I wonder if it was my fault."',
    empathetic: 'It’s not your fault. What happened to you matters, and your feelings are valid.'
  },
  {
    story: '"I get angry about it, then feel guilty for being angry."',
    empathetic: 'Anger is a normal response. It’s okay to feel angry, and you don’t need to feel guilty for your feelings.'
  },
];

const validationKeywords = [
  'valid', 'makes sense', 'okay to feel', 'not your fault', 'you’re not alone', 'thank you for sharing', 'i believe you', 'what happened to you matters', 'normal response', 'i support you', 'i hear you', 'your feelings', 'deserve', 'allowed to feel'
];

function rateValidation(text: string) {
  const lower = text.toLowerCase();
  return validationKeywords.some((kw) => lower.includes(kw));
}

export default function EmpathyEchoGame({ onComplete }: { onComplete?: () => void }) {
  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isValidating, setIsValidating] = useState<boolean|null>(null);

  const prompt = prompts[idx];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = rateValidation(input);
    setIsValidating(result);
    setSubmitted(true);
    if (result && onComplete) {
      onComplete();
    }
  };

  const handleNext = () => {
    setIdx((i) => (i + 1) % prompts.length);
    setInput('');
    setSubmitted(false);
    setIsValidating(null);
  };

  return (
    <div className="space-y-4">
      <div className="bg-blue-50 border-l-4 border-blue-300 p-3 rounded">
        <div className="font-semibold text-blue-700">Story:</div>
        <div className="text-gray-800">{prompt.story}</div>
      </div>
      <form onSubmit={handleSubmit} className="space-y-2">
        <label htmlFor="echo" className="block font-semibold">Rephrase with validation:</label>
        <textarea
          id="echo"
          className="w-full border rounded p-2"
          rows={2}
          value={input}
          onChange={e => setInput(e.target.value)}
          disabled={submitted}
        />
        {!submitted && (
          <button type="submit" className="bg-[#b7a4f9] text-white px-4 py-2 rounded hover:bg-[#f0ebff] hover:text-[#5c4db0] transition">Submit</button>
        )}
      </form>
      {submitted && (
        <div className={`p-3 rounded ${isValidating ? 'bg-green-50 border-l-4 border-green-300 text-green-700' : 'bg-red-50 border-l-4 border-red-300 text-red-700'}`}>
          {isValidating
            ? 'Great job! Your response validates and supports the survivor.'
            : 'Try again. Validation means affirming feelings and letting the survivor know their emotions are real and allowed.'}
          <div className="mt-2 text-sm text-gray-700">Example: <span className="italic">{prompt.empathetic}</span></div>
          <button onClick={handleNext} className="mt-4 bg-[#f9f7ff] border border-[#b7a4f9] text-[#5c4db0] px-4 py-2 rounded hover:bg-[#f0ebff] transition">Next</button>
        </div>
      )}
    </div>
  );
} 