import React, { useState } from 'react';

const scenarios = [
  {
    name: 'Criminal Reporting',
    description: 'Contacting law enforcement to start a police investigation. You have the right to an advocate, to decide how much to share, and to withdraw at any time. Reporting is voluntary and can be done at any time.'
  },
  {
    name: 'Civil Reporting',
    description: 'Filing a lawsuit for damages or protection, such as a restraining order. This is separate from criminal prosecution and can provide different forms of justice and support.'
  },
  {
    name: 'Anonymous Reporting',
    description: 'Sharing information without revealing your identity. This can help you access support and resources while maintaining privacy and control.'
  },
  {
    name: 'Alternatives',
    description: 'Seeking counseling, joining support groups, using restorative justice programs, or focusing on healing and recovery. You can access medical care, advocacy, and legal advice without making a report.'
  }
];

export default function ReportingOptionsScenarioExplorer({ onComplete }: { onComplete: () => void }) {
  const [explored, setExplored] = useState<boolean[]>(Array(scenarios.length).fill(false));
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
      <div className="font-semibold mb-2">Click each reporting option to learn about it. You must explore all options to mark this activity as complete.</div>
      <div className="flex flex-wrap gap-3 mb-2">
        {scenarios.map((sc, i) => (
          <button
            key={sc.name}
            className={`px-4 py-2 rounded border font-semibold ${explored[i] ? 'bg-[#b7a4f9] text-white border-[#8f81d6]' : 'bg-white text-[#5c4db0] border-[#b7a4f9]'}`}
            onClick={() => handleExplore(i)}
          >
            {sc.name}
          </button>
        ))}
      </div>
      {active !== null && (
        <div className="bg-blue-50 border-l-4 border-blue-300 p-3 rounded">
          <div className="font-bold text-blue-700 mb-1">{scenarios[active].name}</div>
          <div className="text-gray-800">{scenarios[active].description}</div>
        </div>
      )}
      <div className="mt-2 text-sm text-gray-600">You must explore all options to mark this activity as complete.</div>
    </div>
  );
} 