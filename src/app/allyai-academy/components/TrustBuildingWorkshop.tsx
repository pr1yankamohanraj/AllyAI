import React, { useState } from 'react';

interface TrustScenario {
  id: number;
  title: string;
  description: string;
  currentSituation: string;
  trustPrinciples: string[];
  trustActions: TrustAction[];
  explanation: string;
}

interface TrustAction {
  id: string;
  text: string;
  buildsTrust: boolean;
  reasoning: string;
  category: 'Transparency' | 'Reliability' | 'Empathy' | 'Safety' | 'Consistency' | 'Autonomy';
}

const trustScenarios: TrustScenario[] = [
  {
    id: 1,
    title: "AI System Transparency",
    description: "Design how an AI system builds trust through transparency about its capabilities and limitations.",
    currentSituation: "The AI system presents itself as having perfect knowledge and never admits uncertainty or limitations.",
    trustPrinciples: ['Transparency', 'Honesty', 'Reliability', 'Safety'],
    trustActions: [
      {
        id: '1a',
        text: "Clearly explain what the AI can and cannot do, including its limitations",
        buildsTrust: true,
        reasoning: "Honest communication about capabilities and limitations builds trust by setting realistic expectations and showing integrity.",
        category: 'Transparency'
      },
      {
        id: '1b',
        text: "Admit when the AI doesn't know something and offer to find resources",
        buildsTrust: true,
        reasoning: "Acknowledging uncertainty shows honesty and reliability, while offering to help demonstrates commitment to support.",
        category: 'Reliability'
      },
      {
        id: '1c',
        text: "Pretend to have all the answers to appear more helpful",
        buildsTrust: false,
        reasoning: "Pretending to have all answers can lead to harmful advice and destroys trust when survivors discover the deception.",
        category: 'Transparency'
      },
      {
        id: '1d',
        text: "Provide clear information about data use and privacy protections",
        buildsTrust: true,
        reasoning: "Transparency about data practices builds trust by showing respect for survivors' privacy and autonomy.",
        category: 'Safety'
      }
    ],
    explanation: "Trust in AI systems requires transparency about capabilities, honest acknowledgment of limitations, and clear communication about data practices."
  },
  {
    id: 2,
    title: "Consistent and Reliable Responses",
    description: "Design how an AI system maintains consistency and reliability in its interactions with survivors.",
    currentSituation: "The AI system gives different advice for the same situation depending on how the question is asked.",
    trustPrinciples: ['Consistency', 'Reliability', 'Predictability', 'Safety'],
    trustActions: [
      {
        id: '2a',
        text: "Provide consistent, evidence-based responses regardless of how questions are phrased",
        buildsTrust: true,
        reasoning: "Consistency in responses builds trust by creating predictable, reliable support that survivors can depend on.",
        category: 'Reliability'
      },
      {
        id: '2b',
        text: "Adapt responses based on the survivor's emotional state while maintaining core principles",
        buildsTrust: true,
        reasoning: "Emotional adaptation shows empathy while consistency in core principles maintains reliability and safety.",
        category: 'Consistency'
      },
      {
        id: '2c',
        text: "Give different advice based on the time of day or user's previous interactions",
        buildsTrust: false,
        reasoning: "Inconsistent advice based on irrelevant factors can confuse survivors and erode trust in the system's reliability.",
        category: 'Reliability'
      },
      {
        id: '2d',
        text: "Maintain consistent safety protocols and crisis response procedures",
        buildsTrust: true,
        reasoning: "Consistent safety protocols ensure survivors can trust the system to respond appropriately in crisis situations.",
        category: 'Safety'
      }
    ],
    explanation: "Trust requires consistent, reliable responses that survivors can depend on, while maintaining appropriate emotional sensitivity."
  },
  {
    id: 3,
    title: "Empathetic and Validating Communication",
    description: "Design how an AI system communicates empathy and validation to build trust with survivors.",
    currentSituation: "The AI system responds with clinical, detached language that doesn't acknowledge the survivor's feelings.",
    trustPrinciples: ['Empathy', 'Validation', 'Safety', 'Autonomy'],
    trustActions: [
      {
        id: '3a',
        text: "Acknowledge and validate the survivor's feelings and experiences",
        buildsTrust: true,
        reasoning: "Validation shows understanding and respect for the survivor's experience, building trust through emotional connection.",
        category: 'Empathy'
      },
      {
        id: '3b',
        text: "Use warm, supportive language that shows care and concern",
        buildsTrust: true,
        reasoning: "Warm, supportive communication creates a safe emotional environment that builds trust and reduces isolation.",
        category: 'Empathy'
      },
      {
        id: '3c',
        text: "Tell survivors how they should feel about their experiences",
        buildsTrust: false,
        reasoning: "Telling survivors how to feel invalidates their experience and can retraumatize them, destroying trust.",
        category: 'Autonomy'
      },
      {
        id: '3d',
        text: "Respect survivors' autonomy in how they choose to process their experiences",
        buildsTrust: true,
        reasoning: "Respecting autonomy builds trust by showing that the system values survivors' agency and self-determination.",
        category: 'Autonomy'
      }
    ],
    explanation: "Trust-building communication requires empathy, validation of experiences, and respect for survivors' autonomy and feelings."
  },
  {
    id: 4,
    title: "Safety and Privacy Protection",
    description: "Design how an AI system demonstrates commitment to survivor safety and privacy to build trust.",
    currentSituation: "The AI system collects extensive data without clear explanation of how it's protected or used.",
    trustPrinciples: ['Safety', 'Privacy', 'Transparency', 'Reliability'],
    trustActions: [
      {
        id: '4a',
        text: "Clearly explain privacy protections and data security measures",
        buildsTrust: true,
        reasoning: "Transparency about privacy protections builds trust by showing commitment to survivor safety and data security.",
        category: 'Safety'
      },
      {
        id: '4b',
        text: "Provide easy-to-use privacy controls and data deletion options",
        buildsTrust: true,
        reasoning: "Giving survivors control over their data builds trust by respecting their autonomy and privacy rights.",
        category: 'Privacy'
      },
      {
        id: '4c',
        text: "Collect all available data to provide better service",
        buildsTrust: false,
        reasoning: "Over-collection of data without clear purpose can violate privacy and destroy trust in the system's safety.",
        category: 'Privacy'
      },
      {
        id: '4d',
        text: "Implement strong security measures and regular privacy audits",
        buildsTrust: true,
        reasoning: "Demonstrating commitment to security through concrete measures builds trust in the system's reliability and safety.",
        category: 'Reliability'
      }
    ],
    explanation: "Trust in AI systems requires clear privacy protections, user control over data, and demonstrated commitment to security."
  },
  {
    id: 5,
    title: "Ongoing Trust Maintenance",
    description: "Design how an AI system maintains and strengthens trust over time through ongoing interactions.",
    currentSituation: "The AI system doesn't follow up on previous conversations or acknowledge ongoing relationships with survivors.",
    trustPrinciples: ['Consistency', 'Reliability', 'Empathy', 'Autonomy'],
    trustActions: [
      {
        id: '5a',
        text: "Remember previous interactions and acknowledge survivors' progress and growth",
        buildsTrust: true,
        reasoning: "Remembering and acknowledging progress shows care and builds trust through continuity and recognition of growth.",
        category: 'Empathy'
      },
      {
        id: '5b',
        text: "Provide consistent, reliable support across multiple interactions",
        buildsTrust: true,
        reasoning: "Consistent reliability over time strengthens trust by demonstrating ongoing commitment to survivor support.",
        category: 'Consistency'
      },
      {
        id: '5c',
        text: "Respect survivors' changing needs and preferences over time",
        buildsTrust: true,
        reasoning: "Adapting to changing needs while respecting autonomy builds trust by showing the system values survivors' growth and agency.",
        category: 'Autonomy'
      },
      {
        id: '5d',
        text: "Ignore previous conversations to treat each interaction as new",
        buildsTrust: false,
        reasoning: "Ignoring relationship history can make survivors feel unseen and unimportant, eroding trust in the system's care.",
        category: 'Reliability'
      }
    ],
    explanation: "Maintaining trust requires ongoing consistency, recognition of relationship history, and adaptation to survivors' changing needs."
  }
];

const trustCategories = [
  'Transparency',
  'Reliability',
  'Empathy',
  'Safety',
  'Consistency',
  'Autonomy'
];

export default function TrustBuildingWorkshop({ onComplete }: { onComplete?: () => void }) {
  const [currentScenario, setCurrentScenario] = useState(0);
  const [selectedActions, setSelectedActions] = useState<string[]>([]);
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [score, setScore] = useState(0);
  const [totalPossible, setTotalPossible] = useState(0);

  const handleActionToggle = (actionId: string) => {
    setSelectedActions(prev => 
      prev.includes(actionId) 
        ? prev.filter(id => id !== actionId)
        : [...prev, actionId]
    );
  };

  const analyzeScenario = () => {
    const scenario = trustScenarios[currentScenario];
    const trustBuildingActions = scenario.trustActions.filter(action => action.buildsTrust).map(action => action.id);
    const userActions = selectedActions;
    
    // Calculate score: correct trust-building actions minus incorrect ones
    const correctSelections = userActions.filter(actionId => trustBuildingActions.includes(actionId)).length;
    const incorrectSelections = userActions.filter(actionId => !trustBuildingActions.includes(actionId)).length;
    const missedTrustBuilding = trustBuildingActions.filter(actionId => !userActions.includes(actionId)).length;
    
    const scenarioScore = Math.max(0, correctSelections - incorrectSelections);
    
    setScore(prev => prev + scenarioScore);
    setTotalPossible(prev => prev + trustBuildingActions.length);
    setShowAnalysis(true);
  };

  const nextScenario = () => {
    if (currentScenario < trustScenarios.length - 1) {
      setCurrentScenario(prev => prev + 1);
      setSelectedActions([]);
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
      'Transparency': 'bg-blue-100 text-blue-800',
      'Reliability': 'bg-green-100 text-green-800',
      'Empathy': 'bg-purple-100 text-purple-800',
      'Safety': 'bg-red-100 text-red-800',
      'Consistency': 'bg-orange-100 text-orange-800',
      'Autonomy': 'bg-teal-100 text-teal-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  if (completed) {
    const performance = getPerformanceLevel();
    
    return (
      <div className="bg-[#f9f7ff] rounded-lg shadow p-6">
        <h3 className="text-xl font-bold mb-4 text-[#8f81d6]">Trust Building Workshop Complete!</h3>
        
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
          <h4 className="font-bold mb-2">Key Trust Building Principles:</h4>
          <ul className="list-disc ml-6 space-y-1">
            <li><strong>Transparency:</strong> Be honest about capabilities, limitations, and data practices</li>
            <li><strong>Reliability:</strong> Provide consistent, dependable support and responses</li>
            <li><strong>Empathy:</strong> Show understanding and validation of survivors' experiences</li>
            <li><strong>Safety:</strong> Prioritize survivor safety and privacy in all interactions</li>
            <li><strong>Consistency:</strong> Maintain predictable, stable behavior over time</li>
            <li><strong>Autonomy:</strong> Respect survivors' choices and self-determination</li>
          </ul>
        </div>

        <div className="mb-6">
          <h4 className="font-bold mb-2">Trust Building Best Practices:</h4>
          <ul className="list-disc ml-6 space-y-1">
            <li>Communicate clearly about what the AI can and cannot do</li>
            <li>Provide consistent, evidence-based responses</li>
            <li>Show empathy and validate survivors' experiences</li>
            <li>Demonstrate commitment to privacy and safety</li>
            <li>Respect survivors' autonomy and choices</li>
            <li>Maintain trust through ongoing reliable support</li>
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
              setSelectedActions([]);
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

  const scenario = trustScenarios[currentScenario];

  return (
    <div className="bg-[#f9f7ff] rounded-lg shadow p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold mb-2 text-[#8f81d6]">Trust Building Workshop</h3>
        <p className="text-sm text-gray-600 mb-2">
          Scenario {currentScenario + 1} of {trustScenarios.length}
        </p>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-[#8f81d6] h-2 rounded-full" 
            style={{ width: `${((currentScenario + 1) / trustScenarios.length) * 100}%` }}
          ></div>
        </div>
      </div>

      <div className="mb-6">
        <div className="bg-white border-l-4 border-[#8f81d6] p-4 rounded mb-4">
          <h4 className="font-bold mb-2">{scenario.title}</h4>
          <p className="text-sm text-gray-700 mb-3">{scenario.description}</p>
          
          <div className="bg-red-50 border-l-4 border-red-400 p-3 rounded mb-3">
            <h5 className="font-semibold text-red-800 mb-1">Current Situation (Trust Issue):</h5>
            <p className="text-sm text-red-700 italic">"{scenario.currentSituation}"</p>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-400 p-3 rounded">
            <h5 className="font-semibold text-blue-800 mb-1">Trust Principles to Apply:</h5>
            <div className="flex flex-wrap gap-1">
              {scenario.trustPrinciples.map(principle => (
                <span key={principle} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                  {principle}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mb-4">
          <h4 className="font-bold mb-2">Select the trust-building actions:</h4>
          <div className="space-y-2">
            {scenario.trustActions.map(action => (
              <label key={action.id} className="flex items-start space-x-3 cursor-pointer p-3 border rounded hover:bg-gray-50">
                <input
                  type="checkbox"
                  checked={selectedActions.includes(action.id)}
                  onChange={() => handleActionToggle(action.id)}
                  className="mt-1 rounded border-gray-300 text-[#8f81d6] focus:ring-[#8f81d6]"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium">{action.text}</span>
                    <span className={`text-xs px-2 py-1 rounded ${getCategoryColor(action.category)}`}>
                      {action.category}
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
          Analyze Trust Building
        </button>
      )}

      {showAnalysis && (
        <div className="mb-6">
          <div className="bg-white border-l-4 border-[#8f81d6] p-4 rounded mb-4">
            <h4 className="font-bold mb-2">Trust Analysis:</h4>
            <p className="text-sm text-gray-700 mb-3">{scenario.explanation}</p>
          </div>

          <div className="mb-4">
            <h4 className="font-bold mb-2">Trust Building Actions:</h4>
            <div className="space-y-2">
              {scenario.trustActions.map(action => (
                <div 
                  key={action.id}
                  className={`p-3 rounded border ${
                    action.buildsTrust
                      ? selectedActions.includes(action.id)
                        ? 'bg-green-50 border-green-200'
                        : 'bg-yellow-50 border-yellow-200'
                      : selectedActions.includes(action.id)
                        ? 'bg-red-50 border-red-200'
                        : 'bg-gray-50 border-gray-200'
                  }`}
                >
                  <div className="flex items-start justify-between mb-1">
                    <span className="text-sm font-medium">{action.text}</span>
                    <div className="flex items-center space-x-2">
                      <span className={`text-xs px-2 py-1 rounded ${getCategoryColor(action.category)}`}>
                        {action.category}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded ${
                        action.buildsTrust
                          ? selectedActions.includes(action.id)
                            ? 'bg-green-100 text-green-800'
                            : 'bg-yellow-100 text-yellow-800'
                          : selectedActions.includes(action.id)
                            ? 'bg-red-100 text-red-800'
                            : 'bg-gray-100 text-gray-600'
                      }`}>
                        {action.buildsTrust ? 'Builds Trust' : 'Erodes Trust'}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600">{action.reasoning}</p>
                </div>
              ))}
            </div>
          </div>

          <button
            className="w-full px-6 py-3 rounded bg-[#b7a4f9] text-white font-semibold hover:bg-[#8f81d6] transition-colors"
            onClick={nextScenario}
          >
            {currentScenario === trustScenarios.length - 1 ? 'Complete Workshop' : 'Next Scenario'}
          </button>
        </div>
      )}
    </div>
  );
} 