"use client";

import React, { useState } from 'react';

const stories = [
  'My friend told me about something really hard they went through, and I want to respond in a supportive way.',
  'Someone shared their experience with me, and I’m not sure what to say.'
];

const supportiveKeywords = [
  'i hear you', 'thank you for sharing', 'i believe you', 'not your fault', 'valid', 'safe', 'here for you', 'support', 'you matter', 'you’re not alone', 'i’m with you', 'take your time', 'okay to feel', 'makes sense', 'glad you told me', 'thank you for trusting me', 'i care', 'i’m sorry', 'deserve', 'allowed to feel', 'your feelings', 'listen', 'share as much or as little as you want'
];

function getFeedback(text: string) {
  const lower = text.toLowerCase();
  if (supportiveKeywords.some(kw => lower.includes(kw))) {
    return { type: 'positive', msg: 'Great job! Your response is supportive and validating.' };
  }
  if (lower.includes('why') || lower.includes('should') || lower.includes('just') || lower.includes('get over it')) {
    return { type: 'negative', msg: 'Try to avoid advice, judgment, or questioning. Focus on listening and validating.' };
  }
  if (lower.trim().length < 10) {
    return { type: 'neutral', msg: 'Try to write a bit more. Supportive responses are often specific and validating.' };
  }
  return { type: 'neutral', msg: 'Consider including more validation or support in your response.' };
}

export default function MirrorModePractice({ onComplete }: { onComplete?: () => void }) {
  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState('');
  const [review, setReview] = useState(false);
  const [reflection, setReflection] = useState('');
  const [showReflection, setShowReflection] = useState(false);
  const [feedback, setFeedback] = useState<{ type: string; msg: string } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setReview(true);
    const fb = getFeedback(input);
    setFeedback(fb);
    if (fb.type === 'positive' && onComplete) {
      onComplete();
    }
  };

  const handleReflect = (e: React.FormEvent) => {
    e.preventDefault();
    setShowReflection(true);
  };

  const handleRetry = () => {
    setInput('');
    setReview(false);
    setReflection('');
    setShowReflection(false);
  };

  const handleNext = () => {
    setIdx((i) => (i + 1) % stories.length);
    handleRetry();
  };

  return (
    <div className="space-y-4">
      <div className="bg-blue-50 border-l-4 border-blue-300 p-3 rounded">
        <div className="font-semibold text-blue-700">Story:</div>
        <div className="text-gray-800">{stories[idx]}</div>
      </div>
      {!review ? (
        <form onSubmit={handleSubmit} className="space-y-2">
          <label htmlFor="mirror-response" className="block font-semibold">Type your response:</label>
          <textarea
            id="mirror-response"
            className="w-full border rounded p-2"
            rows={2}
            value={input}
            onChange={e => setInput(e.target.value)}
          />
          <button type="submit" className="bg-[#b7a4f9] text-white px-4 py-2 rounded hover:bg-[#f0ebff] hover:text-[#5c4db0] transition">Review My Response</button>
        </form>
      ) : (
        <div className="bg-green-50 border-l-4 border-green-300 p-3 rounded">
          <div className="font-semibold text-green-700 mb-1">Your Response:</div>
          <div className="text-gray-800 mb-2">{input}</div>
          {feedback && (
            <div className={`mb-3 ${feedback.type === 'positive' ? 'text-green-700' : feedback.type === 'negative' ? 'text-red-700' : 'text-yellow-700'} font-semibold`}>{feedback.msg}</div>
          )}
          {!showReflection ? (
            <form onSubmit={handleReflect} className="space-y-2">
              <label htmlFor="reflection" className="block font-semibold">How did your response sound? What would you change?</label>
              <textarea
                id="reflection"
                className="w-full border rounded p-2"
                rows={2}
                value={reflection}
                onChange={e => setReflection(e.target.value)}
              />
              <button type="submit" className="bg-[#b7a4f9] text-white px-4 py-2 rounded hover:bg-[#f0ebff] hover:text-[#5c4db0] transition">Save Reflection</button>
            </form>
          ) : (
            <div className="space-y-2">
              <div className="text-green-700">Reflection saved! You can try again or move to the next story.</div>
              <div className="flex gap-2 mt-2">
                <button onClick={handleRetry} className="bg-[#f9f7ff] border border-[#b7a4f9] text-[#5c4db0] px-4 py-2 rounded hover:bg-[#f0ebff] transition">Try Again</button>
                <button onClick={handleNext} className="bg-[#b7a4f9] text-white px-4 py-2 rounded hover:bg-[#f0ebff] hover:text-[#5c4db0] transition">Next Story</button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
} 