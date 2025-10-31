import React, { useState } from 'react';

interface SystemNavigationHelperProps {
  onComplete?: () => void;
}

const systems = [
  {
    key: 'medical',
    label: 'Medical System',
    actions: [
      { key: 'go_with', label: 'Offer to go with your friend to the hospital or clinic', feedback: 'Being present can reduce anxiety and help your friend feel supported.' },
      { key: 'help_questions', label: 'Help your friend prepare questions for the provider', feedback: 'Preparation can empower your friend to advocate for themselves.' },
      { key: 'explain_rights', label: 'Explain their rights to privacy and consent', feedback: 'Knowing their rights helps your friend feel more in control.' },
      { key: 'wait_lobby', label: 'Offer to wait in the lobby if they want privacy', feedback: 'Respecting privacy is a key part of trauma-informed support.' },
      { key: 'take_notes', label: 'Offer to take notes during the appointment', feedback: 'Taking notes can help your friend remember important information.' },
    ],
    tip: 'Medical visits can be overwhelming. Your calm presence and practical help can make a big difference.'
  },
  {
    key: 'legal',
    label: 'Legal System',
    actions: [
      { key: 'explain_confidentiality', label: 'Explain confidentiality and reporting limits', feedback: 'Understanding confidentiality helps your friend make informed choices.' },
      { key: 'help_paperwork', label: 'Help with paperwork or forms', feedback: 'Paperwork can be confusing—your help can reduce stress.' },
      { key: 'find_advocate', label: 'Help find a legal advocate or support person', feedback: 'Advocates can provide expert guidance and emotional support.' },
      { key: 'accompany', label: 'Offer to accompany your friend to the police or court', feedback: 'Your presence can help your friend feel less alone.' },
      { key: 'review_rights', label: 'Review their legal rights together', feedback: 'Knowing their rights can help your friend feel empowered.' },
    ],
    tip: 'Legal processes can be intimidating. Offer support, but let your friend lead the way.'
  },
  {
    key: 'campus',
    label: 'Campus System',
    actions: [
      { key: 'find_titleix', label: 'Help find the Title IX office or campus advocate', feedback: 'Campus advocates can help your friend understand their options.' },
      { key: 'explain_process', label: 'Explain the reporting process and what to expect', feedback: 'Knowing what to expect can reduce fear of the unknown.' },
      { key: 'offer_support', label: 'Offer to attend meetings with your friend', feedback: 'Your support can help your friend feel more confident.' },
      { key: 'help_accommodations', label: 'Help request academic or housing accommodations', feedback: 'Accommodations can help your friend feel safer and more supported.' },
      { key: 'review_resources', label: 'Review campus resources together', feedback: 'Knowing about resources can help your friend make informed decisions.' },
    ],
    tip: 'Campus systems can be confusing. Help your friend explore their options and rights.'
  }
];

export default function SystemNavigationHelper({ onComplete }: SystemNavigationHelperProps) {
  const [step, setStep] = useState(1);
  const [selectedSystem, setSelectedSystem] = useState<string | null>(null);
  const [selectedActions, setSelectedActions] = useState<string[]>([]);
  const [showFeedback, setShowFeedback] = useState(false);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const system = systems.find(s => s.key === selectedSystem);

  const handleActionToggle = (key: string) => {
    setSelectedActions(prev =>
      prev.includes(key)
        ? prev.filter(a => a !== key)
        : prev.length < 3
        ? [...prev, key]
        : prev
    );
  };

  const handleSystemSelect = (key: string) => {
    setSelectedSystem(key);
    setStep(2);
    setSelectedActions([]);
    setShowFeedback(false);
  };

  const handleSubmitActions = () => {
    setShowFeedback(true);
    setStep(3);
  };

  const handleMessageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (onComplete) onComplete();
  };

  return (
    <div className="bg-[#f9f7ff] rounded-lg shadow p-6 max-w-xl mx-auto">
      {step === 1 && (
        <>
          <h3 className="text-lg font-bold mb-2">Help a Friend Navigate Support Systems</h3>
          <p className="mb-4">Your friend has just told you about something really hard they went through. They’re overwhelmed by the idea of dealing with hospitals, police, or campus offices. They ask for your help.<br/>Which system do you want to help them with?</p>
          <div className="flex flex-col gap-3">
            {systems.map(s => (
              <button
                key={s.key}
                className={`px-4 py-2 rounded border font-semibold text-left ${selectedSystem === s.key ? 'bg-[#b7a4f9] text-white' : 'bg-white text-[#5c4db0] border-[#b7a4f9]'} hover:bg-[#f0ebff] transition`}
                onClick={() => handleSystemSelect(s.key)}
                aria-pressed={selectedSystem === s.key}
              >
                {s.label}
              </button>
            ))}
          </div>
        </>
      )}
      {step === 2 && system && (
        <>
          <h3 className="text-lg font-bold mb-2">Choose Supportive Actions</h3>
          <p className="mb-4">Select up to 3 actions you would take to support your friend in the <span className="font-semibold">{system.label}</span>:</p>
          <div className="flex flex-col gap-2 mb-4">
            {system.actions.map(a => (
              <label key={a.key} className={`flex items-center gap-2 px-3 py-2 rounded border ${selectedActions.includes(a.key) ? 'bg-[#b7a4f9] text-white' : 'bg-white text-[#5c4db0] border-[#b7a4f9]'} cursor-pointer`}>
                <input
                  type="checkbox"
                  checked={selectedActions.includes(a.key)}
                  onChange={() => handleActionToggle(a.key)}
                  disabled={!selectedActions.includes(a.key) && selectedActions.length >= 3}
                  className="accent-[#5c4db0]"
                  aria-checked={selectedActions.includes(a.key)}
                />
                {a.label}
              </label>
            ))}
          </div>
          <div className="flex gap-3">
            <button
              className="bg-[#f0ebff] text-[#5c4db0] px-4 py-2 rounded border border-[#b7a4f9] font-semibold hover:bg-[#e0d7fa] transition"
              onClick={() => { setStep(1); setSelectedSystem(null); setSelectedActions([]); }}
              type="button"
            >
              Back
            </button>
            <button
              className="bg-[#b7a4f9] text-white px-6 py-2 rounded hover:bg-[#f0ebff] hover:text-[#5c4db0] transition font-semibold"
              onClick={handleSubmitActions}
              disabled={selectedActions.length === 0}
              type="button"
            >
              Review My Choices
            </button>
          </div>
        </>
      )}
      {step === 3 && system && (
        <>
          <h3 className="text-lg font-bold mb-2">Feedback on Your Support Plan</h3>
          <ul className="list-disc ml-6 mb-2">
            {selectedActions.map(key => {
              const action = system.actions.find(a => a.key === key);
              return action ? (
                <li key={key}><span className="font-semibold">{action.label}:</span> {action.feedback}</li>
              ) : null;
            })}
          </ul>
          <div className="bg-blue-50 border-l-4 border-blue-400 p-3 rounded mb-2 text-blue-800">
            <span className="font-semibold">Tip:</span> {system.tip}
          </div>
          <form onSubmit={handleMessageSubmit} className="mt-4">
            <label htmlFor="message" className="block font-semibold mb-1">Compose a supportive message or plan for your friend (optional):</label>
            <textarea
              id="message"
              className="w-full border rounded p-2 mb-2"
              value={message}
              onChange={e => setMessage(e.target.value)}
              placeholder="Type your message here..."
              rows={3}
              aria-label="Supportive message or plan"
            />
            <div className="flex gap-3 mt-2">
              <button
                type="button"
                className="bg-[#f0ebff] text-[#5c4db0] px-4 py-2 rounded border border-[#b7a4f9] font-semibold hover:bg-[#e0d7fa] transition"
                onClick={() => { setStep(2); setShowFeedback(false); }}
              >
                Back
              </button>
              <button
                type="submit"
                className="bg-[#b7a4f9] text-white px-6 py-2 rounded hover:bg-[#f0ebff] hover:text-[#5c4db0] transition font-semibold"
              >
                Finish
              </button>
            </div>
          </form>
          {submitted && (
            <div className="mt-4 bg-green-50 border-l-4 border-green-400 p-3 rounded text-green-800">
              Great job! You’ve practiced supporting a friend through a difficult system. Remember, your support can make a big difference.
            </div>
          )}
        </>
      )}
    </div>
  );
} 