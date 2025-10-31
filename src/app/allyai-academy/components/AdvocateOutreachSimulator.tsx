import React, { useState } from 'react';

interface AdvocateOutreachSimulatorProps {
  onComplete?: () => void;
}

const methods = [
  { key: 'call', label: 'Call' },
  { key: 'text', label: 'Text' },
  { key: 'email', label: 'Email' },
];

export default function AdvocateOutreachSimulator({ onComplete }: AdvocateOutreachSimulatorProps) {
  const [method, setMethod] = useState('call');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (onComplete) onComplete();
  };

  return (
    <div className="bg-[#f9f7ff] rounded-lg shadow p-6">
      <p className="mb-4">Practice reaching out to an advocate. Choose a method and write a short message. Advocates are here to support you—it's okay to ask for help!</p>
      {!submitted ? (
        <form onSubmit={handleSubmit} aria-label="Advocate Outreach Simulator Form">
          <div className="mb-3">
            <label className="block font-semibold mb-1">Choose a method:</label>
            <div className="flex gap-3">
              {methods.map(m => (
                <label key={m.key} className="flex items-center gap-1">
                  <input
                    type="radio"
                    name="method"
                    value={m.key}
                    checked={method === m.key}
                    onChange={() => setMethod(m.key)}
                    aria-label={m.label}
                  />
                  {m.label}
                </label>
              ))}
            </div>
          </div>
          <div className="mb-3">
            <label htmlFor="message" className="block font-semibold mb-1">Your Message</label>
            <textarea
              id="message"
              className="w-full border rounded p-2"
              value={message}
              onChange={e => setMessage(e.target.value)}
              placeholder="Type your message here..."
              rows={3}
              required
              aria-required="true"
            />
          </div>
          <button
            type="submit"
            className="mt-2 bg-[#b7a4f9] text-white px-6 py-2 rounded hover:bg-[#f0ebff] hover:text-[#5c4db0] transition font-semibold"
            disabled={!message.trim()}
          >
            Send
          </button>
        </form>
      ) : (
        <div className="mt-4">
          <div className="font-semibold mb-2">Message Sent!</div>
          <div className="mb-2">You reached out to an advocate by <span className="font-bold">{methods.find(m => m.key === method)?.label}</span>:</div>
          <div className="bg-blue-50 border-l-4 border-blue-400 p-3 rounded mb-2 text-blue-800">
            "{message}"
          </div>
          <div className="bg-green-50 border-l-4 border-green-400 p-3 rounded mb-2 text-green-800">
            Great job! Advocates are here to help, and reaching out is a sign of strength. You can use this skill in real life to get support when you need it.
          </div>
          <button
            className="mt-2 bg-[#f9f7ff] border border-[#b7a4f9] text-[#5c4db0] px-4 py-2 rounded hover:bg-[#f0ebff] transition font-semibold"
            onClick={() => { setSubmitted(false); setMessage(''); setMethod('call'); }}
          >
            Practice Again
          </button>
        </div>
      )}
    </div>
  );
} 