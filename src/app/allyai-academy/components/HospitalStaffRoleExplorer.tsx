import React, { useState } from 'react';

const roles = [
  {
    name: 'SANE Nurse',
    description: 'A Sexual Assault Nurse Examiner (SANE) is specially trained to care for survivors and collect forensic evidence. They can explain each step, answer your questions, and respect your choices. You can ask for a SANE nurse at any time.'
  },
  {
    name: 'Doctor',
    description: 'Doctors provide medical treatment, assess injuries, and offer medications to prevent infections or pregnancy. You can ask questions, refuse any part of the exam, and request a support person.'
  },
  {
    name: 'Advocate',
    description: 'Advocates offer emotional support, explain your rights, and help you communicate with staff. They are available 24/7 in many hospitals and can help you navigate the process.'
  },
  {
    name: 'Social Worker',
    description: 'Social workers connect you to resources, follow-up care, and counseling. They can help address barriers like cost, transportation, or finding support services.'
  },
  {
    name: 'Law Enforcement',
    description: 'Law enforcement is only involved if you choose to report. You have the right to refuse to speak to police, and you can ask for an advocate to be present during any interaction.'
  }
];

export default function HospitalStaffRoleExplorer({ onComplete }: { onComplete: () => void }) {
  const [explored, setExplored] = useState<boolean[]>(Array(roles.length).fill(false));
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
      <div className="font-semibold mb-2">Click each hospital staff role to learn about their function and your rights when interacting with them:</div>
      <div className="flex flex-wrap gap-3 mb-2">
        {roles.map((role, i) => (
          <button
            key={role.name}
            className={`px-4 py-2 rounded border font-semibold ${explored[i] ? 'bg-[#b7a4f9] text-white border-[#8f81d6]' : 'bg-white text-[#5c4db0] border-[#b7a4f9]'}`}
            onClick={() => handleExplore(i)}
          >
            {role.name}
          </button>
        ))}
      </div>
      {active !== null && (
        <div className="bg-blue-50 border-l-4 border-blue-300 p-3 rounded">
          <div className="font-bold text-blue-700 mb-1">{roles[active].name}</div>
          <div className="text-gray-800">{roles[active].description}</div>
        </div>
      )}
      <div className="mt-2 text-sm text-gray-600">You must explore all roles to mark this activity as complete.</div>
    </div>
  );
} 