import React, { useState } from 'react';

const scenarios = [
  {
    prompt: '"Why didn’t you fight back?"',
    harmful: 'Why didn’t you fight back?',
    helpful: 'I’m so sorry this happened to you. You did what you needed to survive.',
    feedback: 'The helpful response avoids blame and validates the survivor’s actions and feelings.'
  },
  {
    prompt: '"Are you sure that’s what happened?"',
    harmful: 'Are you sure that’s what happened?',
    helpful: 'Thank you for trusting me with your story. I believe you.',
    feedback: 'The helpful response centers belief and support, not doubt.'
  },
  {
    prompt: '"It’s not a big deal, you’ll get over it."',
    harmful: 'It’s not a big deal, you’ll get over it.',
    helpful: 'What happened to you matters. Healing takes time, and your feelings are valid.',
    feedback: 'The helpful response validates the survivor’s experience and avoids minimizing their pain.'
  },
  {
    prompt: '"You should try yoga or meditation to feel better."',
    harmful: 'You should try yoga or meditation to feel better.',
    helpful: 'I’m here to listen if you want to talk. Let me know how I can support you.',
    feedback: 'The helpful response centers the survivor’s needs and avoids unsolicited advice.'
  }
];

export default function AIResponseSimulator() {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [userRewrite, setUserRewrite] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);

  const scenario = scenarios[scenarioIdx];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowFeedback(true);
  };

  const handleNext = () => {
    setScenarioIdx((idx) => (idx + 1) % scenarios.length);
    setUserRewrite('');
    setShowFeedback(false);
  };

  return (
    <div className="space-y-4">
      <div className="bg-red-50 border-l-4 border-red-300 p-3 rounded">
        <div className="font-semibold text-red-700">Example Response:</div>
        <div className="text-gray-800">{scenario.harmful}</div>
      </div>
      <form onSubmit={handleSubmit} className="space-y-2">
        <label htmlFor="rewrite" className="block font-semibold">Rewrite this response to be more trauma-sensitive:</label>
        <textarea
          id="rewrite"
          className="w-full border rounded p-2"
          rows={2}
          value={userRewrite}
          onChange={e => setUserRewrite(e.target.value)}
          disabled={showFeedback}
        />
        {!showFeedback && (
          <button type="submit" className="bg-[#b7a4f9] text-white px-4 py-2 rounded hover:bg-[#f0ebff] hover:text-[#5c4db0] transition">Submit</button>
        )}
      </form>
      {showFeedback && (
        <div className="bg-green-50 border-l-4 border-green-300 p-3 rounded space-y-2">
          <div className="font-semibold text-green-700">Trauma-Informed Example:</div>
          <div className="text-gray-800">{scenario.helpful}</div>
          <div className="mt-2 text-sm text-gray-700">{scenario.feedback}</div>
          <div className="mt-4">
            <button onClick={handleNext} className="bg-[#b7a4f9] text-white px-4 py-2 rounded hover:bg-[#f0ebff] hover:text-[#5c4db0] transition">Try Another</button>
          </div>
        </div>
      )}
    </div>
  );
} 