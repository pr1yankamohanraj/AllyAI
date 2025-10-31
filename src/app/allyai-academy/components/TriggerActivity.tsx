"use client";

import React, { useState } from 'react';

// Scenario: Your friend is having a panic attack at a gathering. Choose the best crisis support actions.
const options = [
  { label: '“Let’s step outside together if you want.”', correct: true },
  { label: '“Take my hand if that feels okay. I’m here with you.”', correct: true },
  { label: '“You’re embarrassing yourself, calm down.”', correct: false },
  { label: '“Let’s try breathing together. In… out…”', correct: true },
  { label: '“Would you like to sit somewhere quieter?”', correct: true },
  { label: '“Just ignore it, you’ll be fine.”', correct: false },
  { label: '“You’re safe. I’m here for you.”', correct: true },
  { label: '“Why are you acting like this?”', correct: false },
  { label: '“You need to get over it.”', correct: false },
  { label: '“I’m calling everyone over to help.”', correct: false },
];

const responses = [
  {
    label: '“Would you like to hold something soft or focus on your senses?”',
    feedback: 'This is a grounding technique that can help someone in crisis feel more present and safe.',
    correct: true,
  },
  {
    label: '“Let’s count five things you can see.”',
    feedback: 'This is a classic grounding exercise and very supportive in a panic situation.',
    correct: true,
  },
  {
    label: '“Do you want to talk, or just sit quietly?”',
    feedback: 'Offering choice and presence is supportive and non-pressuring.',
    correct: true,
  },
  {
    label: '“Why can’t you just calm down?”',
    feedback: 'This is invalidating and can escalate the crisis. Avoid judgmental or pressuring statements.',
    correct: false,
  },
];

export default function TriggerActivity({ onComplete, children }: { onComplete?: () => void; children?: React.ReactNode }) {
  const [selected, setSelected] = useState<boolean[]>(Array(options.length).fill(false));
  const [submitted, setSubmitted] = useState(false);
  const [correct, setCorrect] = useState(false);
  const [showResponse, setShowResponse] = useState(false);
  const [chosenResponse, setChosenResponse] = useState<number | null>(null);
  const [activityComplete, setActivityComplete] = useState(false);

  const handleChange = (idx: number) => {
    const updated = [...selected];
    updated[idx] = !updated[idx];
    setSelected(updated);
  };

  const handleSubmit = () => {
    setSubmitted(true);
    const isCorrect = options.every((opt, i) => opt.correct === selected[i]);
    setCorrect(isCorrect);
    if (isCorrect) setShowResponse(true);
  };

  const handleResponse = (idx: number) => {
    setChosenResponse(idx);
    // Only call onComplete if both parts are correct and not already completed
    if (responses[idx].correct && correct && !activityComplete) {
      setActivityComplete(true);
      if (onComplete) onComplete();
    }
  };

  // Reset activityComplete if user retakes
  const handleRetake = () => {
    setSelected(Array(options.length).fill(false));
    setSubmitted(false);
    setCorrect(false);
    setShowResponse(false);
    setChosenResponse(null);
    setActivityComplete(false);
  };

  return (
    <div className="my-4">
      {children}
      <div className="mb-4">
        <strong>Scenario:</strong> You’re at a small gathering when your friend suddenly starts shaking, breathing rapidly, and looks panicked. They say, “I can’t breathe. I need to get out of here.” What should you do to support them in this crisis moment?
      </div>
      <form onSubmit={e => { e.preventDefault(); handleSubmit(); }}>
        <div className="space-y-2">
          <div className="mb-2 font-semibold">What are the best ways to support your friend in this crisis? (Select all that apply)</div>
          {options.map((opt, i) => (
            <label key={i} className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={selected[i]}
                onChange={() => handleChange(i)}
                disabled={submitted && correct}
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
        {!submitted && (
          <button type="submit" className="mt-4 bg-[#b7a4f9] text-white px-4 py-2 rounded hover:bg-[#f0ebff] hover:text-[#5c4db0] font-semibold">Check Answers</button>
        )}
        {submitted && correct && (
          <div className="mt-3 text-green-700 font-semibold">Correct! You identified all the supportive responses.</div>
        )}
        {submitted && !correct && (
          <div className="mt-3 text-red-700 font-semibold">Not quite. Review the scenario and try again.</div>
        )}
        {submitted && !showResponse && (
          <button
            className="mt-6 bg-[#f9f7ff] border border-[#b7a4f9] text-[#5c4db0] px-4 py-2 rounded hover:bg-[#f0ebff] font-semibold"
            onClick={handleRetake}
          >
            Retake Activity
          </button>
        )}
      </form>
      {showResponse && (
        <div className="mt-8">
          <h4 className="font-semibold mb-2">What is the most trauma-aware way to respond?</h4>
          <div className="space-y-2">
            {responses.map((resp, i) => (
              <button
                key={i}
                className={`block w-full text-left px-4 py-2 rounded border ${chosenResponse === i ? (resp.correct ? 'bg-green-100 border-green-400' : 'bg-red-100 border-red-400') : 'bg-white border-[#b7a4f9]'} font-medium`}
                onClick={() => handleResponse(i)}
                disabled={chosenResponse !== null}
              >
                {resp.label}
              </button>
            ))}
          </div>
          {chosenResponse !== null && (
            <div className={`mt-3 ${responses[chosenResponse].correct ? 'text-green-700' : 'text-red-700'} font-semibold`}>
              {responses[chosenResponse].feedback}
            </div>
          )}
          {chosenResponse !== null && (
            <button
              className="mt-6 bg-[#f9f7ff] border border-[#b7a4f9] text-[#5c4db0] px-4 py-2 rounded hover:bg-[#f0ebff] font-semibold"
              onClick={handleRetake}
            >
              Retake Activity
            </button>
          )}
        </div>
      )}
    </div>
  );
} 