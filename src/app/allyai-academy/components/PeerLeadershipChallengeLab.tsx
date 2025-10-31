import React, { useState, useEffect } from 'react';

interface PeerLeadershipChallengeLabProps {
  onComplete?: () => void;
}

type FeedbackMap = { [key: string]: string };

const scenarios = [
  {
    prompt: 'You are facilitating a peer support group. One member is dominating the conversation, and others are quiet.',
    example: 'Thank you for sharing. I want to make sure everyone has a chance to speak. Would anyone else like to share their thoughts?'
  },
  {
    prompt: 'A new supporter expresses doubt about their ability to help others and seems discouraged.',
    example: 'It’s normal to feel unsure at first. What matters is that you care and are willing to learn. We all started somewhere, and you’re not alone.'
  },
  {
    prompt: 'Two group members have a disagreement that is starting to escalate.',
    example: 'Let’s pause for a moment. I want to make sure everyone feels heard and respected. Can we each take a turn to share our perspectives one at a time?'
  }
];

const feedbacks: FeedbackMap[] = [
  {
    default: 'Inclusive facilitation helps everyone feel valued. Gently redirecting the conversation and inviting quieter members to speak models strong leadership.'
  },
  {
    default: 'Encouragement and normalization help new supporters build confidence. Sharing your own experience and offering support fosters a welcoming environment.'
  },
  {
    default: 'Managing conflict calmly and fairly is a key leadership skill. Setting ground rules for respectful sharing helps maintain a safe space.'
  }
];

export default function PeerLeadershipChallengeLab({ onComplete }: PeerLeadershipChallengeLabProps) {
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
    }
  };

  useEffect(() => {
    if (completed && onComplete) {
      onComplete();
    }
  }, [completed, onComplete]);

  if (completed) {
    return (
      <div className="bg-green-50 border-l-4 border-green-400 p-4 rounded text-green-800 text-center">
        <div className="text-lg font-bold mb-2">Great job!</div>
        <div>You’ve practiced key peer leadership skills. Keep using these skills to foster safe, inclusive, and empowering spaces for others.</div>
      </div>
    );
  }

  return (
    <div className="bg-[#f9f7ff] rounded-lg shadow p-6 max-w-xl mx-auto">
      <h3 className="text-lg font-bold mb-2">Practice Peer Leadership Skills</h3>
      <p className="mb-4">Scenario {step + 1} of {scenarios.length}:</p>
      <div className="mb-4 font-semibold">{scenario.prompt}</div>
      <form onSubmit={handleSubmit} className="mb-4">
        <label htmlFor="response" className="block font-semibold mb-1">Write your leadership response:</label>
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
        <button
          type="submit"
          className="bg-[#b7a4f9] text-white px-6 py-2 rounded hover:bg-[#f0ebff] hover:text-[#5c4db0] transition font-semibold"
          disabled={!response.trim()}
        >
          Submit
        </button>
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