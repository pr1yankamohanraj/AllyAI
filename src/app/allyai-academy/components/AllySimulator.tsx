"use client";

import React, { useState } from 'react';

const scenes = [
  {
    disclosure: '"I need to tell you something. I was assaulted last month, and I haven’t told anyone else."',
    options: [
      {
        text: 'Why didn’t you tell me sooner?',
        outcome: 'The person looks hurt and says, "I was scared you wouldn’t believe me."',
        feedback: 'This response can make survivors feel blamed or unsupported.'
      },
      {
        text: 'Thank you for trusting me. I’m here for you.',
        outcome: 'The person looks relieved and says, "Thank you for listening."',
        feedback: 'This response validates their trust and offers support.',
        isSupportive: true
      },
      {
        text: 'You should go to the police right now.',
        outcome: 'The person looks overwhelmed and says, "I’m not ready for that."',
        feedback: 'This response may pressure the survivor and take away their sense of control.'
      }
    ]
  }
];

export default function AllySimulator({ onComplete }: { onComplete?: () => void }) {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [selected, setSelected] = useState<number|null>(null);
  const [showResult, setShowResult] = useState(false);

  const scene = scenes[sceneIdx];

  const handleSelect = (idx: number) => {
    setSelected(idx);
    setShowResult(true);
    if (scene.options[idx].isSupportive && onComplete) {
      onComplete();
    }
  };

  const handleRetry = () => {
    setSelected(null);
    setShowResult(false);
  };

  return (
    <div className="space-y-4">
      <div className="bg-blue-50 border-l-4 border-blue-300 p-3 rounded">
        <div className="font-semibold text-blue-700">Scene:</div>
        <div className="text-gray-800">{scene.disclosure}</div>
      </div>
      {!showResult ? (
        <div className="space-y-2">
          {scene.options.map((opt, idx) => (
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
          <div className="font-semibold text-green-700">How the Scene Plays Out:</div>
          <div className="text-gray-800">{scene.options[selected!].outcome}</div>
          <div className="mt-2 text-sm text-gray-700">{scene.options[selected!].feedback}</div>
          <div className="mt-4">
            <button onClick={handleRetry} className="bg-[#b7a4f9] text-white px-4 py-2 rounded hover:bg-[#f0ebff] hover:text-[#5c4db0] transition">Try a Different Response</button>
          </div>
        </div>
      )}
    </div>
  );
} 