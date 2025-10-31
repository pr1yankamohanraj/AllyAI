import React, { useState } from 'react';

const steps = [
  {
    name: 'Report',
    description: 'Making a police report is your choice. You can decide how much information to share and can ask for an advocate to be present. Reporting is voluntary and can be done at any time.'
  },
  {
    name: 'Investigation',
    description: 'Law enforcement may open an investigation, which can include interviews, evidence collection, and follow-up questions. You have the right to an advocate, to ask questions, and to take breaks.'
  },
  {
    name: 'Prosecution',
    description: 'Prosecutors decide whether to file charges and pursue a case in court. You have the right to be informed, to have an advocate or attorney, and to ask questions.'
  },
  {
    name: 'Court',
    description: 'If your case goes to court, you may be asked to testify. You have the right to support, privacy, and preparation. You can request breaks and special accommodations.'
  },
  {
    name: 'Alternatives',
    description: 'Not all cases go to court. Alternatives include civil lawsuits, protective orders, restorative justice, or seeking support and healing without legal action.'
  }
];

export default function LegalSystemFlowchartExplorer({ onComplete }: { onComplete: () => void }) {
  const [explored, setExplored] = useState<boolean[]>(Array(steps.length).fill(false));
  const [active, setActive] = useState<number | null>(null);

  const handleExplore = (i: number) => {
    setActive(i);
    const updated = [...explored];
    updated[i] = true;
    setExplored(updated);
    if (updated.every(Boolean)) onComplete();
  };

  return (
    <div className="space-y-4">
      <div className="font-semibold mb-2">Click each step of the legal process to learn about it. You must explore all steps to mark this activity as complete.</div>
      <div className="flex flex-wrap gap-3 mb-2">
        {steps.map((step, i) => (
          <button
            key={step.name}
            className={`px-4 py-2 rounded border font-semibold ${explored[i] ? 'bg-[#b7a4f9] text-white border-[#8f81d6]' : 'bg-white text-[#5c4db0] border-[#b7a4f9]'}`}
            onClick={() => handleExplore(i)}
          >
            {step.name}
          </button>
        ))}
      </div>
      {active !== null && (
        <div className="bg-blue-50 border-l-4 border-blue-300 p-3 rounded">
          <div className="font-bold text-blue-700 mb-1">{steps[active].name}</div>
          <div className="text-gray-800">{steps[active].description}</div>
        </div>
      )}
    </div>
  );
} 