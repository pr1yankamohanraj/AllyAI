import React, { useState } from 'react';

const cards = [
  { text: 'Right to an advocate or attorney', correct: 'right' },
  { text: 'Right to privacy and support', correct: 'right' },
  { text: 'Right to make your own choices about participation', correct: 'right' },
  { text: 'Right to be informed about the process', correct: 'right' },
  { text: 'Right to protection from retaliation', correct: 'right' },
  { text: 'Right to be denied care if you refuse to testify', correct: 'not' },
  { text: 'Right to have your information shared without consent', correct: 'not' },
  { text: 'Right to be forced to participate in the process', correct: 'not' },
];

export default function LegalRightsCardSort({ onComplete }: { onComplete: () => void }) {
  const [sorts, setSorts] = useState<(null | 'right' | 'not')[]>(Array(cards.length).fill(null));
  const [submitted, setSubmitted] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleSort = (i: number, col: 'right' | 'not') => {
    const updated = [...sorts];
    updated[i] = col;
    setSorts(updated);
  };

  const handleSubmit = () => {
    setSubmitted(true);
    const isCorrect = cards.every((c, i) => sorts[i] === c.correct);
    if (isCorrect) {
      setFeedback('Great job! You correctly sorted all legal rights.');
      onComplete();
    } else {
      setFeedback('Some cards are in the wrong column. Review and try again.');
    }
  };

  const handleReset = () => {
    setSorts(Array(cards.length).fill(null));
    setSubmitted(false);
    setFeedback('');
  };

  return (
    <div className="space-y-4">
      <div className="font-semibold mb-2">Sort each card into "Legal Right" or "Not a Legal Right". Submit when finished. You can try again if needed.</div>
      <div className="flex flex-col gap-2">
        {cards.map((card, i) => (
          <div key={i} className="flex items-center gap-4">
            <div className="flex-1 bg-blue-50 border-l-4 border-blue-300 p-2 rounded">{card.text}</div>
            <div className="flex gap-2">
              <button
                className={`px-3 py-1 rounded border font-semibold ${sorts[i] === 'right' ? 'bg-[#b7a4f9] text-white border-[#8f81d6]' : 'bg-white text-[#5c4db0] border-[#b7a4f9]'}`}
                onClick={() => handleSort(i, 'right')}
                disabled={submitted && feedback.startsWith('Great job')}
              >
                Legal Right
              </button>
              <button
                className={`px-3 py-1 rounded border font-semibold ${sorts[i] === 'not' ? 'bg-[#b7a4f9] text-white border-[#8f81d6]' : 'bg-white text-[#5c4db0] border-[#b7a4f9]'}`}
                onClick={() => handleSort(i, 'not')}
                disabled={submitted && feedback.startsWith('Great job')}
              >
                Not a Legal Right
              </button>
            </div>
          </div>
        ))}
      </div>
      <button
        className="mt-2 bg-[#b7a4f9] text-white px-4 py-2 rounded"
        onClick={handleSubmit}
        disabled={submitted && feedback.startsWith('Great job')}
      >
        Submit
      </button>
      {submitted && (
        <div className={`mt-3 font-semibold ${feedback.startsWith('Great job') ? 'text-green-700' : 'text-red-700'}`}>{feedback}</div>
      )}
      {submitted && !feedback.startsWith('Great job') && (
        <button
          className="mt-2 bg-[#f9f7ff] border border-[#b7a4f9] text-[#5c4db0] px-4 py-2 rounded hover:bg-[#f0ebff] transition font-semibold"
          onClick={handleReset}
        >
          Try Again
        </button>
      )}
    </div>
  );
} 