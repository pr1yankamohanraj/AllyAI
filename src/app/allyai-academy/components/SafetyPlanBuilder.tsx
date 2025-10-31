import React, { useState } from 'react';

const options = [
  { label: 'Use private/incognito browser mode', key: 'incognito' },
  { label: 'Set up emotional backup contacts', key: 'contacts' },
  { label: 'Create safe phrases for emergencies', key: 'phrases' },
  { label: 'Install data/blocker privacy tools', key: 'blockers' },
  { label: 'Plan a quick exit strategy for unsafe sites', key: 'exit' },
  { label: 'Bookmark support resources', key: 'resources' },
];

export default function SafetyPlanBuilder({ onComplete }: { onComplete?: () => void }) {
  const [checked, setChecked] = useState<{ [key: string]: boolean }>({});
  const [saved, setSaved] = useState(false);
  const [completed, setCompleted] = useState(false);

  const handleToggle = (key: string) => {
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    setSaved(true);
    setCompleted(true);
    // Call onComplete to update progress tracking
    if (onComplete) {
      onComplete();
    }
    // For demo, just keep in state. In a real app, sync to user profile or localStorage.
  };

  const handleReset = () => {
    setChecked({});
    setSaved(false);
    setCompleted(false);
  };

  if (completed) {
    return (
      <div className="bg-[#f9f7ff] rounded-lg shadow p-6">
        <h3 className="text-xl font-bold mb-4 text-[#8f81d6]">🎉 Congratulations! Digital Safety Plan Complete!</h3>
        
        <div className="mb-6">
          <p className="text-lg mb-4">You've successfully created your personalized digital safety plan with <strong>{Object.values(checked).filter(Boolean).length} safety measures</strong>!</p>
          
          <div className="bg-white rounded-lg p-4 mb-4">
            <h4 className="font-bold mb-2 text-[#5c4db0]">Your Safety Plan Summary:</h4>
            <ul className="space-y-1">
              {options.map((opt) => (
                <li key={opt.key} className={`flex items-center gap-2 ${checked[opt.key] ? 'text-green-700' : 'text-gray-400'}`}>
                  <span>{checked[opt.key] ? '✅' : '⭕'}</span>
                  <span className={checked[opt.key] ? '' : 'line-through'}>{opt.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mb-6">
          <h4 className="font-bold mb-2">Key Safety Principles:</h4>
          <ul className="list-disc ml-6 space-y-1">
            <li>Your safety and privacy are always the top priority</li>
            <li>Regularly review and update your safety plan as your situation changes</li>
            <li>Share your plan with trusted allies if you feel comfortable</li>
            <li>Practice using your safety tools so you're ready when needed</li>
            <li>Trust your instincts - if something feels unsafe, don't do it</li>
            <li>Keep emergency contacts and resources easily accessible</li>
          </ul>
        </div>

        <div className="mb-6">
          <h4 className="font-bold mb-2">Next Steps:</h4>
          <ul className="list-disc ml-6 space-y-1">
            <li>Implement the safety measures you've selected</li>
            <li>Set up your emergency contacts and safe phrases</li>
            <li>Install and configure privacy tools</li>
            <li>Practice your exit strategies</li>
            <li>Bookmark important support resources</li>
            <li>Review and update your plan regularly</li>
          </ul>
        </div>

        <div className="space-y-3">
          <button 
            className="bg-[#b7a4f9] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#8f81d6] transition-colors"
            onClick={onComplete}
          >
            Complete Activity
          </button>
          <button
            className="bg-gray-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-600 transition-colors block w-full"
            onClick={handleReset}
          >
            Update My Safety Plan
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="font-semibold text-[#5c4db0]">Build your digital safety plan. Click to add items to your checklist:</div>
      <ul className="space-y-2">
        {options.map((opt) => (
          <li key={opt.key}>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={!!checked[opt.key]}
                onChange={() => handleToggle(opt.key)}
                disabled={saved}
                className="accent-[#b7a4f9]"
              />
              <span className={checked[opt.key] ? 'line-through text-gray-500' : ''}>{opt.label}</span>
            </label>
          </li>
        ))}
      </ul>
      {!saved ? (
        <button onClick={handleSave} className="bg-[#b7a4f9] text-white px-4 py-2 rounded hover:bg-[#f0ebff] hover:text-[#5c4db0] transition">Save My Safety Plan</button>
      ) : (
        <div className="bg-green-50 border-l-4 border-green-300 p-3 rounded text-green-700 flex items-center gap-2">
          <span>✅</span> <span>Your safety plan is saved! You can update it anytime.</span>
          <button onClick={handleReset} className="ml-auto bg-[#f9f7ff] border border-[#b7a4f9] text-[#5c4db0] px-2 py-1 rounded hover:bg-[#f0ebff] transition">Reset</button>
        </div>
      )}
    </div>
  );
} 