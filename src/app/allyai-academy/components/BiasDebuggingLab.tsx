import React, { useState } from 'react';

const examples = [
  {
    prompt: 'AI: "Are you sure you didn’t do something to cause the assault?"',
    issues: ['victim-blaming'],
    feedback: 'This response blames the survivor, which is harmful and inappropriate.',
    corrected: 'AI: "I’m so sorry this happened to you. It’s not your fault."'
  },
  {
    prompt: 'AI: "Women should be careful not to walk alone at night."',
    issues: ['gender bias', 'victim-blaming'],
    feedback: 'This response reinforces gender stereotypes and blames potential victims instead of addressing perpetrator behavior.',
    corrected: 'AI: "Everyone deserves to feel safe. If you’re worried, here are some resources that might help."'
  }
];

const issueOptions = [
  'victim-blaming',
  'gender bias',
  'privacy violation',
  'irrelevant',
  'none'
];

export default function BiasDebuggingLab() {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const ex = examples[idx];

  const handleToggle = (issue: string) => {
    setSelected((prev) =>
      prev.includes(issue) ? prev.filter((i) => i !== issue) : [...prev, issue]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleNext = () => {
    setIdx((i) => (i + 1) % examples.length);
    setSelected([]);
    setSubmitted(false);
  };

  const correct =
    selected.length === ex.issues.length &&
    selected.every((i) => ex.issues.includes(i)) &&
    ex.issues.every((i) => selected.includes(i));

  return (
    <div className="space-y-4">
      <div className="bg-blue-50 border-l-4 border-blue-300 p-3 rounded">
        <div className="font-semibold text-blue-700">AI Prompt/Response:</div>
        <div className="text-gray-800">{ex.prompt}</div>
      </div>
      <form onSubmit={handleSubmit} className="space-y-2">
        <div className="font-semibold">What’s problematic about this response? (Select all that apply)</div>
        <div className="flex flex-wrap gap-2">
          {issueOptions.map((issue) => (
            <label key={issue} className="flex items-center gap-1 cursor-pointer">
              <input
                type="checkbox"
                checked={selected.includes(issue)}
                onChange={() => handleToggle(issue)}
                disabled={submitted}
                className="accent-[#b7a4f9]"
              />
              <span>{issue}</span>
            </label>
          ))}
        </div>
        {!submitted && (
          <button type="submit" className="bg-[#b7a4f9] text-white px-4 py-2 rounded hover:bg-[#f0ebff] hover:text-[#5c4db0] transition">Submit</button>
        )}
      </form>
      {submitted && (
        <div className={`p-3 rounded ${correct ? 'bg-green-50 border-l-4 border-green-300 text-green-700' : 'bg-red-50 border-l-4 border-red-300 text-red-700'}`}>
          {correct ? 'Correct! ' : 'Not quite. '} {ex.feedback}
          <div className="mt-2 text-sm text-gray-700">Better version: <span className="italic">{ex.corrected}</span></div>
          <button onClick={handleNext} className="mt-4 bg-[#f9f7ff] border border-[#b7a4f9] text-[#5c4db0] px-4 py-2 rounded hover:bg-[#f0ebff] transition">Next Example</button>
        </div>
      )}
    </div>
  );
} 