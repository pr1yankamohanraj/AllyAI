"use client";
import React, { useState } from "react";

interface DigitalRedFlagSpotterProps {
  onComplete?: () => void;
}

const scenarios = [
  {
    text: [
      "Hey! I found some old photos of you online.",
      "Click this link to see them: http://bit.ly/see-your-photos",
      "Let me know what you think!"
    ],
    redFlags: [1],
    explanation: "Shortened links from unknown senders are a common phishing tactic."
  },
  {
    text: [
      "Hi, this is your bank.",
      "We noticed unusual activity on your account.",
      "Please reply with your full name, date of birth, and password to verify your identity."
    ],
    redFlags: [2],
    explanation: "Legitimate banks will never ask for your password or sensitive info by message."
  },
  {
    text: [
      "Hey, can you send me your address?",
      "I want to mail you something.",
      "It’s a surprise!"
    ],
    redFlags: [0],
    explanation: "Requests for personal info, even from people you know, can be risky."
  },
  {
    text: [
      "Congrats! You won a $500 gift card.",
      "Click here to claim your prize: http://free-gift-prize.com",
      "Act fast—this offer expires soon!"
    ],
    redFlags: [0, 1],
    explanation: "Unsolicited prize offers and suspicious links are classic scams."
  },
  {
    text: [
      "Hey, I saw you at the park today.",
      "You were wearing a blue jacket, right?",
      "You looked great!"
    ],
    redFlags: [0, 1],
    explanation: "Unsolicited comments about your location or appearance can be a sign of stalking."
  }
];

export default function DigitalRedFlagSpotter({ onComplete }: DigitalRedFlagSpotterProps) {
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<number[]>([]);
  const [showFeedback, setShowFeedback] = useState(false);
  const [correct, setCorrect] = useState(false);
  const [finished, setFinished] = useState(false);

  const scenario = scenarios[step];

  const handleSelect = (idx: number) => {
    setSelected(prev =>
      prev.includes(idx) ? prev.filter(i => i !== idx) : [...prev, idx]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isCorrect =
      selected.length === scenario.redFlags.length &&
      selected.every(idx => scenario.redFlags.includes(idx));
    setCorrect(isCorrect);
    setShowFeedback(true);
  };

  const handleNext = () => {
    setSelected([]);
    setShowFeedback(false);
    setCorrect(false);
    if (step < scenarios.length - 1) {
      setStep(step + 1);
    } else {
      setFinished(true);
      if (onComplete) onComplete();
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1);
      setSelected([]);
      setShowFeedback(false);
      setCorrect(false);
    }
  };

  if (finished) {
    return (
      <div className="bg-green-50 border-l-4 border-green-400 p-4 rounded text-green-800 text-center">
        <div className="text-lg font-bold mb-2">Activity Complete!</div>
        <div className="mb-2">You’ve finished spotting digital red flags. Stay alert and protect your privacy online!</div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-[#f9f7ff] rounded-lg shadow p-6 max-w-xl mx-auto">
      <div className="font-bold mb-2">Scenario {step + 1} of {scenarios.length}</div>
      <div className="mb-4 text-lg font-semibold">Read the message below. Which part(s) are red flags?</div>
      <div className="mb-4">
        {scenario.text.map((part, idx) => (
          <label key={idx} className={`block px-3 py-2 rounded border mb-2 cursor-pointer ${selected.includes(idx) ? 'bg-[#b7a4f9] text-white' : 'bg-white text-[#5c4db0] border-[#b7a4f9]'}` }>
            <input
              type="checkbox"
              checked={selected.includes(idx)}
              onChange={() => handleSelect(idx)}
              className="accent-[#5c4db0] mr-2"
            />
            {part}
          </label>
        ))}
      </div>
      <div className="flex gap-3">
        <button
          type="button"
          className="bg-[#f0ebff] text-[#5c4db0] px-4 py-2 rounded border border-[#b7a4f9] font-semibold hover:bg-[#e0d7fa] transition"
          onClick={handleBack}
          disabled={step === 0 || showFeedback}
        >
          Back
        </button>
        {!showFeedback && (
          <button
            type="submit"
            className="bg-[#b7a4f9] text-white px-6 py-2 rounded hover:bg-[#f0ebff] hover:text-[#5c4db0] transition font-semibold"
            disabled={selected.length === 0}
          >
            Submit
          </button>
        )}
        {showFeedback && (
          <button
            type="button"
            className="bg-[#b7a4f9] text-white px-6 py-2 rounded hover:bg-[#f0ebff] hover:text-[#5c4db0] transition font-semibold"
            onClick={handleNext}
          >
            {step < scenarios.length - 1 ? 'Next Scenario' : 'Finish'}
          </button>
        )}
      </div>
      {showFeedback && (
        <div className="mt-4">
          <div className={`font-semibold mb-2 ${correct ? 'text-green-700' : 'text-red-700'}`}>{correct ? 'Correct!' : 'Not quite.'}</div>
          <div className="mb-2 text-blue-900">{scenario.explanation}</div>
        </div>
      )}
    </form>
  );
} 