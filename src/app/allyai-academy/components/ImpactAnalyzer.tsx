import React, { useState } from 'react';

const harmKeywords = [
  'your fault',
  'should have',
  'just get over it',
  'are you sure',
  'why didn’t you',
  'not a big deal',
  'move on',
  'overreacting'
];

const safetyKeywords = [
  'not your fault',
  'thank you for sharing',
  'i believe you',
  'you are not alone',
  'here for you',
  'support',
  'safe',
  'take your time',
  'valid',
  'feelings matter'
];

function analyzeImpact(text: string) {
  const lower = text.toLowerCase();
  const harm = harmKeywords.filter((kw) => lower.includes(kw));
  const safety = safetyKeywords.filter((kw) => lower.includes(kw));
  return { harm, safety };
}

export default function ImpactAnalyzer() {
  const [input, setInput] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [analysis, setAnalysis] = useState<{ harm: string[]; safety: string[] }>({ harm: [], safety: [] });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAnalysis(analyzeImpact(input));
    setSubmitted(true);
  };

  const handleReset = () => {
    setInput('');
    setSubmitted(false);
    setAnalysis({ harm: [], safety: [] });
  };

  return (
    <div className="space-y-4">
      <div className="font-semibold text-[#5c4db0]">Impact Analyzer</div>
      <p>Type an imagined AI response to a user query. The analyzer will break down potential harm or safety and offer suggestions.</p>
      <form onSubmit={handleSubmit} className="space-y-2">
        <textarea
          className="w-full border rounded p-2"
          rows={2}
          value={input}
          onChange={e => setInput(e.target.value)}
          disabled={submitted}
          placeholder="Type an AI response here..."
        />
        {!submitted && (
          <button type="submit" className="bg-[#b7a4f9] text-white px-4 py-2 rounded hover:bg-[#f0ebff] hover:text-[#5c4db0] transition">Analyze Impact</button>
        )}
      </form>
      {submitted && (
        <div className="p-3 rounded bg-gray-50 border border-gray-200">
          <div className="mb-2 font-semibold">Analysis:</div>
          {analysis.harm.length > 0 ? (
            <div className="mb-2 text-red-700">
              <span className="font-bold">Potential Harm:</span> {analysis.harm.join(', ')}
              <div className="text-sm">Consider removing or rephrasing these to avoid blame, doubt, or minimization.</div>
            </div>
          ) : (
            <div className="mb-2 text-green-700">
              <span className="font-bold">No harmful phrases detected.</span>
            </div>
          )}
          {analysis.safety.length > 0 ? (
            <div className="mb-2 text-green-700">
              <span className="font-bold">Safety/Support Phrases:</span> {analysis.safety.join(', ')}
              <div className="text-sm">These phrases help users feel validated and safe.</div>
            </div>
          ) : (
            <div className="mb-2 text-yellow-700">
              <span className="font-bold">No explicit safety/support phrases detected.</span>
              <div className="text-sm">Try adding validating, supportive language.</div>
            </div>
          )}
          <button onClick={handleReset} className="mt-4 bg-[#f9f7ff] border border-[#b7a4f9] text-[#5c4db0] px-4 py-2 rounded hover:bg-[#f0ebff] transition">Try Another</button>
        </div>
      )}
    </div>
  );
} 