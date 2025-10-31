import React, { useState } from 'react';

interface CommunicationSkillsLabProps {
  onComplete?: () => void;
}

type FeedbackMap = { [key: string]: string };

const scenarios = [
  {
    prompt: 'Your friend is upset and says, "No one understands what I’m going through."',
    skills: [
      { key: 'mirroring', label: 'Mirroring/Paraphrasing', example: 'It sounds like you’re feeling really alone right now.' },
      { key: 'open_ended', label: 'Open-Ended Question', example: 'What would help you feel more understood?' },
      { key: 'validation', label: 'Validation', example: 'Your feelings are valid, and I’m here for you.' },
    ],
    feedback: {
      mirroring: 'Mirroring helps your friend feel heard and gives them a chance to clarify their feelings.',
      open_ended: 'Open-ended questions invite your friend to share more and guide the conversation.',
      validation: 'Validation reassures your friend that their feelings matter and they’re not alone.'
    } as FeedbackMap
  },
  {
    prompt: 'A conversation gets tense and your friend becomes quiet and withdrawn.',
    skills: [
      { key: 'i_statement', label: '"I" Statement', example: 'I feel concerned when things get quiet because I care about how you’re feeling.' },
      { key: 'nonverbal', label: 'Nonverbal Support', example: '[Sit quietly, make gentle eye contact, and offer a supportive presence.]' },
      { key: 'apology', label: 'Apology/Repair', example: 'I’m sorry if I said something that upset you. That wasn’t my intention.' },
    ],
    feedback: {
      i_statement: '"I" statements express your feelings without blame and invite honest conversation.',
      nonverbal: 'Nonverbal support can be powerful when words are hard. Presence and gentle cues show you care.',
      apology: 'Apologizing sincerely can repair trust and encourage your friend to open up again.'
    } as FeedbackMap
  },
  {
    prompt: 'Your friend is sharing a difficult story and you want to encourage them to keep going at their own pace.',
    skills: [
      { key: 'open_ended', label: 'Open-Ended Question', example: 'Is there anything you’d like to share next, or would you like to pause?' },
      { key: 'assertive_boundary', label: 'Assertive Boundary', example: 'It’s okay to take a break or stop whenever you need to.' },
      { key: 'validation', label: 'Validation', example: 'Thank you for trusting me with your story. I’m here for you.' },
    ],
    feedback: {
      open_ended: 'Open-ended questions give your friend control over the pace and direction of the conversation.',
      assertive_boundary: 'Setting boundaries with care helps your friend feel safe and respected.',
      validation: 'Validation encourages your friend and shows appreciation for their trust.'
    } as FeedbackMap
  }
];

export default function CommunicationSkillsLab({ onComplete }: CommunicationSkillsLabProps) {
  const [step, setStep] = useState(0); // scenario index
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [response, setResponse] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);
  const [completed, setCompleted] = useState(false);

  const scenario = scenarios[step];
  const skillObj = scenario.skills.find(s => s.key === selectedSkill);

  const handleSkillSelect = (key: string) => {
    setSelectedSkill(key);
    setResponse('');
    setShowFeedback(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowFeedback(true);
  };

  const handleNext = () => {
    if (step < scenarios.length - 1) {
      setStep(step + 1);
      setSelectedSkill(null);
      setResponse('');
      setShowFeedback(false);
    } else {
      setCompleted(true);
      if (onComplete) onComplete();
    }
  };

  if (completed) {
    return (
      <div className="bg-green-50 border-l-4 border-green-400 p-4 rounded text-green-800 text-center">
        <div className="text-lg font-bold mb-2">Great job!</div>
        <div>You’ve practiced key communication skills for peer support. Keep using these skills to help others feel heard, safe, and supported.</div>
      </div>
    );
  }

  return (
    <div className="bg-[#f9f7ff] rounded-lg shadow p-6 max-w-xl mx-auto">
      <h3 className="text-lg font-bold mb-2">Practice Supportive Communication Skills</h3>
      <p className="mb-4">Scenario {step + 1} of {scenarios.length}:</p>
      <div className="mb-4 font-semibold">{scenario.prompt}</div>
      <div className="mb-4">
        <div className="font-semibold mb-1">Choose a communication skill to use:</div>
        <div className="flex flex-col gap-2">
          {scenario.skills.map(skill => (
            <label key={skill.key} className={`flex items-center gap-2 px-3 py-2 rounded border ${selectedSkill === skill.key ? 'bg-[#b7a4f9] text-white' : 'bg-white text-[#5c4db0] border-[#b7a4f9]'} cursor-pointer`}>
              <input
                type="radio"
                name="skill"
                value={skill.key}
                checked={selectedSkill === skill.key}
                onChange={() => handleSkillSelect(skill.key)}
                className="accent-[#5c4db0]"
                aria-checked={selectedSkill === skill.key}
              />
              {skill.label}
            </label>
          ))}
        </div>
      </div>
      {selectedSkill && skillObj && (
        <form onSubmit={handleSubmit} className="mb-4">
          <label htmlFor="response" className="block font-semibold mb-1">Write your response using this skill:</label>
          <textarea
            id="response"
            className="w-full border rounded p-2 mb-2"
            value={response}
            onChange={e => setResponse(e.target.value)}
            placeholder={skillObj.example}
            rows={2}
            aria-label="Your response"
            required
          />
          <button
            type="submit"
            className="bg-[#b7a4f9] text-white px-6 py-2 rounded hover:bg-[#f0ebff] hover:text-[#5c4db0] transition font-semibold"
            disabled={!response.trim()}
          >
            Submit
          </button>
        </form>
      )}
      {showFeedback && selectedSkill && (
        <div className="mb-4 bg-blue-50 border-l-4 border-blue-400 p-3 rounded text-blue-800">
          <div className="font-semibold mb-1">Feedback:</div>
          <div>{scenario.feedback[selectedSkill]}</div>
        </div>
      )}
      {showFeedback && (
        <button
          className="bg-[#b7a4f9] text-white px-6 py-2 rounded hover:bg-[#f0ebff] hover:text-[#5c4db0] transition font-semibold"
          onClick={handleNext}
        >
          {step < scenarios.length - 1 ? 'Next Scenario' : 'Finish'}
        </button>
      )}
    </div>
  );
} 