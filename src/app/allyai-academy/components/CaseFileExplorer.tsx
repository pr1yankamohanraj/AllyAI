import React, { useState } from 'react';

interface NavigationPlanBuilderProps {
  onComplete?: () => void;
}

export default function NavigationPlanBuilder({ onComplete }: NavigationPlanBuilderProps) {
  const [inputs, setInputs] = useState({
    nextStep: '',
    support: '',
    resources: '',
    rights: '',
    challenges: '',
    solutions: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (key: string, value: string) => {
    setInputs(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (onComplete) onComplete();
  };

  return (
    <div className="bg-[#f9f7ff] rounded-lg shadow p-6">
      <h3 className="text-lg font-bold mb-2">Build Your Navigation Plan</h3>
      <p className="mb-4">Use this tool to create a personalized plan for navigating medical and legal systems. Your answers are private and for your own reflection.</p>
      {!submitted ? (
        <form onSubmit={handleSubmit} aria-label="Navigation Plan Builder Form">
          <div className="mb-3">
            <label htmlFor="nextStep" className="block font-semibold mb-1">What is your next step?</label>
            <input
              id="nextStep"
              type="text"
              className="w-full border rounded p-2"
              value={inputs.nextStep}
              onChange={e => handleChange('nextStep', e.target.value)}
              required
              aria-required="true"
              aria-label="Next step"
            />
          </div>
          <div className="mb-3">
            <label htmlFor="support" className="block font-semibold mb-1">Who is in your support network?</label>
            <input
              id="support"
              type="text"
              className="w-full border rounded p-2"
              value={inputs.support}
              onChange={e => handleChange('support', e.target.value)}
              aria-label="Support network"
            />
          </div>
          <div className="mb-3">
            <label htmlFor="resources" className="block font-semibold mb-1">What resources will you use?</label>
            <input
              id="resources"
              type="text"
              className="w-full border rounded p-2"
              value={inputs.resources}
              onChange={e => handleChange('resources', e.target.value)}
              aria-label="Resources"
            />
          </div>
          <div className="mb-3">
            <label htmlFor="rights" className="block font-semibold mb-1">What rights do you want to remember?</label>
            <input
              id="rights"
              type="text"
              className="w-full border rounded p-2"
              value={inputs.rights}
              onChange={e => handleChange('rights', e.target.value)}
              aria-label="Rights"
            />
          </div>
          <div className="mb-3">
            <label htmlFor="challenges" className="block font-semibold mb-1">What challenges do you anticipate?</label>
            <input
              id="challenges"
              type="text"
              className="w-full border rounded p-2"
              value={inputs.challenges}
              onChange={e => handleChange('challenges', e.target.value)}
              aria-label="Challenges"
            />
          </div>
          <div className="mb-3">
            <label htmlFor="solutions" className="block font-semibold mb-1">How will you address those challenges?</label>
            <input
              id="solutions"
              type="text"
              className="w-full border rounded p-2"
              value={inputs.solutions}
              onChange={e => handleChange('solutions', e.target.value)}
              aria-label="Solutions"
            />
          </div>
          <button
            type="submit"
            className="mt-2 bg-[#b7a4f9] text-white px-6 py-2 rounded hover:bg-[#f0ebff] hover:text-[#5c4db0] transition font-semibold"
          >
            Save My Plan
          </button>
        </form>
      ) : (
        <div className="mt-4">
          <div className="font-semibold mb-2">Your Navigation Plan:</div>
          <ul className="list-disc ml-6 mb-2">
            <li><span className="font-bold">Next Step:</span> {inputs.nextStep}</li>
            <li><span className="font-bold">Support Network:</span> {inputs.support || <span className="text-gray-400">(not entered)</span>}</li>
            <li><span className="font-bold">Resources:</span> {inputs.resources || <span className="text-gray-400">(not entered)</span>}</li>
            <li><span className="font-bold">Rights to Remember:</span> {inputs.rights || <span className="text-gray-400">(not entered)</span>}</li>
            <li><span className="font-bold">Anticipated Challenges:</span> {inputs.challenges || <span className="text-gray-400">(not entered)</span>}</li>
            <li><span className="font-bold">Solutions:</span> {inputs.solutions || <span className="text-gray-400">(not entered)</span>}</li>
          </ul>
          <div className="bg-green-50 border-l-4 border-green-400 p-3 rounded mb-2 text-green-800">
            Great job! You’ve started a plan you can use and update as you move forward. Remember, you can revisit and revise your plan at any time.
          </div>
          <button
            className="mt-2 bg-[#f9f7ff] border border-[#b7a4f9] text-[#5c4db0] px-4 py-2 rounded hover:bg-[#f0ebff] transition font-semibold"
            onClick={() => { setSubmitted(false); setInputs({ nextStep: '', support: '', resources: '', rights: '', challenges: '', solutions: '' }); }}
          >
            Start Over
          </button>
        </div>
      )}
    </div>
  );
} 