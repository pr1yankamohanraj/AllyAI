"use client";
import React, { useState } from "react";

interface HarassmentScenario {
  id: number;
  title: string;
  description: string;
  context: string;
  harassmentType: 'online' | 'in-person' | 'workplace' | 'legal';
  severity: 'low' | 'medium' | 'high';
  scenario: string;
  options: ResponseOption[];
  correctResponse: number;
  explanation: string;
  safetyTips: string[];
}

interface ResponseOption {
  id: number;
  text: string;
  isCorrect: boolean;
  explanation: string;
}

const harassmentScenarios: HarassmentScenario[] = [
  {
    id: 1,
    title: "Online Harassment from Perpetrator",
    description: "You're receiving threatening messages from your perpetrator on social media",
    context: "You've been receiving increasingly threatening messages from your perpetrator. They're trying to intimidate you and prevent you from seeking help.",
    harassmentType: 'online',
    severity: 'high',
    scenario: "You receive a message: 'I know where you live. If you tell anyone what happened, I'll make sure everyone knows you're lying. You'll regret this.'",
    options: [
      {
        id: 1,
        text: "Respond angrily and threaten them back",
        isCorrect: false,
        explanation: "Engaging with the perpetrator can escalate the situation and give them more ammunition to use against you."
      },
      {
        id: 2,
        text: "Ignore the message completely",
        isCorrect: false,
        explanation: "While not engaging is good, you should document the threat for legal purposes."
      },
      {
        id: 3,
        text: "Document the message, block them, and report to authorities",
        isCorrect: true,
        explanation: "This is the safest approach - document everything, cut off contact, and involve law enforcement for protection."
      },
      {
        id: 4,
        text: "Try to reason with them and ask them to stop",
        isCorrect: false,
        explanation: "Perpetrators rarely respond to reason. This gives them more opportunities to manipulate and threaten you."
      }
    ],
    correctResponse: 3,
    explanation: "When facing threats from a perpetrator, your safety is the priority. Document everything, cut off all contact, and involve law enforcement immediately.",
    safetyTips: [
      "Screenshot and save all threatening messages",
      "Block the perpetrator on all platforms",
      "Contact your local police department",
      "Inform your support network",
      "Consider a restraining order"
    ]
  },
  {
    id: 2,
    title: "Workplace Harassment",
    description: "A coworker is making inappropriate comments about your assault",
    context: "A coworker has learned about your assault and is making inappropriate comments and jokes about it in the workplace.",
    harassmentType: 'workplace',
    severity: 'medium',
    scenario: "During a team meeting, your coworker says loudly: 'Hey, I heard what happened to you. You know what they say - once you've been there, you're always looking for it, right?' Everyone laughs uncomfortably.",
    options: [
      {
        id: 1,
        text: "Laugh along to avoid making a scene",
        isCorrect: false,
        explanation: "This normalizes the harassment and makes it harder to address later. You have a right to a safe workplace."
      },
      {
        id: 2,
        text: "Confront them angrily in front of everyone",
        isCorrect: false,
        explanation: "While you have every right to be angry, this approach can backfire and make the situation worse."
      },
      {
        id: 3,
        text: "Document the incident and report to HR immediately",
        isCorrect: true,
        explanation: "This is the professional way to handle workplace harassment. HR has a legal obligation to address this."
      },
      {
        id: 4,
        text: "Quit your job to avoid the situation",
        isCorrect: false,
        explanation: "You shouldn't have to leave your job because of harassment. The law protects you from workplace harassment."
      }
    ],
    correctResponse: 3,
    explanation: "Workplace harassment is illegal and your employer has a legal obligation to address it. Document everything and use proper channels.",
    safetyTips: [
      "Document all incidents with dates, times, and witnesses",
      "Report to HR in writing",
      "Know your workplace harassment policies",
      "Consider speaking with an employment lawyer",
      "Keep records of all communications with HR"
    ]
  },
  {
    id: 3,
    title: "In-Person Stalking",
    description: "You notice someone following you in public",
    context: "You're going about your daily routine when you notice someone who seems to be following you. This has happened multiple times recently.",
    harassmentType: 'in-person',
    severity: 'high',
    scenario: "You're walking home from work and notice the same person has been behind you for several blocks. They seem to be keeping their distance but following your route. You're getting nervous.",
    options: [
      {
        id: 1,
        text: "Confront them directly to see what they want",
        isCorrect: false,
        explanation: "This could be dangerous and escalate the situation. Your safety comes first."
      },
      {
        id: 2,
        text: "Try to lose them by taking random turns",
        isCorrect: false,
        explanation: "While this might work temporarily, it's better to go to a safe, public place and call for help."
      },
      {
        id: 3,
        text: "Go to a public place and call 911 or a trusted person",
        isCorrect: true,
        explanation: "This is the safest approach - get to safety and involve authorities immediately."
      },
      {
        id: 4,
        text: "Ignore it and hope they go away",
        isCorrect: false,
        explanation: "Stalking is serious and should never be ignored. It often escalates over time."
      }
    ],
    correctResponse: 3,
    explanation: "Stalking is a serious crime and can be very dangerous. Always prioritize your safety and involve law enforcement immediately.",
    safetyTips: [
      "Go to a public place like a store or restaurant",
      "Call 911 immediately",
      "Call a trusted friend or family member",
      "Take note of the person's description",
      "Consider carrying a personal safety device"
    ]
  },
  {
    id: 4,
    title: "Victim Blaming from Family",
    description: "A family member is blaming you for the assault",
    context: "A close family member has been making comments that suggest you're somehow responsible for what happened to you.",
    harassmentType: 'in-person',
    severity: 'medium',
    scenario: "Your aunt says: 'Well, you were wearing that short dress and walking alone at night. You have to be more careful. You know how men are.'",
    options: [
      {
        id: 1,
        text: "Agree with them to keep the peace",
        isCorrect: false,
        explanation: "This reinforces harmful victim-blaming attitudes and can damage your healing process."
      },
      {
        id: 2,
        text: "Get into a heated argument about it",
        isCorrect: false,
        explanation: "While you have every right to be angry, this approach rarely changes minds and can strain relationships."
      },
      {
        id: 3,
        text: "Calmly educate them and set boundaries",
        isCorrect: true,
        explanation: "This approach has the best chance of changing their perspective while protecting your emotional well-being."
      },
      {
        id: 4,
        text: "Cut off all contact with them permanently",
        isCorrect: false,
        explanation: "While you may need to limit contact, completely cutting off family should be a last resort."
      }
    ],
    correctResponse: 3,
    explanation: "Victim blaming is never okay, but family relationships are complex. Education and boundary-setting are often more effective than confrontation.",
    safetyTips: [
      "Remember that the assault was never your fault",
      "Set clear boundaries about what you will and won't discuss",
      "Seek support from understanding family members",
      "Consider family therapy if appropriate",
      "Protect your emotional well-being first"
    ]
  },
  {
    id: 5,
    title: "Legal System Harassment",
    description: "The perpetrator's lawyer is trying to intimidate you",
    context: "You're involved in a legal case and the perpetrator's lawyer is using aggressive tactics to try to intimidate or discredit you.",
    harassmentType: 'legal',
    severity: 'high',
    scenario: "The perpetrator's lawyer calls you directly and says: 'My client is willing to drop all charges if you just admit you made this up. Otherwise, we'll make sure everyone knows about your past relationships and mental health history.'",
    options: [
      {
        id: 1,
        text: "Agree to drop the charges to avoid embarrassment",
        isCorrect: false,
        explanation: "This is exactly what they want - to intimidate you into silence. You have rights and deserve justice."
      },
      {
        id: 2,
        text: "Argue with the lawyer on the phone",
        isCorrect: false,
        explanation: "Don't engage with the other side's lawyer directly. This can hurt your case."
      },
      {
        id: 3,
        text: "Hang up immediately and contact your lawyer",
        isCorrect: true,
        explanation: "This is intimidation and possibly illegal. Document it and let your legal team handle it."
      },
      {
        id: 4,
        text: "Record the conversation secretly",
        isCorrect: false,
        explanation: "While documentation is important, recording without consent may be illegal and could hurt your case."
      }
    ],
    correctResponse: 3,
    explanation: "Legal intimidation is serious and often illegal. Always go through your own legal representation and document everything.",
    safetyTips: [
      "Never speak directly to the other side's lawyer",
      "Document all contact attempts",
      "Contact your lawyer immediately",
      "Trust your legal team's advice",
      "Remember you have rights and deserve justice"
    ]
  }
];

export default function HarassmentResponseTrainer({ onComplete }: { onComplete?: () => void }) {
  const [currentStep, setCurrentStep] = useState<'intro' | 'scenarios' | 'complete'>('intro');
  const [currentScenario, setCurrentScenario] = useState(0);
  const [selectedResponse, setSelectedResponse] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const scenario = harassmentScenarios[currentScenario];

  const handleResponseSelect = (responseId: number) => {
    setSelectedResponse(responseId);
  };

  const handleSubmit = () => {
    if (selectedResponse === null) return;
    
    const isCorrect = selectedResponse === scenario.correctResponse;
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
    
    setShowExplanation(true);
  };

  const nextScenario = () => {
    if (currentScenario < harassmentScenarios.length - 1) {
      setCurrentScenario(prev => prev + 1);
      setSelectedResponse(null);
      setShowExplanation(false);
    } else {
      setCompleted(true);
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'text-red-600 bg-red-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getHarassmentTypeColor = (type: string) => {
    switch (type) {
      case 'online': return 'text-blue-600 bg-blue-100';
      case 'in-person': return 'text-purple-600 bg-purple-100';
      case 'workplace': return 'text-orange-600 bg-orange-100';
      case 'legal': return 'text-indigo-600 bg-indigo-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  if (completed) {
    return (
      <div className="bg-[#f9f7ff] rounded-lg shadow p-6">
        <h3 className="text-xl font-bold mb-4 text-[#8f81d6]">Survivor Safety & Response Training Complete!</h3>
        
        <div className="mb-6">
          <p className="text-lg mb-2">Your Score: {score} out of {harassmentScenarios.length}</p>
          <div className="w-full bg-gray-200 rounded-full h-2.5 mb-4">
            <div 
              className="bg-[#8f81d6] h-2.5 rounded-full" 
              style={{ width: `${(score / harassmentScenarios.length) * 100}%` }}
            ></div>
          </div>
        </div>

        <div className="mb-6">
          <h4 className="font-bold mb-2">Key Response Principles:</h4>
          <ul className="list-disc ml-6 space-y-1">
            <li>Your safety is always the top priority</li>
            <li>Document everything - screenshots, photos, written records</li>
            <li>Don't engage with perpetrators or their supporters</li>
            <li>Use proper channels (HR, police, legal representation)</li>
            <li>Trust your instincts - if something feels wrong, it probably is</li>
            <li>Build a support network of trusted people</li>
            <li>Know your rights and legal protections</li>
          </ul>
        </div>

        <div className="mb-6">
          <h4 className="font-bold mb-2">Emergency Resources:</h4>
          <ul className="list-disc ml-6 space-y-1">
            <li><strong>National Sexual Assault Hotline:</strong> 1-800-656-HOPE (4673)</li>
            <li><strong>National Domestic Violence Hotline:</strong> 1-800-799-SAFE (7233)</li>
            <li><strong>Emergency:</strong> 911</li>
            <li><strong>Local Sexual Assault Crisis Center</strong> - Find one in your area</li>
            <li><strong>Legal Aid Services</strong> - For free legal assistance</li>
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
            onClick={() => {
              setCurrentStep('intro');
              setCurrentScenario(0);
              setSelectedResponse(null);
              setShowExplanation(false);
              setScore(0);
              setCompleted(false);
            }}
          >
            Retry Activity
          </button>
        </div>
      </div>
    );
  }

  if (currentStep === 'intro') {
    return (
      <div className="bg-[#f9f7ff] rounded-lg shadow p-6">
        <h3 className="text-xl font-bold mb-4 text-[#8f81d6]">Survivor Safety & Response Trainer</h3>
        
        <div className="mb-6">
          <p className="text-lg mb-4">
            Learn how to respond safely and effectively to different types of harassment as a sexual assault survivor.
          </p>
          
          <div className="bg-white rounded-lg p-4 mb-4">
            <h4 className="font-bold mb-2">What You'll Learn:</h4>
            <ul className="list-disc ml-6 space-y-1">
              <li>How to respond to online harassment and threats</li>
              <li>Handling workplace harassment professionally</li>
              <li>Dealing with in-person stalking situations</li>
              <li>Responding to victim blaming from family/friends</li>
              <li>Navigating legal system harassment</li>
            </ul>
          </div>

          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <h4 className="font-bold text-red-800 mb-2">Important Safety Note:</h4>
            <p className="text-red-700 text-sm">
              If you are currently experiencing harassment or feel unsafe, please contact emergency services (911) 
              or the National Sexual Assault Hotline (1-800-656-HOPE) immediately. This training is for educational purposes only.
            </p>
          </div>
        </div>

        <button
          className="bg-[#b7a4f9] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#8f81d6] transition-colors"
          onClick={() => setCurrentStep('scenarios')}
        >
          Start Training
        </button>
      </div>
    );
  }

  return (
    <div className="bg-[#f9f7ff] rounded-lg shadow p-6">
             <h3 className="text-xl font-bold mb-4 text-[#8f81d6]">Survivor Safety & Response Training</h3>
      
      <div className="mb-4">
        <p className="text-sm text-gray-600">
          Scenario {currentScenario + 1} of {harassmentScenarios.length}: {scenario.title}
        </p>
      </div>

      <div className="bg-white rounded-lg p-4 mb-6">
        <div className="flex gap-2 mb-3">
          <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getHarassmentTypeColor(scenario.harassmentType)}`}>
            {scenario.harassmentType.toUpperCase()}
          </span>
          <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getSeverityColor(scenario.severity)}`}>
            {scenario.severity.toUpperCase()} RISK
          </span>
        </div>

        <h4 className="font-bold mb-2">{scenario.title}</h4>
        <p className="text-sm text-gray-600 mb-3">{scenario.description}</p>
        
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 mb-4">
          <h5 className="font-semibold mb-2">Context:</h5>
          <p className="text-sm text-gray-700 mb-3">{scenario.context}</p>
          
          <h5 className="font-semibold mb-2">Scenario:</h5>
          <p className="text-sm text-gray-700 italic">"{scenario.scenario}"</p>
        </div>
      </div>

      {!showExplanation ? (
        <div className="mb-6">
          <h4 className="font-bold mb-3">How would you respond in this situation?</h4>
          <div className="space-y-3">
            {scenario.options.map((option) => (
              <button
                key={option.id}
                className={`w-full text-left border rounded-lg p-3 transition-colors ${
                  selectedResponse === option.id
                    ? 'border-[#8f81d6] bg-[#f0edff]'
                    : 'border-gray-300 bg-white hover:bg-gray-50'
                }`}
                onClick={() => handleResponseSelect(option.id)}
              >
                {option.text}
              </button>
            ))}
          </div>

          <button
            className={`mt-4 px-6 py-2 rounded-lg font-semibold transition-colors ${
              selectedResponse !== null
                ? 'bg-[#b7a4f9] text-white hover:bg-[#8f81d6]'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
            onClick={handleSubmit}
            disabled={selectedResponse === null}
          >
            Submit Response
          </button>
        </div>
      ) : (
        <div className="mb-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
            <h4 className="font-bold text-blue-800 mb-2">Explanation:</h4>
            <p className="text-blue-700 text-sm">{scenario.explanation}</p>
          </div>
          
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
            <h4 className="font-bold text-green-800 mb-2">Safety Tips:</h4>
            <ul className="list-disc ml-6 text-green-700 text-sm space-y-1">
              {scenario.safetyTips.map((tip, index) => (
                <li key={index}>{tip}</li>
              ))}
            </ul>
          </div>

          <button
            className="bg-[#b7a4f9] text-white px-6 py-2 rounded-lg font-semibold hover:bg-[#8f81d6] transition-colors"
            onClick={nextScenario}
          >
            {currentScenario < harassmentScenarios.length - 1 ? 'Next Scenario' : 'Complete Training'}
          </button>
        </div>
      )}

      <div className="text-sm text-gray-600">
        Progress: {currentScenario + 1}/{harassmentScenarios.length} scenarios
        <br />
        Score: {score}/{harassmentScenarios.length}
      </div>
    </div>
  );
} 