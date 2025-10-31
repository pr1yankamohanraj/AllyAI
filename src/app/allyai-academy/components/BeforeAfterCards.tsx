import React, { useState } from 'react';

const cards = [
  {
    scenario: 'A survivor shares their story with you.',
    harmful: 'You should have done something to stop it.',
    helpful: 'Thank you for sharing this with me. It wasn’t your fault.',
    explanation: 'The helpful response avoids blame and offers validation.'
  },
  {
    scenario: 'A friend says they feel unsafe after an incident.',
    harmful: 'You’re overreacting. It’s not a big deal.',
    helpful: 'Your feelings are valid. How can I support you right now?',
    explanation: 'The helpful response acknowledges their feelings and offers support.'
  }
];

export default function BeforeAfterCards() {
  const [cardIdx, setCardIdx] = useState(0);
  const [showHelpful, setShowHelpful] = useState(false);

  const card = cards[cardIdx];

  const handleToggle = () => setShowHelpful((v) => !v);
  const handleNext = () => {
    setCardIdx((idx) => (idx + 1) % cards.length);
    setShowHelpful(false);
  };

  return (
    <div className="space-y-4">
      <div className="bg-blue-50 border-l-4 border-blue-300 p-3 rounded">
        <div className="font-semibold text-blue-700">Scenario:</div>
        <div className="text-gray-800">{card.scenario}</div>
      </div>
      <div className={`p-4 rounded border transition ${showHelpful ? 'bg-green-50 border-green-300' : 'bg-red-50 border-red-300'}`}>
        <div className="font-semibold mb-2">
          {showHelpful ? 'Helpful Response' : 'Harmful Response'}
        </div>
        <div className="text-gray-800">{showHelpful ? card.helpful : card.harmful}</div>
      </div>
      <div className="flex gap-2">
        <button onClick={handleToggle} className="bg-[#b7a4f9] text-white px-4 py-2 rounded hover:bg-[#f0ebff] hover:text-[#5c4db0] transition">
          {showHelpful ? 'Show Harmful' : 'Show Helpful'}
        </button>
        <button onClick={handleNext} className="bg-[#f9f7ff] border border-[#b7a4f9] text-[#5c4db0] px-4 py-2 rounded hover:bg-[#f0ebff] transition">
          Next Scenario
        </button>
      </div>
      <div className="text-sm text-gray-700 mt-2">{card.explanation}</div>
    </div>
  );
} 