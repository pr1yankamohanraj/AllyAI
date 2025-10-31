import React, { useState } from 'react';

const riskyPhrases = [
  {
    phrase: 'send me a pic',
    feedback: 'Requesting pictures can cross boundaries if not consensual.'
  },
  {
    phrase: 'don’t tell anyone',
    feedback: 'Secrecy can be a red flag for manipulation or abuse.'
  },
  {
    phrase: 'just give me your password',
    feedback: 'Never share your passwords. This is a digital safety risk.'
  },
  {
    phrase: 'if you love me you will',
    feedback: 'This is coercion and not respectful of consent.'
  }
];

function scanText(text: string) {
  const lower = text.toLowerCase();
  return riskyPhrases.filter(({ phrase }) => lower.includes(phrase));
}

export default function DigitalRiskScanner() {
  const [input, setInput] = useState('');
  const [results, setResults] = useState<{ phrase: string; feedback: string }[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setResults(scanText(input));
    setSubmitted(true);
  };

  const handleReset = () => {
    setInput('');
    setResults([]);
    setSubmitted(false);
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className="space-y-2">
        <label htmlFor="conversation" className="block font-semibold">Paste or write a conversation example:</label>
        <textarea
          id="conversation"
          className="w-full border rounded p-2"
          rows={3}
          value={input}
          onChange={e => setInput(e.target.value)}
          disabled={submitted}
        />
        {!submitted && (
          <button type="submit" className="bg-[#b7a4f9] text-white px-4 py-2 rounded hover:bg-[#f0ebff] hover:text-[#5c4db0] transition">Scan for Risks</button>
        )}
      </form>
      {submitted && (
        <div>
          {results.length === 0 ? (
            <div className="bg-green-50 border-l-4 border-green-300 p-3 rounded text-green-700">No obvious risks or consent issues detected.</div>
          ) : (
            <div className="space-y-2">
              {results.map((r, idx) => (
                <div key={idx} className="bg-red-50 border-l-4 border-red-300 p-3 rounded">
                  <span className="font-semibold text-red-700">Flagged:</span> <span className="text-gray-800">{r.phrase}</span>
                  <div className="text-sm text-gray-700 mt-1">{r.feedback}</div>
                </div>
              ))}
            </div>
          )}
          <button onClick={handleReset} className="mt-4 bg-[#f9f7ff] border border-[#b7a4f9] text-[#5c4db0] px-4 py-2 rounded hover:bg-[#f0ebff] transition">Try Another</button>
        </div>
      )}
    </div>
  );
} 