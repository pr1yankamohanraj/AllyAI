import React, { useState } from 'react';

const flow = [
  {
    question: 'Do you want to report the assault to the police?',
    options: [
      { text: 'Yes', next: 1 },
      { text: 'No', next: 2 }
    ]
  },
  {
    question: 'You chose to report. Do you want to bring a support person?',
    options: [
      { text: 'Yes', next: 3 },
      { text: 'No', next: 3 }
    ]
  },
  {
    question: 'You chose not to report. Would you like to talk to a counselor?',
    options: [
      { text: 'Yes', next: 4 },
      { text: 'No', next: 5 }
    ]
  },
  {
    result: 'You can bring a support person to the police station. The police will take your statement and may start an investigation. You have the right to ask questions and take breaks.'
  },
  {
    result: 'A counselor can help you process your feelings and discuss your options. You can reach out at any time, even if you change your mind about reporting.'
  },
  {
    result: 'You are in control of your next steps. Support is available whenever you’re ready.'
  }
];

export default function FlowchartBuilder() {
  const [step, setStep] = useState(0);
  const [history, setHistory] = useState<number[]>([]);

  const current = flow[step];

  const handleOption = (nextIdx: number) => {
    setHistory([...history, step]);
    setStep(nextIdx);
  };

  const handleRestart = () => {
    setStep(0);
    setHistory([]);
  };

  return (
    <div className="space-y-4">
      {'question' in current && current.options ? (
        <>
          <div className="bg-blue-50 border-l-4 border-blue-300 p-3 rounded">
            <div className="font-semibold text-blue-700">Decision Point:</div>
            <div className="text-gray-800">{current.question}</div>
          </div>
          <div className="flex flex-col gap-2">
            {current.options.map((opt, idx) => (
              <button
                key={idx}
                className="bg-[#b7a4f9] text-white px-4 py-2 rounded hover:bg-[#f0ebff] hover:text-[#5c4db0] transition"
                onClick={() => handleOption(opt.next)}
              >
                {opt.text}
              </button>
            ))}
          </div>
        </>
      ) : (
        <div className="bg-green-50 border-l-4 border-green-300 p-3 rounded space-y-2">
          <div className="font-semibold text-green-700">Result:</div>
          <div className="text-gray-800">{current.result}</div>
          <div className="mt-4">
            <button onClick={handleRestart} className="bg-[#f9f7ff] border border-[#b7a4f9] text-[#5c4db0] px-4 py-2 rounded hover:bg-[#f0ebff] transition">Start Over</button>
          </div>
        </div>
      )}
    </div>
  );
} 