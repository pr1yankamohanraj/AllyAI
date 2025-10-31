import React, { useState } from 'react';

const scenarioSteps = [
  {
    title: 'Arrival at the Hospital',
    description: 'You arrive at the emergency room or clinic after an assault. What do you do first?',
    choices: [
      {
        label: 'Ask for a private space and a support person',
        feedback: 'Great choice! You have the right to privacy and to bring someone you trust. The staff arranges a private area and calls an advocate to support you.'
      },
      {
        label: 'Wait quietly in the waiting room',
        feedback: 'You can wait, but remember you have the right to ask for privacy and support at any time.'
      },
      {
        label: 'Tell the front desk you want to see a doctor immediately',
        feedback: 'The staff will do their best to help, but you can also ask for an advocate or private space while you wait.'
      }
    ]
  },
  {
    title: 'Triage & Registration',
    description: 'A nurse asks you basic questions. How do you respond?',
    choices: [
      {
        label: 'Share only what you are comfortable with',
        feedback: 'You are in control of what you share. You can ask for a trauma-informed provider and take your time.'
      },
      {
        label: 'Refuse to answer any questions',
        feedback: 'You have the right to refuse, but sharing some information can help you get the care you need. You can ask for an advocate to help.'
      },
      {
        label: 'Ask for an advocate before answering',
        feedback: 'Excellent! Advocates can support you and help communicate your needs to staff.'
      }
    ]
  },
  {
    title: 'Medical Exam',
    description: 'A doctor or nurse offers to check for injuries and provide treatment. What do you do?',
    choices: [
      {
        label: 'Agree to the exam but ask questions about each step',
        feedback: 'You have the right to ask questions and give or withhold consent for each part of the exam.'
      },
      {
        label: 'Refuse the exam',
        feedback: 'You can refuse any part of the exam. The staff should respect your decision and explain your options.'
      },
      {
        label: 'Request a support person to be present',
        feedback: 'You can always have a support person or advocate with you during the exam.'
      }
    ]
  },
  {
    title: 'Evidence Collection (Optional)',
    description: 'You are offered a Sexual Assault Forensic Exam (SAFE kit). What do you decide?',
    choices: [
      {
        label: 'Agree to the evidence collection',
        feedback: 'You can stop the exam at any time. You do not have to report to police to get care or have evidence collected.'
      },
      {
        label: 'Refuse the evidence collection',
        feedback: 'That is your right. You can still receive medical care and support.'
      },
      {
        label: 'Ask what will happen to the evidence',
        feedback: 'Great question! You can ask how evidence is stored, how long it is kept, and what your options are for reporting later.'
      }
    ]
  },
  {
    title: 'Discharge & Support',
    description: 'You are ready to leave. What do you do before you go?',
    choices: [
      {
        label: 'Ask for written information and referrals',
        feedback: 'Excellent! You can ask for counseling referrals, written instructions, and information about follow-up care.'
      },
      {
        label: 'Leave without asking questions',
        feedback: 'You can leave at any time, but remember you can always call back for information or support.'
      },
      {
        label: 'Request a follow-up appointment or call',
        feedback: 'Great! Follow-up care is important for your health and healing.'
      }
    ]
  }
];

interface HospitalVisitSimProps {
  onComplete?: () => void;
}

export default function HospitalVisitSim({ onComplete }: HospitalVisitSimProps) {
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const current = scenarioSteps[step];

  const handleChoice = (i: number) => {
    setSelected(i);
    setShowFeedback(true);
  };

  const handleNext = () => {
    setSelected(null);
    setShowFeedback(false);
    setStep((s) => Math.min(s + 1, scenarioSteps.length - 1));
  };

  const handleBack = () => {
    setSelected(null);
    setShowFeedback(false);
    setStep((s) => Math.max(s - 1, 0));
  };

  const handleRestart = () => {
    setSelected(null);
    setShowFeedback(false);
    setStep(0);
  };

  return (
    <div className="space-y-4">
      <div className="bg-blue-50 border-l-4 border-blue-300 p-3 rounded">
        <div className="font-semibold text-blue-700">{current.title}</div>
        <div className="text-gray-800 mt-1">{current.description}</div>
      </div>
      <div className="flex flex-col gap-2">
        {current.choices.map((choice, i) => (
          <button
            key={i}
            className={`px-4 py-2 rounded border text-left ${selected === i ? 'bg-[#b7a4f9] text-white border-[#8f81d6]' : 'bg-white text-[#5c4db0] border-[#b7a4f9]'}`}
            onClick={() => handleChoice(i)}
            // Allow users to change their selection and see feedback for any option
          >
            {choice.label}
          </button>
        ))}
      </div>
      {showFeedback && selected !== null && (
        <div className="bg-green-50 border-l-4 border-green-300 p-3 rounded mt-2">
          <div className="font-semibold text-green-700">Feedback:</div>
          <div className="text-gray-800">{current.choices[selected].feedback}</div>
        </div>
      )}
      <div className="flex gap-2 mt-4">
        <button onClick={handleBack} disabled={step === 0} className="bg-[#f9f7ff] border border-[#b7a4f9] text-[#5c4db0] px-4 py-2 rounded disabled:opacity-50">Back</button>
        {step < scenarioSteps.length - 1 ? (
          <button onClick={handleNext} disabled={selected === null} className="bg-[#b7a4f9] text-white px-4 py-2 rounded hover:bg-[#f0ebff] hover:text-[#5c4db0] transition disabled:opacity-50">Next</button>
        ) : (
          <>
            <button onClick={handleRestart} className="bg-[#b7a4f9] text-white px-4 py-2 rounded hover:bg-[#f0ebff] hover:text-[#5c4db0] transition">Restart</button>
            {onComplete && (
              <div className="mt-2 text-green-700 font-semibold">You have completed the scenario! You can now mark this lesson as complete below.</div>
            )}
          </>
        )}
      </div>
    </div>
  );
} 