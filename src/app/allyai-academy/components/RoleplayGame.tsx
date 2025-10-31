"use client";

import React, { useState } from 'react';

const scenarios = [
  {
    situation: 'A friend tells you: "I was assaulted and I don’t know what to do."',
    options: [
      {
        text: 'Are you sure that’s what happened?',
        reaction: 'Your friend looks hurt and withdraws from the conversation.',
        explanation: 'This response expresses doubt and can make survivors feel unsupported.'
      },
      {
        text: 'Thank you for telling me. I’m here for you.',
        reaction: 'Your friend looks relieved and says, "Thank you for listening."',
        explanation: 'This response validates their experience and offers support.'
      },
      {
        text: 'You should go to the police right now.',
        reaction: 'Your friend looks overwhelmed and says, "I’m not ready for that."',
        explanation: 'This response may pressure the survivor and take away their sense of control.'
      }
    ]
  }
];

export default function RoleplayGame() {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [selected, setSelected] = useState<number|null>(null);
  const [showResult, setShowResult] = useState(false);

  const scenario = scenarios[scenarioIdx];

  const handleSelect = (idx: number) => {
    setSelected(idx);
    setShowResult(true);
  };

  const handleRetry = () => {
    setSelected(null);
    setShowResult(false);
  };

  return (
    <div className="space-y-4">
      <div className="bg-blue-50 border-l-4 border-blue-300 p-3 rounded">
        <div className="font-semibold text-blue-700">Scenario:</div>
        <div className="text-gray-800">{scenario.situation}</div>
      </div>
      {!showResult ? (
        <div className="space-y-2">
          {scenario.options.map((opt, idx) => (
            <button
              key={idx}
              className="block w-full text-left bg-white border rounded p-3 hover:bg-[#f0ebff] transition"
              onClick={() => handleSelect(idx)}
            >
              {opt.text}
            </button>
          ))}
        </div>
      ) : (
        <div className="bg-green-50 border-l-4 border-green-300 p-3 rounded space-y-2">
          <div className="font-semibold text-green-700">Survivor’s Reaction:</div>
          <div className="text-gray-800">{scenario.options[selected!].reaction}</div>
          <div className="mt-2 text-sm text-gray-700">{scenario.options[selected!].explanation}</div>
          <div className="mt-4">
            <button onClick={handleRetry} className="bg-[#b7a4f9] text-white px-4 py-2 rounded hover:bg-[#f0ebff] hover:text-[#5c4db0] transition">Try a Different Response</button>
          </div>
        </div>
      )}
    </div>
  );
} 