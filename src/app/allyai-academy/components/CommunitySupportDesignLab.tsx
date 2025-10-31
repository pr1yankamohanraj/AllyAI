import React, { useState } from 'react';

interface CommunityScenario {
  id: number;
  title: string;
  description: string;
  currentDesign: string;
  communityPrinciples: string[];
  designChoices: CommunityChoice[];
  explanation: string;
}

interface CommunityChoice {
  id: string;
  text: string;
  supportsCommunity: boolean;
  reasoning: string;
  category: 'Safety' | 'Inclusivity' | 'Moderation' | 'Connection' | 'Empowerment' | 'Accessibility';
}

const communityScenarios: CommunityScenario[] = [
  {
    id: 1,
    title: "Peer Support Forum Design",
    description: "Design an AI-moderated peer support forum where survivors can connect and share experiences.",
    currentDesign: "An open forum with no moderation where anyone can post anything without restrictions.",
    communityPrinciples: ['Safety', 'Inclusivity', 'Moderation', 'Connection'],
    designChoices: [
      {
        id: '1a',
        text: "Implement AI moderation that filters harmful content while preserving authentic survivor voices",
        supportsCommunity: true,
        reasoning: "AI moderation protects community safety while allowing genuine peer support and connection to flourish.",
        category: 'Moderation'
      },
      {
        id: '1b',
        text: "Create identity verification to ensure only 'real' survivors can participate",
        supportsCommunity: false,
        reasoning: "Identity verification can exclude survivors who can't or don't want to verify, limiting inclusivity and access.",
        category: 'Inclusivity'
      },
      {
        id: '1c',
        text: "Allow survivors to choose their own usernames and maintain anonymity",
        supportsCommunity: true,
        reasoning: "Anonymity protects survivors' privacy and safety while enabling authentic sharing and connection.",
        category: 'Safety'
      },
      {
        id: '1d',
        text: "Require all posts to be approved by human moderators before appearing",
        supportsCommunity: false,
        reasoning: "Pre-approval can create delays and barriers that prevent timely peer support and community building.",
        category: 'Connection'
      }
    ],
    explanation: "Community forums require balanced moderation that protects safety while enabling authentic peer connection and support."
  },
  {
    id: 2,
    title: "Matching and Connection System",
    description: "Design an AI system that helps survivors find and connect with supportive peers.",
    currentDesign: "Random matching without considering survivor preferences, needs, or safety concerns.",
    communityPrinciples: ['Safety', 'Connection', 'Inclusivity', 'Empowerment'],
    designChoices: [
      {
        id: '2a',
        text: "Allow survivors to specify their preferences for peer connections and support needs",
        supportsCommunity: true,
        reasoning: "Respecting survivor preferences empowers them to choose their own support network and connection style.",
        category: 'Empowerment'
      },
      {
        id: '2b',
        text: "Match survivors based on shared experiences and healing goals",
        supportsCommunity: true,
        reasoning: "Shared experiences create stronger connections and more meaningful peer support relationships.",
        category: 'Connection'
      },
      {
        id: '2c',
        text: "Force survivors to connect with random peers to expand their network",
        supportsCommunity: false,
        reasoning: "Forced connections can be uncomfortable and unsafe, violating survivor autonomy and potentially causing harm.",
        category: 'Safety'
      },
      {
        id: '2d',
        text: "Provide options for different types of connections (one-on-one, group, anonymous)",
        supportsCommunity: true,
        reasoning: "Multiple connection options ensure inclusivity and allow survivors to choose what feels safe and comfortable.",
        category: 'Inclusivity'
      }
    ],
    explanation: "Peer matching systems should respect survivor preferences, prioritize safety, and offer multiple connection options."
  },
  {
    id: 3,
    title: "Community Moderation and Safety",
    description: "Design AI systems that maintain community safety while fostering supportive peer relationships.",
    currentDesign: "No moderation or safety measures, allowing any content or behavior in the community.",
    communityPrinciples: ['Safety', 'Moderation', 'Inclusivity', 'Connection'],
    designChoices: [
      {
        id: '3a',
        text: "Use AI to detect and flag potentially harmful content while preserving survivor voices",
        supportsCommunity: true,
        reasoning: "AI moderation protects community safety while maintaining the authentic peer support environment.",
        category: 'Moderation'
      },
      {
        id: '3b',
        text: "Allow survivors to report harmful content and behavior with clear response protocols",
        supportsCommunity: true,
        reasoning: "Reporting systems empower survivors to help maintain community safety and hold each other accountable.",
        category: 'Safety'
      },
      {
        id: '3c',
        text: "Ban all discussion of certain topics to prevent triggering content",
        supportsCommunity: false,
        reasoning: "Overly restrictive content bans can prevent important peer support and healing discussions.",
        category: 'Inclusivity'
      },
      {
        id: '3d',
        text: "Provide clear community guidelines that prioritize survivor safety and support",
        supportsCommunity: true,
        reasoning: "Clear guidelines help create a safe, supportive environment where survivors can connect and heal.",
        category: 'Safety'
      }
    ],
    explanation: "Community safety requires balanced moderation that protects survivors while allowing meaningful peer support."
  },
  {
    id: 4,
    title: "Accessibility and Inclusion",
    description: "Design AI systems that ensure community support is accessible to all survivors.",
    currentDesign: "Text-only platform with no accessibility features or language support.",
    communityPrinciples: ['Accessibility', 'Inclusivity', 'Connection', 'Empowerment'],
    designChoices: [
      {
        id: '4a',
        text: "Provide multiple communication formats (text, voice, video) with accessibility features",
        supportsCommunity: true,
        reasoning: "Multiple formats ensure survivors with different abilities and preferences can participate in community support.",
        category: 'Accessibility'
      },
      {
        id: '4b',
        text: "Offer translation and language support for diverse survivor communities",
        supportsCommunity: true,
        reasoning: "Language support ensures survivors from different backgrounds can access peer support and community resources.",
        category: 'Inclusivity'
      },
      {
        id: '4c',
        text: "Require all users to use the same communication format for consistency",
        supportsCommunity: false,
        reasoning: "Forcing one format excludes survivors who need different accessibility options or communication styles.",
        category: 'Accessibility'
      },
      {
        id: '4d',
        text: "Create spaces for survivors with specific identities and experiences",
        supportsCommunity: true,
        reasoning: "Specific spaces allow survivors to find targeted support and connect with others who share their experiences.",
        category: 'Connection'
      }
    ],
    explanation: "Accessible community design ensures all survivors can participate in peer support regardless of abilities or background."
  },
  {
    id: 5,
    title: "Community Leadership and Empowerment",
    description: "Design AI systems that support survivor leadership and community self-governance.",
    currentDesign: "Top-down control with no survivor input in community decisions or leadership.",
    communityPrinciples: ['Empowerment', 'Connection', 'Inclusivity', 'Safety'],
    designChoices: [
      {
        id: '5a',
        text: "Allow survivors to create and moderate their own support groups and spaces",
        supportsCommunity: true,
        reasoning: "Survivor-led spaces empower community members and create more authentic, responsive peer support.",
        category: 'Empowerment'
      },
      {
        id: '5b',
        text: "Provide tools for community decision-making and feedback collection",
        supportsCommunity: true,
        reasoning: "Community input ensures the platform serves survivor needs and creates ownership of the support space.",
        category: 'Connection'
      },
      {
        id: '5c',
        text: "Keep all control with platform administrators for consistency",
        supportsCommunity: false,
        reasoning: "Top-down control disempowers survivors and prevents community-driven support and leadership development.",
        category: 'Empowerment'
      },
      {
        id: '5d',
        text: "Recognize and support survivor leaders and peer mentors",
        supportsCommunity: true,
        reasoning: "Supporting survivor leaders builds community capacity and creates sustainable peer support networks.",
        category: 'Inclusivity'
      }
    ],
    explanation: "Community empowerment requires supporting survivor leadership and creating opportunities for self-governance."
  }
];

const communityCategories = [
  'Safety',
  'Inclusivity',
  'Moderation',
  'Connection',
  'Empowerment',
  'Accessibility'
];

export default function CommunitySupportDesignLab({ onComplete }: { onComplete?: () => void }) {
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
    const scenario = communityScenarios[currentScenario];
    const supportiveChoices = scenario.designChoices.filter(choice => choice.supportsCommunity).map(choice => choice.id);
    const userChoices = selectedChoices;
    
    // Calculate score: correct supportive choices minus incorrect ones
    const correctSelections = userChoices.filter(choiceId => supportiveChoices.includes(choiceId)).length;
    const incorrectSelections = userChoices.filter(choiceId => !supportiveChoices.includes(choiceId)).length;
    const missedSupportive = supportiveChoices.filter(choiceId => !userChoices.includes(choiceId)).length;
    
    const scenarioScore = Math.max(0, correctSelections - incorrectSelections);
    
    setScore(prev => prev + scenarioScore);
    setTotalPossible(prev => prev + supportiveChoices.length);
    setShowAnalysis(true);
  };

  const nextScenario = () => {
    if (currentScenario < communityScenarios.length - 1) {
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
      'Safety': 'bg-red-100 text-red-800',
      'Inclusivity': 'bg-blue-100 text-blue-800',
      'Moderation': 'bg-green-100 text-green-800',
      'Connection': 'bg-purple-100 text-purple-800',
      'Empowerment': 'bg-orange-100 text-orange-800',
      'Accessibility': 'bg-teal-100 text-teal-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  if (completed) {
    const performance = getPerformanceLevel();
    
    return (
      <div className="bg-[#f9f7ff] rounded-lg shadow p-6">
        <h3 className="text-xl font-bold mb-4 text-[#8f81d6]">Community Support Design Lab Complete!</h3>
        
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
          <h4 className="font-bold mb-2">Key Community Support Principles:</h4>
          <ul className="list-disc ml-6 space-y-1">
            <li><strong>Safety:</strong> Protect survivors from harm while enabling authentic connection</li>
            <li><strong>Inclusivity:</strong> Ensure all survivors can access and participate in community support</li>
            <li><strong>Moderation:</strong> Balance safety with authentic peer support and survivor voices</li>
            <li><strong>Connection:</strong> Facilitate meaningful peer relationships and support networks</li>
            <li><strong>Empowerment:</strong> Support survivor leadership and community self-governance</li>
            <li><strong>Accessibility:</strong> Provide multiple ways for survivors to participate and connect</li>
          </ul>
        </div>

        <div className="mb-6">
          <h4 className="font-bold mb-2">Community Design Best Practices:</h4>
          <ul className="list-disc ml-6 space-y-1">
            <li>Implement balanced moderation that protects without over-restricting</li>
            <li>Respect survivor preferences and autonomy in connections</li>
            <li>Provide multiple accessibility options and language support</li>
            <li>Support survivor leadership and community decision-making</li>
            <li>Create spaces for specific identities and experiences</li>
            <li>Enable authentic peer support while maintaining safety</li>
          </ul>
        </div>

        <div className="space-y-3">
          <button 
            className="bg-[#b7a4f9] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#8f81d6] transition-colors"
            onClick={onComplete}
          >
            Complete Lab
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
            Retake Lab
          </button>
        </div>
      </div>
    );
  }

  const scenario = communityScenarios[currentScenario];

  return (
    <div className="bg-[#f9f7ff] rounded-lg shadow p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold mb-2 text-[#8f81d6]">Community Support Design Lab</h3>
        <p className="text-sm text-gray-600 mb-2">
          Scenario {currentScenario + 1} of {communityScenarios.length}
        </p>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-[#8f81d6] h-2 rounded-full" 
            style={{ width: `${((currentScenario + 1) / communityScenarios.length) * 100}%` }}
          ></div>
        </div>
      </div>

      <div className="mb-6">
        <div className="bg-white border-l-4 border-[#8f81d6] p-4 rounded mb-4">
          <h4 className="font-bold mb-2">{scenario.title}</h4>
          <p className="text-sm text-gray-700 mb-3">{scenario.description}</p>
          
          <div className="bg-red-50 border-l-4 border-red-400 p-3 rounded mb-3">
            <h5 className="font-semibold text-red-800 mb-1">Current Design (Problematic):</h5>
            <p className="text-sm text-red-700 italic">"{scenario.currentDesign}"</p>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-400 p-3 rounded">
            <h5 className="font-semibold text-blue-800 mb-1">Community Principles to Apply:</h5>
            <div className="flex flex-wrap gap-1">
              {scenario.communityPrinciples.map(principle => (
                <span key={principle} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                  {principle}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mb-4">
          <h4 className="font-bold mb-2">Select the community-supportive design choices:</h4>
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
          Analyze Community Design
        </button>
      )}

      {showAnalysis && (
        <div className="mb-6">
          <div className="bg-white border-l-4 border-[#8f81d6] p-4 rounded mb-4">
            <h4 className="font-bold mb-2">Community Analysis:</h4>
            <p className="text-sm text-gray-700 mb-3">{scenario.explanation}</p>
          </div>

          <div className="mb-4">
            <h4 className="font-bold mb-2">Community Design Choices:</h4>
            <div className="space-y-2">
              {scenario.designChoices.map(choice => (
                <div 
                  key={choice.id}
                  className={`p-3 rounded border ${
                    choice.supportsCommunity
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
                        choice.supportsCommunity
                          ? selectedChoices.includes(choice.id)
                            ? 'bg-green-100 text-green-800'
                            : 'bg-yellow-100 text-yellow-800'
                          : selectedChoices.includes(choice.id)
                            ? 'bg-red-100 text-red-800'
                            : 'bg-gray-100 text-gray-600'
                      }`}>
                        {choice.supportsCommunity ? 'Supports Community' : 'Harms Community'}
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
            {currentScenario === communityScenarios.length - 1 ? 'Complete Lab' : 'Next Scenario'}
          </button>
        </div>
      )}
    </div>
  );
} 