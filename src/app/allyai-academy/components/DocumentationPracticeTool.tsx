import React, { useState } from 'react';

interface DocumentationPracticeToolProps {
  onComplete: () => void;
}

const fields = [
  { key: 'date', label: 'Date of Event' },
  { key: 'time', label: 'Time of Event' },
  { key: 'people', label: 'People Involved' },
  { key: 'what', label: 'What Happened' },
  { key: 'feelings', label: 'Your Feelings/Reaction' },
];

export default function DocumentationPracticeTool({ onComplete }: DocumentationPracticeToolProps) {
  const [inputs, setInputs] = useState({ date: '', time: '', people: '', what: '', feelings: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (key: string, value: string) => {
    setInputs(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    onComplete();
  };

  return (
    <div className="bg-[#f9f7ff] rounded-lg shadow p-6">
      <p className="mb-4">Practice documenting an event. Good documentation includes key details and your own feelings. This helps protect your rights and support your healing.</p>
      {!submitted ? (
        <form onSubmit={handleSubmit} aria-label="Documentation Practice Form">
          {fields.map(f => (
            <div key={f.key} className="mb-3">
              <label htmlFor={f.key} className="block font-semibold mb-1">{f.label}</label>
              <input
                id={f.key}
                type="text"
                className="w-full border rounded p-2"
                value={inputs[f.key as keyof typeof inputs]}
                onChange={e => handleChange(f.key, e.target.value)}
                required={f.key === 'date' || f.key === 'what'}
                aria-required={f.key === 'date' || f.key === 'what'}
                aria-label={f.label}
              />
            </div>
          ))}
          <button
            type="submit"
            className="mt-2 bg-[#b7a4f9] text-white px-6 py-2 rounded hover:bg-[#f0ebff] hover:text-[#5c4db0] transition font-semibold"
          >
            Submit
          </button>
        </form>
      ) : (
        <div className="mt-4">
          <div className="font-semibold mb-2">Your Documentation Summary:</div>
          <ul className="list-disc ml-6 mb-2">
            {fields.map(f => (
              <li key={f.key}><span className="font-bold">{f.label}:</span> {inputs[f.key as keyof typeof inputs] || <span className="text-gray-400">(not entered)</span>}</li>
            ))}
          </ul>
          <div className="bg-green-50 border-l-4 border-green-400 p-3 rounded mb-2 text-green-800">
            Good job! Remember: Effective documentation is factual, includes your feelings, and is kept safe. You can use this skill for medical, legal, or personal records.
          </div>
          <button
            className="mt-2 bg-[#f9f7ff] border border-[#b7a4f9] text-[#5c4db0] px-4 py-2 rounded hover:bg-[#f0ebff] transition font-semibold"
            onClick={() => { setSubmitted(false); setInputs({ date: '', time: '', people: '', what: '', feelings: '' }); }}
          >
            Practice Again
          </button>
        </div>
      )}
    </div>
  );
} 