import React, { useState } from 'react';

interface BoundarySettingPracticeLabProps {
  onComplete?: () => void;
}

type FeedbackMap = { [key: string]: string };

const scenarios = [
  {
    prompt: 'Your friend messages you late at night, wanting to talk about something heavy. You have an early morning and need to rest.',
    example: 'I care about you and want to support you, but I need to get some sleep. Can we talk tomorrow?'
  },
  {
    prompt: 'A survivor you’re supporting wants to share graphic details, but you’re not comfortable hearing them.',
    example: 'I want to support you, but I may not be the best person to hear all the details. Would you like help finding someone who can?'
  },
  {
    prompt: 'You’re feeling overwhelmed and need to take a break from supporting others for your own well-being.',
    example: 'I need to take some time to recharge so I can be there for you in the future. Let’s check in again soon.'
  }
];

const feedbacks: FeedbackMap[] = [
  {
    default: 'Setting boundaries around your time is healthy. You can care for someone and still prioritize your own needs. Suggesting another time to talk is compassionate and clear.'
  },
  {
    default: 'It’s okay to set limits on what you can hear. Offering to help your friend find other support is caring and responsible.'
  },
  {
    default: 'Taking breaks is essential for sustainable support. Communicating your need for space with kindness models healthy boundaries.'
  }
];

export default function BoundarySettingPracticeLab({ onComplete }: BoundarySettingPracticeLabProps) {
  const [step, setStep] = useState(0);
  const [response, setResponse] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);
  const [completed, setCompleted] = useState(false);

  const scenario = scenarios[step];
  const feedback = feedbacks[step];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowFeedback(true);
  };

  const handleNext = () => {
    if (step < scenarios.length - 1) {
      setStep(step + 1);
      setResponse('');
      setShowFeedback(false);
    } else {
      setCompleted(true);
      if (onComplete) onComplete();
    }
  };

  if (completed) {
    return (
      <div className="bg-green-50 border-l-4 border-green-400 p-4 rounded text-green-800 text-center">
        <div className="text-lg font-bold mb-2">Great job!</div>
        <div>You’ve practiced setting healthy boundaries as a supporter. Remember, boundaries help both you and those you support.</div>
      </div>
    );
  }

  return (
    <div className="bg-[#f9f7ff] rounded-lg shadow p-6 max-w-xl mx-auto">
      <h3 className="text-lg font-bold mb-2">Practice Setting Healthy Boundaries</h3>
      <p className="mb-4">Scenario {step + 1} of {scenarios.length}:</p>
      <div className="mb-4 font-semibold">{scenario.prompt}</div>
      <form onSubmit={handleSubmit} className="mb-4">
        <label htmlFor="response" className="block font-semibold mb-1">Write your boundary-setting statement:</label>
        <textarea
          id="response"
          className="w-full border rounded p-2 mb-2"
          value={response}
          onChange={e => setResponse(e.target.value)}
          placeholder={scenario.example}
          rows={2}
          aria-label="Your response"
          required
        />
        <div className="flex gap-3">
          {step > 0 && (
            <button
              type="button"
              className="bg-[#f0ebff] text-[#5c4db0] px-4 py-2 rounded border border-[#b7a4f9] font-semibold hover:bg-[#e0d7fa] transition"
              onClick={() => {
                setStep(step - 1);
                setResponse('');
                setShowFeedback(false);
              }}
            >
              Back
            </button>
          )}
          <button
            type="submit"
            className="bg-[#b7a4f9] text-white px-6 py-2 rounded hover:bg-[#f0ebff] hover:text-[#5c4db0] transition font-semibold"
            disabled={!response.trim()}
          >
            Submit
          </button>
        </div>
      </form>
      {showFeedback && (
        <div className="mb-4 bg-blue-50 border-l-4 border-blue-400 p-3 rounded text-blue-800">
          <div className="font-semibold mb-1">Feedback:</div>
          <div>{feedback.default}</div>
        </div>
      )}
      {showFeedback && (
        <button
          className="bg-[#b7a4f9] text-white px-6 py-2 rounded hover:bg-[#f0ebff] hover:text-[#5c4db0] transition font-semibold"
          onClick={handleNext}
        >
          {step < scenarios.length - 1 ? 'Next Scenario' : 'Finish'}
        </button>
      )}
    </div>
  );
} 