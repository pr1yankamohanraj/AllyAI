import React, { useState } from 'react';

interface DigitalSafetySelfAssessmentQuizProps {
  onComplete?: () => void;
}

const questions = [
  {
    q: 'Which of the following is a sign your digital privacy may be at risk?',
    options: [
      'You receive unexpected password reset emails',
      'Your device battery drains unusually fast',
      'You notice unfamiliar logins on your accounts',
      'All of the above'
    ],
    answer: 3,
    explanation: 'All of these can be signs of compromised privacy or device security.'
  },
  {
    q: 'What is the safest way to share sensitive information online?',
    options: [
      'Through encrypted messaging apps with disappearing messages',
      'On public social media with privacy settings enabled',
      'Via email without two-factor authentication',
      'By text message to any contact'
    ],
    answer: 0,
    explanation: 'Encrypted apps with disappearing messages are generally safest, but always consider the risks.'
  },
  {
    q: 'If you suspect someone is monitoring your device, what should you do first?',
    options: [
      'Confront the person you suspect',
      'Change your passwords on a safe device',
      'Post about it on social media',
      'Ignore it unless you see proof'
    ],
    answer: 1,
    explanation: 'Change passwords from a safe device and seek help from a trusted source.'
  },
  {
    q: 'Which of these is NOT a recommended digital safety habit?',
    options: [
      'Using strong, unique passwords',
      'Sharing your location in real-time with everyone',
      'Enabling two-factor authentication',
      'Regularly updating your apps and devices'
    ],
    answer: 1,
    explanation: 'Sharing your location widely can put you at risk.'
  },
  {
    q: 'What should you do if you receive harassing or threatening messages online?',
    options: [
      'Respond to the sender and ask them to stop',
      'Block, document, and report the messages',
      'Delete the messages immediately',
      'Forward the messages to friends for advice'
    ],
    answer: 1,
    explanation: 'Block, document, and report. Save evidence in case you need it later.'
  },
  {
    q: 'Which of these is a good way to support a friend facing online abuse?',
    options: [
      'Listen without judgment',
      'Help them document evidence',
      'Encourage them to set boundaries',
      'All of the above'
    ],
    answer: 3,
    explanation: 'All of these are supportive actions.'
  }
];

export default function DigitalSafetySelfAssessmentQuiz({ onComplete }: DigitalSafetySelfAssessmentQuizProps) {
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [showRetry, setShowRetry] = useState(false);
  const [answeredCorrectly, setAnsweredCorrectly] = useState(Array(questions.length).fill(false));

  // Track if user has already submitted for this question (to prevent double scoring)
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const handleSelect = (idx: number) => {
    setSelected(idx);
    // If feedback is showing, hide it and reset hasSubmitted so Submit reappears
    if (showFeedback) {
      setShowFeedback(false);
      setHasSubmitted(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowFeedback(true);
    if (selected === questions[step].answer && !answeredCorrectly[step]) {
      setScore(s => s + 1);
      setAnsweredCorrectly(prev => {
        const updated = [...prev];
        updated[step] = true;
        return updated;
      });
    }
    setHasSubmitted(selected === questions[step].answer);
  };

  const handleNext = () => {
    setShowFeedback(false);
    setSelected(null);
    setHasSubmitted(false);
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      if (score >= 4) {
        setFinished(true);
        if (onComplete) onComplete();
      } else {
        setShowRetry(true);
      }
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setShowFeedback(false);
      setSelected(null);
      setHasSubmitted(false);
      setStep(step - 1);
    }
  };

  const handleRetryQuiz = () => {
    setStep(0);
    setSelected(null);
    setShowFeedback(false);
    setScore(0);
    setFinished(false);
    setShowRetry(false);
    setAnsweredCorrectly(Array(questions.length).fill(false));
    setHasSubmitted(false);
  };

  if (finished) {
    return (
      <div className="bg-green-50 border-l-4 border-green-400 p-4 rounded text-green-800 text-center">
        <div className="text-lg font-bold mb-2">Quiz Complete!</div>
        <div className="mb-2">You got {score} out of {questions.length} correct.</div>
        <div className="mb-2">Remember: digital safety is a journey, not a test. Keep learning and protecting yourself!</div>
      </div>
    );
  }

  if (showRetry) {
    return (
      <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded text-red-800 text-center">
        <div className="text-lg font-bold mb-2">You need at least 4 out of 6 correct to complete the quiz.</div>
        <div className="mb-2">You got {score} out of {questions.length} correct.</div>
        <button
          className="bg-[#b7a4f9] text-white px-6 py-2 rounded hover:bg-[#f0ebff] hover:text-[#5c4db0] transition font-semibold mt-2"
          onClick={handleRetryQuiz}
        >
          Retry Quiz
        </button>
      </div>
    );
  }

  const q = questions[step];

  return (
    <form onSubmit={handleSubmit} className="bg-[#f9f7ff] rounded-lg shadow p-6 max-w-xl mx-auto">
      <div className="font-bold mb-2">Question {step + 1} of {questions.length}</div>
      <div className="mb-4 text-lg font-semibold">{q.q}</div>
      <div className="flex flex-col gap-2 mb-4">
        {q.options.map((opt, idx) => (
          <label key={idx} className={`flex items-center gap-2 px-3 py-2 rounded border ${selected === idx ? 'bg-[#b7a4f9] text-white' : 'bg-white text-[#5c4db0] border-[#b7a4f9]'} cursor-pointer`}>
            <input
              type="radio"
              name="option"
              value={idx}
              checked={selected === idx}
              onChange={() => handleSelect(idx)}
              className="accent-[#5c4db0]"
              aria-checked={selected === idx}
            />
            {opt}
          </label>
        ))}
      </div>
      {showFeedback && (
        <div className="mb-4 bg-blue-50 border-l-4 border-blue-400 p-3 rounded text-blue-800">
          <div className="font-semibold mb-1">{selected === q.answer ? 'Correct!' : 'Not quite.'}</div>
          <div>{q.explanation}</div>
        </div>
      )}
      <div className="flex gap-3">
        <button
          type="button"
          className="bg-[#f0ebff] text-[#5c4db0] px-4 py-2 rounded border border-[#b7a4f9] font-semibold hover:bg-[#e0d7fa] transition"
          onClick={handleBack}
          disabled={step === 0}
        >
          Back
        </button>
        {!showFeedback && (
          <button
            type="submit"
            className="bg-[#b7a4f9] text-white px-6 py-2 rounded hover:bg-[#f0ebff] hover:text-[#5c4db0] transition font-semibold"
            disabled={selected === null}
          >
            Submit
          </button>
        )}
        {showFeedback && (
          <button
            type="button"
            className="bg-[#b7a4f9] text-white px-6 py-2 rounded hover:bg-[#f0ebff] hover:text-[#5c4db0] transition font-semibold"
            onClick={handleNext}
            disabled={!hasSubmitted}
          >
            {step < questions.length - 1 ? 'Next Question' : 'Finish'}
          </button>
        )}
      </div>
    </form>
  );
} 