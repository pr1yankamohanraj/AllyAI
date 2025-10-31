import React, { useState } from 'react';

interface ConsentScenario {
  id: number;
  title: string;
  description: string;
  currentConsent: string;
  consentPrinciples: string[];
  designChoices: ConsentChoice[];
  explanation: string;
}

interface ConsentChoice {
  id: string;
  text: string;
  isRespectful: boolean;
  reasoning: string;
  category: 'Informed Consent' | 'Granular Control' | 'Revocable Consent' | 'Clear Communication' | 'No Coercion' | 'Ongoing Choice';
}

const consentScenarios: ConsentScenario[] = [
  {
    id: 1,
    title: "Data Collection Consent",
    description: "Design how an AI system obtains consent for collecting survivor data during support sessions.",
    currentConsent: "A single checkbox at the bottom of a long terms of service document that users must accept to use the service.",
    consentPrinciples: ['Informed Consent', 'Granular Control', 'No Coercion', 'Clear Communication'],
    designChoices: [
      {
        id: '1a',
        text: "Present consent options in simple, clear language with visual icons",
        isRespectful: true,
        reasoning: "Clear language and visual aids help survivors understand exactly what they're consenting to, making consent truly informed.",
        category: 'Clear Communication'
      },
      {
        id: '1b',
        text: "Require acceptance of all data collection to access any support services",
        isRespectful: false,
        reasoning: "This creates coercion by forcing survivors to accept unwanted data collection to get help, violating the principle of voluntary consent.",
        category: 'No Coercion'
      },
      {
        id: '1c',
        text: "Allow survivors to choose which types of data they want to share",
        isRespectful: true,
        reasoning: "Granular control respects survivors' autonomy and allows them to share only what they're comfortable with.",
        category: 'Granular Control'
      },
      {
        id: '1d',
        text: "Use technical jargon to ensure legal compliance",
        isRespectful: false,
        reasoning: "Technical jargon makes consent uninformed by preventing survivors from understanding what they're agreeing to.",
        category: 'Clear Communication'
      }
    ],
    explanation: "Respectful data collection consent requires clear communication, granular control over what data is shared, and no coercion through forced acceptance."
  },
  {
    id: 2,
    title: "AI Training Consent",
    description: "Design how an AI system obtains consent for using survivor interactions to improve its responses.",
    currentConsent: "Buried in the privacy policy with no clear explanation of how data will be used for AI training.",
    consentPrinciples: ['Informed Consent', 'Clear Communication', 'Granular Control', 'Revocable Consent'],
    designChoices: [
      {
        id: '2a',
        text: "Explain AI training in simple terms with examples of how it helps other survivors",
        isRespectful: true,
        reasoning: "Clear explanation helps survivors understand the purpose and benefits, enabling truly informed consent.",
        category: 'Clear Communication'
      },
      {
        id: '2b',
        text: "Allow survivors to opt out of AI training while still accessing support services",
        isRespectful: true,
        reasoning: "This respects survivors' choice and doesn't coerce them into contributing data they're not comfortable sharing.",
        category: 'Granular Control'
      },
      {
        id: '2c',
        text: "Require consent for all future AI training uses without specifying details",
        isRespectful: false,
        reasoning: "Vague consent doesn't provide enough information for survivors to make informed decisions about their data.",
        category: 'Informed Consent'
      },
      {
        id: '2d',
        text: "Allow survivors to withdraw consent for AI training at any time",
        isRespectful: true,
        reasoning: "Revocable consent respects survivors' ongoing autonomy and right to change their mind about data use.",
        category: 'Revocable Consent'
      }
    ],
    explanation: "AI training consent should be clearly explained, optional, specific about use cases, and revocable to respect survivor autonomy."
  },
  {
    id: 3,
    title: "Third-Party Sharing Consent",
    description: "Design how an AI system obtains consent for sharing survivor information with external support services.",
    currentConsent: "Pre-checked boxes for all third-party sharing options with no way to uncheck them.",
    consentPrinciples: ['Informed Consent', 'Granular Control', 'No Coercion', 'Ongoing Choice'],
    designChoices: [
      {
        id: '3a',
        text: "List each third-party service with clear explanation of what data they receive",
        isRespectful: true,
        reasoning: "Specific information about each service helps survivors make informed decisions about their data sharing preferences.",
        category: 'Informed Consent'
      },
      {
        id: '3b',
        text: "Allow survivors to choose which specific services they want to share data with",
        isRespectful: true,
        reasoning: "Granular control allows survivors to share data only with services they trust and find helpful.",
        category: 'Granular Control'
      },
      {
        id: '3c',
        text: "Pre-select all sharing options to make it easier for survivors",
        isRespectful: false,
        reasoning: "Pre-selecting options can pressure survivors into accepting unwanted data sharing and violates the principle of voluntary consent.",
        category: 'No Coercion'
      },
      {
        id: '3d',
        text: "Allow survivors to change their sharing preferences at any time",
        isRespectful: true,
        reasoning: "Ongoing choice respects survivors' right to modify their consent as their needs and comfort levels change.",
        category: 'Ongoing Choice'
      }
    ],
    explanation: "Third-party sharing consent requires specific information about each service, granular control over sharing preferences, and ongoing ability to modify choices."
  },
  {
    id: 4,
    title: "Crisis Intervention Consent",
    description: "Design how an AI system handles consent during crisis situations when immediate intervention might be needed.",
    currentConsent: "No consent mechanism - the system automatically contacts emergency services when crisis is detected.",
    consentPrinciples: ['Informed Consent', 'Clear Communication', 'No Coercion', 'Ongoing Choice'],
    designChoices: [
      {
        id: '4a',
        text: "Explain crisis intervention options before they're needed and get advance consent",
        isRespectful: true,
        reasoning: "Advance explanation and consent allows survivors to make informed decisions about crisis intervention when they're not in immediate distress.",
        category: 'Informed Consent'
      },
      {
        id: '4b',
        text: "Always ask for consent before contacting emergency services unless there's immediate danger",
        isRespectful: true,
        reasoning: "Asking for consent respects survivor autonomy while still allowing intervention in truly life-threatening situations.",
        category: 'No Coercion'
      },
      {
        id: '4c',
        text: "Automatically contact emergency services whenever crisis language is detected",
        isRespectful: false,
        reasoning: "Automatic intervention without consent can retraumatize survivors and violate their autonomy, even in crisis situations.",
        category: 'No Coercion'
      },
      {
        id: '4d',
        text: "Provide clear options for different levels of crisis support",
        isRespectful: true,
        reasoning: "Clear options help survivors choose the level of intervention they're comfortable with, maintaining their agency.",
        category: 'Clear Communication'
      }
    ],
    explanation: "Crisis intervention consent requires advance explanation, asking for consent when possible, and providing clear options for different levels of support."
  },
  {
    id: 5,
    title: "Ongoing Consent Management",
    description: "Design how an AI system manages ongoing consent and allows survivors to modify their choices over time.",
    currentConsent: "Consent is obtained once and cannot be changed without contacting support staff.",
    consentPrinciples: ['Revocable Consent', 'Ongoing Choice', 'Clear Communication', 'Granular Control'],
    designChoices: [
      {
        id: '5a',
        text: "Provide an easy-to-find consent management dashboard",
        isRespectful: true,
        reasoning: "Easy access to consent settings empowers survivors to maintain control over their data and choices.",
        category: 'Ongoing Choice'
      },
      {
        id: '5b',
        text: "Allow survivors to withdraw consent for specific data uses while keeping others",
        isRespectful: true,
        reasoning: "Granular control allows survivors to modify their consent preferences without losing access to services they still want.",
        category: 'Granular Control'
      },
      {
        id: '5c',
        text: "Require survivors to contact support to change any consent settings",
        isRespectful: false,
        reasoning: "This creates barriers to consent management and doesn't respect survivors' ongoing autonomy and right to change their mind.",
        category: 'Revocable Consent'
      },
      {
        id: '5d',
        text: "Send periodic reminders about consent settings and data use",
        isRespectful: true,
        reasoning: "Regular reminders help survivors stay informed about how their data is being used and maintain control over their choices.",
        category: 'Clear Communication'
      }
    ],
    explanation: "Ongoing consent management requires easy access to settings, granular control over different consent types, and regular communication about data use."
  }
];

const consentCategories = [
  'Informed Consent',
  'Granular Control',
  'Revocable Consent',
  'Clear Communication',
  'No Coercion',
  'Ongoing Choice'
];

export default function ConsentDesignWorkshop({ onComplete }: { onComplete?: () => void }) {
  const [currentScenario, setCurrentScenario] = useState(0);
  const [selectedChoices, setSelectedChoices] = useState<string[]>([]);
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [score, setScore] = useState(0);
  const [totalPossible, setTotalPossible] = useState(0);

  const handleChoiceToggle = (choiceId: string) => {
    setSelectedChoices(prev => 
      prev.includes(choiceId) 
        ? prev.filter(id => id !== choiceId)
        : [...prev, choiceId]
    );
  };

  const analyzeScenario = () => {
    const scenario = consentScenarios[currentScenario];
    const respectfulChoices = scenario.designChoices.filter(choice => choice.isRespectful).map(choice => choice.id);
    const userChoices = selectedChoices;
    
    // Calculate score: correct respectful choices minus incorrect ones
    const correctSelections = userChoices.filter(choiceId => respectfulChoices.includes(choiceId)).length;
    const incorrectSelections = userChoices.filter(choiceId => !respectfulChoices.includes(choiceId)).length;
    const missedRespectful = respectfulChoices.filter(choiceId => !userChoices.includes(choiceId)).length;
    
    const scenarioScore = Math.max(0, correctSelections - incorrectSelections);
    
    setScore(prev => prev + scenarioScore);
    setTotalPossible(prev => prev + respectfulChoices.length);
    setShowAnalysis(true);
  };

  const nextScenario = () => {
    if (currentScenario < consentScenarios.length - 1) {
      setCurrentScenario(prev => prev + 1);
      setSelectedChoices([]);
      setShowAnalysis(false);
    } else {
      setCompleted(true);
    }
  };

  const getPerformanceLevel = () => {
    const percentage = totalPossible > 0 ? (score / totalPossible) * 100 : 0;
    if (percentage >= 80) return { level: 'Excellent', color: 'text-green-600', bgColor: 'bg-green-100' };
    if (percentage >= 60) return { level: 'Good', color: 'text-blue-600', bgColor: 'bg-blue-100' };
    if (percentage >= 40) return { level: 'Needs Improvement', color: 'text-yellow-600', bgColor: 'bg-yellow-100' };
    return { level: 'Requires More Practice', color: 'text-red-600', bgColor: 'bg-red-100' };
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Informed Consent': 'bg-blue-100 text-blue-800',
      'Granular Control': 'bg-green-100 text-green-800',
      'Revocable Consent': 'bg-purple-100 text-purple-800',
      'Clear Communication': 'bg-orange-100 text-orange-800',
      'No Coercion': 'bg-red-100 text-red-800',
      'Ongoing Choice': 'bg-teal-100 text-teal-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  if (completed) {
    const performance = getPerformanceLevel();
    
    return (
      <div className="bg-[#f9f7ff] rounded-lg shadow p-6">
        <h3 className="text-xl font-bold mb-4 text-[#8f81d6]">Consent Design Workshop Complete!</h3>
        
        <div className="mb-6">
          <div className={`inline-block px-4 py-2 rounded-lg ${performance.bgColor} ${performance.color} font-semibold mb-2`}>
            Score: {score}/{totalPossible} - {performance.level}
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2.5 mb-4">
            <div 
              className="bg-[#8f81d6] h-2.5 rounded-full" 
              style={{ width: `${totalPossible > 0 ? (score / totalPossible) * 100 : 0}%` }}
            ></div>
          </div>
        </div>

        <div className="mb-6">
          <h4 className="font-bold mb-2">Key Consent Design Principles:</h4>
          <ul className="list-disc ml-6 space-y-1">
            <li><strong>Informed Consent:</strong> Provide clear, understandable information about what survivors are consenting to</li>
            <li><strong>Granular Control:</strong> Allow survivors to choose specific aspects of data use and sharing</li>
            <li><strong>Revocable Consent:</strong> Enable survivors to withdraw or modify consent at any time</li>
            <li><strong>Clear Communication:</strong> Use simple, accessible language without technical jargon</li>
            <li><strong>No Coercion:</strong> Avoid forcing consent through required acceptance or pressure</li>
            <li><strong>Ongoing Choice:</strong> Provide continuous access to consent management and updates</li>
          </ul>
        </div>

        <div className="mb-6">
          <h4 className="font-bold mb-2">Consent Design Best Practices:</h4>
          <ul className="list-disc ml-6 space-y-1">
            <li>Use plain language and visual aids to explain consent options</li>
            <li>Provide granular control over different types of data use</li>
            <li>Make consent management easily accessible and user-friendly</li>
            <li>Never require consent for unrelated services or features</li>
            <li>Regularly communicate about data use and consent options</li>
            <li>Respect survivors' right to change their mind at any time</li>
          </ul>
        </div>

        <div className="space-y-3">
          <button 
            className="bg-[#b7a4f9] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#8f81d6] transition-colors"
            onClick={onComplete}
          >
            Complete Workshop
          </button>
          <button
            className="bg-gray-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-600 transition-colors block w-full"
            onClick={() => {
              setCurrentScenario(0);
              setSelectedChoices([]);
              setShowAnalysis(false);
              setCompleted(false);
              setScore(0);
              setTotalPossible(0);
            }}
          >
            Retake Workshop
          </button>
        </div>
      </div>
    );
  }

  const scenario = consentScenarios[currentScenario];

  return (
    <div className="bg-[#f9f7ff] rounded-lg shadow p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold mb-2 text-[#8f81d6]">Consent Design Workshop</h3>
        <p className="text-sm text-gray-600 mb-2">
          Scenario {currentScenario + 1} of {consentScenarios.length}
        </p>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-[#8f81d6] h-2 rounded-full" 
            style={{ width: `${((currentScenario + 1) / consentScenarios.length) * 100}%` }}
          ></div>
        </div>
      </div>

      <div className="mb-6">
        <div className="bg-white border-l-4 border-[#8f81d6] p-4 rounded mb-4">
          <h4 className="font-bold mb-2">{scenario.title}</h4>
          <p className="text-sm text-gray-700 mb-3">{scenario.description}</p>
          
          <div className="bg-red-50 border-l-4 border-red-400 p-3 rounded mb-3">
            <h5 className="font-semibold text-red-800 mb-1">Current Consent Design (Problematic):</h5>
            <p className="text-sm text-red-700 italic">"{scenario.currentConsent}"</p>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-400 p-3 rounded">
            <h5 className="font-semibold text-blue-800 mb-1">Consent Principles to Apply:</h5>
            <div className="flex flex-wrap gap-1">
              {scenario.consentPrinciples.map(principle => (
                <span key={principle} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                  {principle}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mb-4">
          <h4 className="font-bold mb-2">Select the respectful consent design choices:</h4>
          <div className="space-y-2">
            {scenario.designChoices.map(choice => (
              <label key={choice.id} className="flex items-start space-x-3 cursor-pointer p-3 border rounded hover:bg-gray-50">
                <input
                  type="checkbox"
                  checked={selectedChoices.includes(choice.id)}
                  onChange={() => handleChoiceToggle(choice.id)}
                  className="mt-1 rounded border-gray-300 text-[#8f81d6] focus:ring-[#8f81d6]"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium">{choice.text}</span>
                    <span className={`text-xs px-2 py-1 rounded ${getCategoryColor(choice.category)}`}>
                      {choice.category}
                    </span>
                  </div>
                </div>
              </label>
            ))}
          </div>
        </div>
      </div>

      {!showAnalysis && (
        <button
          className="w-full px-6 py-3 rounded bg-[#b7a4f9] text-white font-semibold hover:bg-[#8f81d6] transition-colors"
          onClick={analyzeScenario}
        >
          Analyze Consent Design
        </button>
      )}

      {showAnalysis && (
        <div className="mb-6">
          <div className="bg-white border-l-4 border-[#8f81d6] p-4 rounded mb-4">
            <h4 className="font-bold mb-2">Consent Analysis:</h4>
            <p className="text-sm text-gray-700 mb-3">{scenario.explanation}</p>
          </div>

          <div className="mb-4">
            <h4 className="font-bold mb-2">Consent Design Choices:</h4>
            <div className="space-y-2">
              {scenario.designChoices.map(choice => (
                <div 
                  key={choice.id}
                  className={`p-3 rounded border ${
                    choice.isRespectful
                      ? selectedChoices.includes(choice.id)
                        ? 'bg-green-50 border-green-200'
                        : 'bg-yellow-50 border-yellow-200'
                      : selectedChoices.includes(choice.id)
                        ? 'bg-red-50 border-red-200'
                        : 'bg-gray-50 border-gray-200'
                  }`}
                >
                  <div className="flex items-start justify-between mb-1">
                    <span className="text-sm font-medium">{choice.text}</span>
                    <div className="flex items-center space-x-2">
                      <span className={`text-xs px-2 py-1 rounded ${getCategoryColor(choice.category)}`}>
                        {choice.category}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded ${
                        choice.isRespectful
                          ? selectedChoices.includes(choice.id)
                            ? 'bg-green-100 text-green-800'
                            : 'bg-yellow-100 text-yellow-800'
                          : selectedChoices.includes(choice.id)
                            ? 'bg-red-100 text-red-800'
                            : 'bg-gray-100 text-gray-600'
                      }`}>
                        {choice.isRespectful ? 'Respectful' : 'Disrespectful'}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600">{choice.reasoning}</p>
                </div>
              ))}
            </div>
          </div>

          <button
            className="w-full px-6 py-3 rounded bg-[#b7a4f9] text-white font-semibold hover:bg-[#8f81d6] transition-colors"
            onClick={nextScenario}
          >
            {currentScenario === consentScenarios.length - 1 ? 'Complete Workshop' : 'Next Scenario'}
          </button>
        </div>
      )}
    </div>
  );
} 