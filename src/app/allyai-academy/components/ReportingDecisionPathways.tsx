import React, { useState, useRef } from 'react';

const branches = [
  {
    id: 'report-now',
    label: 'Report now',
    feedback: 'You choose to report immediately. You have the right to an advocate, to decide how much to share, and to withdraw at any time. Reporting is voluntary and can be done at any time.',
    next: ['police', 'anonymous', 'civil']
  },
  {
    id: 'wait',
    label: 'Wait and gather more info',
    feedback: 'You decide to wait. You can seek support, gather information, and make a decision when you feel ready. There is no deadline for care or support.',
    next: ['support', 'anonymous', 'civil']
  },
  {
    id: 'support',
    label: 'Seek support first',
    feedback: 'You reach out to an advocate or support person. Advocates can help you understand your options, rights, and resources. You can decide to report, pursue civil action, or focus on healing at any time.',
    next: ['report-now', 'anonymous', 'civil', 'healing']
  },
  {
    id: 'not-sure',
    label: 'Not sure',
    feedback: 'It’s okay to be unsure. You can talk to an advocate, gather information, and take your time. Your healing journey is valid, no matter what you choose.',
    next: ['support', 'wait', 'healing']
  },
  {
    id: 'police',
    label: 'Report to police',
    feedback: 'You contact law enforcement. You have the right to an advocate, to decide how much to share, and to withdraw at any time. Reporting is voluntary and can be done at any time.',
    next: ['ending-police']
  },
  {
    id: 'anonymous',
    label: 'Report anonymously',
    feedback: 'You choose to report anonymously. This can help you access support and resources while maintaining privacy and control. You can decide to make a formal report later if you wish.',
    next: ['ending-anonymous']
  },
  {
    id: 'civil',
    label: 'Pursue civil action',
    feedback: 'You pursue a civil lawsuit or protective order. Legal aid organizations can help you understand your options and rights in civil cases. This is separate from criminal prosecution.',
    next: ['ending-civil']
  },
  {
    id: 'healing',
    label: 'Focus on healing and support',
    feedback: 'You focus on healing, counseling, and support. You can access medical care, advocacy, and legal advice without making a report. Your healing journey is valid, no matter what you choose.',
    next: ['ending-healing']
  },
  // Endings
  {
    id: 'ending-police',
    label: 'You reported to police.',
    feedback: 'You have accessed the criminal justice system. Remember, you can seek support and advocacy at every stage. Your choices are valid.',
    next: []
  },
  {
    id: 'ending-anonymous',
    label: 'You reported anonymously.',
    feedback: 'You have accessed support and resources while maintaining privacy. You can decide to make a formal report later if you wish.',
    next: []
  },
  {
    id: 'ending-civil',
    label: 'You pursued civil action.',
    feedback: 'You have accessed the civil justice system. Legal aid organizations can help you understand your rights and options. Your choices are valid.',
    next: []
  },
  {
    id: 'ending-healing',
    label: 'You focused on healing and support.',
    feedback: 'You have chosen to focus on healing, counseling, and support. Your journey is valid, and you can access advocacy and legal advice at any time.',
    next: []
  }
];

const startOptions = ['report-now', 'wait', 'support', 'not-sure'];
const endingIds = ['ending-police', 'ending-anonymous', 'ending-civil', 'ending-healing'];

export default function ReportingDecisionPathways({ onComplete }: { onComplete: () => void }) {
  const [path, setPath] = useState<string[]>([]);
  const [exploredEndings, setExploredEndings] = useState<string[]>([]);
  const [reflection, setReflection] = useState('');
  const [showReflection, setShowReflection] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const synthRef = useRef<SpeechSynthesisUtterance | null>(null);

  const currentId = path.length === 0 ? null : path[path.length - 1];
  const current = currentId ? branches.find(b => b.id === currentId) : null;

  const handleChoose = (id: string) => {
    setPath([...path, id]);
    if (endingIds.includes(id)) {
      if (!exploredEndings.includes(id)) {
        const updated = [...exploredEndings, id];
        setExploredEndings(updated);
        setShowReflection(true);
        if (updated.length >= 3) onComplete();
      } else {
        setShowReflection(true);
      }
    } else {
      setShowReflection(false);
    }
  };

  const handleRestart = () => {
    setPath([]);
    setShowReflection(false);
    setReflection('');
  };
  const handleBack = () => {
    setPath(path.slice(0, -1));
    setShowReflection(false);
    setReflection('');
  };

  const options = current ? current.next : startOptions;

  // Breadcrumb display with icons
  const breadcrumb = path.map((id, i) => {
    const branch = branches.find(b => b.id === id);
    return branch ? (
      <span key={id} className="flex items-center gap-1">
        <span role="img" aria-label="step">{i === 0 ? '🚦' : '➡️'}</span>
        <span>{branch.label}</span>
      </span>
    ) : null;
  });

  // Progress bar for endings
  const progress = Math.min(exploredEndings.length / 3, 1);

  // Audio feedback
  const handleListen = () => {
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    if (!current) return;
    const utter = new window.SpeechSynthesisUtterance(
      `${current.label}. ${current.feedback}`
    );
    synthRef.current = utter;
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utter);
  };

  // Ending summary with checkmarks
  const endingSummary = (
    <div className="mt-4">
      <div className="font-semibold mb-1">Endings Explored:</div>
      <ul className="list-disc ml-6">
        {endingIds.map(eid => {
          const branch = branches.find(b => b.id === eid)!;
          const explored = exploredEndings.includes(eid);
          return (
            <li key={eid} className={explored ? 'text-green-700 font-bold' : 'text-gray-600'}>
              <span role="img" aria-label={explored ? 'checked' : 'not checked'}>{explored ? '✅' : '⬜️'}</span> {branch.label}
              <span className="ml-2 text-xs text-gray-500">{branch.feedback}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );

  // Reflection prompt after each ending
  const reflectionPrompt = (
    <div className="mt-4 bg-yellow-50 border-l-4 border-yellow-300 p-3 rounded">
      <div className="font-semibold mb-2">Reflection</div>
      <div className="mb-2">How did this path feel? Would you make a different choice in real life? (Optional)</div>
      <textarea
        className="w-full border rounded p-2"
        value={reflection}
        onChange={e => setReflection(e.target.value)}
        placeholder="Write your thoughts..."
        rows={3}
        aria-label="Reflection on this path"
      />
    </div>
  );

  return (
    <div className="space-y-4" aria-live="polite">
      <div className="font-semibold mb-2">Choose an option below to see what happens next. You can always go back, start over, or try a different path. Explore at least three unique endings to mark this activity as complete.</div>
      <div className="flex items-center gap-2 text-sm text-gray-700 mb-2">
        <span className="font-semibold">Your Path:</span>
        {breadcrumb.length === 0 ? <span>Start</span> : breadcrumb}
      </div>
      <div className="w-full bg-gray-200 rounded h-3 mb-2" aria-label="Progress toward required endings">
        <div
          className="bg-[#b7a4f9] h-3 rounded"
          style={{ width: `${progress * 100}%`, transition: 'width 0.5s' }}
        />
      </div>
      <div className="text-xs text-gray-600 mb-2">Unique endings explored: {exploredEndings.length} / 3 required to complete.</div>
      <div className="flex flex-wrap gap-3 mb-2">
        {options.map(id => {
          const branch = branches.find(b => b.id === id)!;
          const isEnding = endingIds.includes(id);
          const alreadyExplored = exploredEndings.includes(id);
          return (
            <button
              key={id}
              className={`px-4 py-2 rounded border font-semibold bg-white text-[#5c4db0] border-[#b7a4f9] hover:bg-[#b7a4f9] hover:text-white ${isEnding && alreadyExplored ? 'opacity-50 cursor-not-allowed' : ''}`}
              onClick={() => !alreadyExplored && handleChoose(id)}
              aria-label={branch.label + (isEnding && alreadyExplored ? ' (already explored)' : '')}
              disabled={isEnding && alreadyExplored}
            >
              {branch.label}
            </button>
          );
        })}
      </div>
      {current && (
        <div className="bg-blue-50 border-l-4 border-blue-300 p-3 rounded">
          <div className="flex items-center gap-2 mb-1">
            <div className="font-bold text-blue-700">{current.label}</div>
            <button
              onClick={handleListen}
              className={`px-2 py-1 rounded text-xs font-medium ${speaking ? 'bg-[#b7a4f9] text-white' : 'bg-white border border-[#b7a4f9] text-[#5c4db0]'}`}
              aria-label={speaking ? 'Stop audio' : 'Listen to feedback'}
            >
              {speaking ? 'Stop' : 'Listen'}
            </button>
          </div>
          <div className="text-gray-800">{current.feedback}</div>
        </div>
      )}
      <div className="flex gap-2 mt-4">
        <button
          className="bg-[#f9f7ff] border border-[#b7a4f9] text-[#5c4db0] px-4 py-2 rounded"
          onClick={handleRestart}
          aria-label="Start Over"
        >
          Start Over
        </button>
        <button
          className="bg-[#f9f7ff] border border-[#b7a4f9] text-[#5c4db0] px-4 py-2 rounded"
          onClick={handleBack}
          aria-label="Back"
          disabled={path.length === 0}
        >
          Back
        </button>
      </div>
      {endingIds.includes(currentId || '') && (
        <>
          <div className="mt-2 text-green-700 font-semibold">You’ve reached an ending! Try another path to see different outcomes.</div>
          {endingSummary}
          {showReflection && reflectionPrompt}
        </>
      )}
    </div>
  );
} 