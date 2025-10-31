import React, { useState } from 'react';

const scenarios = [
  {
    prompt: 'A detective calls and asks you to come to the station to give a statement. What do you do?',
    options: [
      {
        label: 'Ask for an advocate to be present before agreeing',
        feedback: 'Correct! You have the right to request an advocate or support person before speaking to law enforcement.'
      },
      {
        label: 'Go immediately and answer all questions',
        feedback: 'You can choose to go, but you are not required to answer all questions and can request an advocate.'
      },
      {
        label: 'Refuse to go and hang up',
        feedback: 'You can refuse, but it is best to communicate your needs and rights clearly. Ask for an advocate or legal advice.'
      }
    ]
  },
  {
    prompt: 'You are asked to testify in court. What is your best first step?',
    options: [
      {
        label: 'Request a victim/witness advocate for support and preparation',
        feedback: 'Correct! Advocates can help you prepare, explain the process, and provide support during testimony.'
      },
      {
        label: 'Go alone and hope for the best',
        feedback: 'You have the right to support. Ask for an advocate or attorney to help you prepare.'
      },
      {
        label: 'Refuse to testify without explanation',
        feedback: 'You can express concerns, but it is best to communicate with your advocate or attorney about your options.'
      }
    ]
  },
  {
    prompt: 'A prosecutor offers you a plea deal. What should you do?',
    options: [
      {
        label: 'Ask for time to review the deal with an advocate or attorney',
        feedback: 'Correct! You have the right to review any legal offer with support and to ask questions.'
      },
      {
        label: 'Accept immediately',
        feedback: 'You should take time to review and understand any legal offer before accepting.'
      },
      {
        label: 'Ignore the offer',
        feedback: 'It is important to communicate with your advocate or attorney about any legal offers.'
      }
    ]
  },
  {
    prompt: 'You are unsure about participating in the legal process. What is your right?',
    options: [
      {
        label: 'You can choose to participate or withdraw at any time',
        feedback: 'Correct! Participation is your choice. You can change your mind and seek support at any stage.'
      },
      {
        label: 'You must participate once you start',
        feedback: 'You are not required to continue if you feel uncomfortable. Seek support and know your rights.'
      },
      {
        label: 'You have no rights in the process',
        feedback: 'You have rights at every stage. Advocates and attorneys can help you understand and assert them.'
      }
    ]
  }
];

export default function LegalRightsScenarioBuilder({ onComplete }: { onComplete: () => void }) {
  const [selected, setSelected] = useState<(number | null)[]>(Array(scenarios.length).fill(null));
  const [active, setActive] = useState<number | null>(0);

  const handleSelect = (scenarioIdx: number, optionIdx: number) => {
    const updated = [...selected];
    updated[scenarioIdx] = optionIdx;
    setSelected(updated);
    if (updated.every(v => v !== null)) onComplete();
  };

  return (
    <div className="space-y-6">
      <div className="font-semibold mb-2">Explore each scenario below. Choose a response and see feedback about your rights and best practices. You must answer all scenarios to mark this activity as complete.</div>
      <div className="flex flex-col gap-4">
        {scenarios.map((sc, i) => (
          <div key={i} className="bg-blue-50 border-l-4 border-blue-300 p-3 rounded">
            <div className="font-bold text-blue-700 mb-1">Scenario {i + 1}</div>
            <div className="mb-2">{sc.prompt}</div>
            <div className="flex flex-col gap-2">
              {sc.options.map((opt, j) => (
                <button
                  key={j}
                  className={`px-4 py-2 rounded border text-left ${selected[i] === j ? 'bg-[#b7a4f9] text-white border-[#8f81d6]' : 'bg-white text-[#5c4db0] border-[#b7a4f9]'}`}
                  onClick={() => handleSelect(i, j)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            {selected[i] !== null && (
              <div className="mt-2 text-sm text-green-700 font-semibold">{sc.options[selected[i]!].feedback}</div>
            )}
          </div>
        ))}
      </div>
      <div className="mt-2 text-sm text-gray-600">You must answer all scenarios to mark this activity as complete. You can revisit and change your answers at any time.</div>
    </div>
  );
} 