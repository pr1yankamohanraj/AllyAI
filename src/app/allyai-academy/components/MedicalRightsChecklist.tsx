import React, { useState } from 'react';

const rights = [
  { label: 'Refuse any part of a medical exam', correct: true },
  { label: 'Have an advocate or support person', correct: true },
  { label: 'Receive care without reporting to police', correct: true },
  { label: 'Be forced to pay for a forensic exam', correct: false },
  { label: 'Right to privacy and confidentiality', correct: true },
  { label: 'Be denied care if you refuse the exam', correct: false },
  { label: 'Request information in your preferred language', correct: true },
  { label: 'Have your medical records shared without consent', correct: false },
];

export default function MedicalRightsChecklist({ onComplete }: { onComplete: () => void }) {
  const [checked, setChecked] = useState<boolean[]>(Array(rights.length).fill(false));
  const [submitted, setSubmitted] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleCheck = (i: number) => {
    const updated = [...checked];
    updated[i] = !updated[i];
    setChecked(updated);
  };

  const handleSubmit = () => {
    setSubmitted(true);
    const correct = rights.map(r => r.correct);
    const isCorrect = checked.every((v, i) => v === correct[i]);
    if (isCorrect) {
      setFeedback('Great job! You correctly identified your medical rights.');
      onComplete();
    } else {
      setFeedback('Some selections are incorrect. Review the list and try again.');
    }
  };

  return (
    <div className="space-y-4">
      <div className="font-semibold">Check all the rights you have as a patient after trauma:</div>
      <ul className="space-y-2">
        {rights.map((r, i) => (
          <li key={i}>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={checked[i]}
                onChange={() => handleCheck(i)}
                disabled={submitted && feedback.startsWith('Great job')}
              />
              {r.label}
            </label>
          </li>
        ))}
      </ul>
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
          onClick={() => { setSubmitted(false); setFeedback(''); }}
        >
          Try Again
        </button>
      )}
    </div>
  );
} 