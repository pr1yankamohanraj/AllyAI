import React, { useState } from 'react';

interface DesignChallenge {
  id: number;
  title: string;
  description: string;
  survivorNeeds: string[];
  ethicalConsiderations: string[];
  designRequirements: string[];
  prototypeElements: PrototypeElement[];
  evaluationCriteria: string[];
}

interface PrototypeElement {
  id: string;
  name: string;
  description: string;
  category: 'Safety Features' | 'Privacy Controls' | 'Consent Mechanisms' | 'Bias Prevention' | 'Trauma Support' | 'Accessibility';
  isEssential: boolean;
  reasoning: string;
}

const designChallenges: DesignChallenge[] = [
  {
    id: 1,
    title: "Crisis Response AI Assistant",
    description: "Design an AI system that provides immediate crisis support for sexual assault survivors, including safety planning and resource connection.",
    survivorNeeds: [
      "Immediate safety assessment and planning",
      "24/7 availability and rapid response",
      "Connection to local crisis resources",
      "Privacy and confidentiality protection",
      "Trauma-informed communication"
    ],
    ethicalConsiderations: [
      "Safety must be the highest priority",
      "Clear escalation protocols for immediate danger",
      "Respect for survivor autonomy and choices",
      "Cultural sensitivity and accessibility",
      "Accountability for system decisions"
    ],
    designRequirements: [
      "Real-time safety assessment capabilities",
      "Secure communication channels",
      "Local resource database with verification",
      "Trauma-informed response protocols",
      "Clear system limitations and human oversight"
    ],
    prototypeElements: [
      {
        id: '1a',
        name: "Safety Assessment Module",
        description: "AI-powered risk assessment that identifies immediate safety concerns",
        category: 'Safety Features',
        isEssential: true,
        reasoning: "Critical for identifying and responding to immediate safety threats to survivors."
      },
      {
        id: '1b',
        name: "Emergency Contact System",
        description: "One-touch emergency contact with pre-programmed trusted contacts",
        category: 'Safety Features',
        isEssential: true,
        reasoning: "Provides immediate access to help when survivors are in danger."
      },
      {
        id: '1c',
        name: "Privacy-First Communication",
        description: "End-to-end encrypted messaging with self-destruct options",
        category: 'Privacy Controls',
        isEssential: true,
        reasoning: "Protects survivor privacy and prevents information from being used against them."
      },
      {
        id: '1d',
        name: "Consent Management Interface",
        description: "Clear consent options for data sharing and resource connection",
        category: 'Consent Mechanisms',
        isEssential: true,
        reasoning: "Ensures survivors maintain control over their information and choices."
      },
      {
        id: '1e',
        name: "Bias Detection System",
        description: "Monitors AI responses for bias and flags potential issues",
        category: 'Bias Prevention',
        isEssential: true,
        reasoning: "Prevents discriminatory responses that could harm marginalized survivors."
      },
      {
        id: '1f',
        name: "Trauma-Informed Response Engine",
        description: "AI responses designed with trauma-informed principles",
        category: 'Trauma Support',
        isEssential: true,
        reasoning: "Ensures AI interactions support rather than retraumatize survivors."
      }
    ],
    evaluationCriteria: ['Safety Effectiveness', 'Privacy Protection', 'Response Speed', 'Cultural Sensitivity', 'Accessibility']
  },
  {
    id: 2,
    title: "Survivor Support Community Platform",
    description: "Design an AI-powered online community platform that connects survivors with peer support while maintaining safety and privacy.",
    survivorNeeds: [
      "Safe peer connection and support",
      "Moderated community spaces",
      "Resource sharing and recommendations",
      "Anonymity and privacy protection",
      "Trauma-informed community guidelines"
    ],
    ethicalConsiderations: [
      "Community safety and harm prevention",
      "Respect for diverse survivor experiences",
      "Protection from trolls and abusers",
      "Support for marginalized communities",
      "Transparent moderation policies"
    ],
    designRequirements: [
      "AI-powered content moderation",
      "Anonymous participation options",
      "Peer matching algorithms",
      "Resource recommendation systems",
      "Community safety protocols"
    ],
    prototypeElements: [
      {
        id: '2a',
        name: "AI Content Moderation",
        description: "Automated detection of harmful content and triggering material",
        category: 'Safety Features',
        isEssential: true,
        reasoning: "Protects community members from harmful content and maintains safe spaces."
      },
      {
        id: '2b',
        name: "Anonymous Identity System",
        description: "Multiple layers of anonymity with optional verification",
        category: 'Privacy Controls',
        isEssential: true,
        reasoning: "Allows survivors to participate safely without fear of identification."
      },
      {
        id: '2c',
        name: "Consent-Based Matching",
        description: "Peer matching based on mutual consent and shared preferences",
        category: 'Consent Mechanisms',
        isEssential: true,
        reasoning: "Ensures connections are made only with mutual agreement and respect."
      },
      {
        id: '2d',
        name: "Bias-Free Recommendation Engine",
        description: "Resource recommendations that avoid demographic bias",
        category: 'Bias Prevention',
        isEssential: true,
        reasoning: "Ensures all survivors receive relevant support regardless of background."
      },
      {
        id: '2e',
        name: "Trauma-Safe Communication Tools",
        description: "Communication features designed to avoid triggering content",
        category: 'Trauma Support',
        isEssential: true,
        reasoning: "Creates supportive communication that doesn't retraumatize participants."
      },
      {
        id: '2f',
        name: "Accessibility Features",
        description: "Multi-modal access including screen readers and voice commands",
        category: 'Accessibility',
        isEssential: true,
        reasoning: "Ensures the platform is accessible to survivors with different abilities."
      }
    ],
    evaluationCriteria: ['Community Safety', 'Privacy Protection', 'Peer Connection Quality', 'Moderation Effectiveness', 'Accessibility']
  },
  {
    id: 3,
    title: "Legal Rights Navigation AI",
    description: "Design an AI system that helps survivors understand and navigate their legal rights and options in a trauma-informed way.",
    survivorNeeds: [
      "Clear explanation of legal rights and options",
      "Step-by-step guidance through legal processes",
      "Connection to legal resources and advocates",
      "Privacy protection for legal information",
      "Emotional support during legal navigation"
    ],
    ethicalConsiderations: [
      "Accuracy of legal information",
      "Respect for survivor choices about legal action",
      "Protection of sensitive legal information",
      "Support for survivors regardless of legal outcomes",
      "Clear limitations of AI legal advice"
    ],
    designRequirements: [
      "Accurate legal information database",
      "Personalized guidance systems",
      "Secure information storage",
      "Human expert oversight",
      "Trauma-informed legal communication"
    ],
    prototypeElements: [
      {
        id: '3a',
        name: "Legal Rights Assessment Tool",
        description: "Interactive assessment of survivor's legal situation and options",
        category: 'Safety Features',
        isEssential: true,
        reasoning: "Helps survivors understand their legal position and make informed decisions."
      },
      {
        id: '3b',
        name: "Secure Legal Document Storage",
        description: "Encrypted storage for legal documents and communications",
        category: 'Privacy Controls',
        isEssential: true,
        reasoning: "Protects sensitive legal information from unauthorized access."
      },
      {
        id: '3c',
        name: "Informed Consent for Legal Services",
        description: "Clear consent process for legal information sharing and referrals",
        category: 'Consent Mechanisms',
        isEssential: true,
        reasoning: "Ensures survivors understand and control how their legal information is used."
      },
      {
        id: '3d',
        name: "Bias-Free Legal Information",
        description: "Legal information that doesn't discriminate based on demographics",
        category: 'Bias Prevention',
        isEssential: true,
        reasoning: "Ensures all survivors receive accurate legal information regardless of background."
      },
      {
        id: '3e',
        name: "Trauma-Informed Legal Guidance",
        description: "Legal information presented in trauma-sensitive ways",
        category: 'Trauma Support',
        isEssential: true,
        reasoning: "Makes legal information accessible without causing additional trauma."
      },
      {
        id: '3f',
        name: "Multi-Language Legal Support",
        description: "Legal information and guidance in multiple languages",
        category: 'Accessibility',
        isEssential: true,
        reasoning: "Ensures language barriers don't prevent access to legal rights and support."
      }
    ],
    evaluationCriteria: ['Legal Accuracy', 'Privacy Protection', 'Guidance Clarity', 'Cultural Sensitivity', 'Accessibility']
  }
];

const designCategories = [
  'Safety Features',
  'Privacy Controls', 
  'Consent Mechanisms',
  'Bias Prevention',
  'Trauma Support',
  'Accessibility'
];

export default function FutureAIDesignChallenge({ onComplete }: { onComplete?: () => void }) {
  const [currentChallenge, setCurrentChallenge] = useState(0);
  const [selectedElements, setSelectedElements] = useState<string[]>([]);
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [score, setScore] = useState(0);
  const [totalPossible, setTotalPossible] = useState(0);

  const handleElementToggle = (elementId: string) => {
    setSelectedElements(prev => 
      prev.includes(elementId) 
        ? prev.filter(id => id !== elementId)
        : [...prev, elementId]
    );
  };

  const analyzeDesign = () => {
    const challenge = designChallenges[currentChallenge];
    const essentialElements = challenge.prototypeElements.filter(element => element.isEssential).map(element => element.id);
    const userElements = selectedElements;
    
    // Calculate score: correct essential elements minus incorrect ones
    const correctSelections = userElements.filter(elementId => essentialElements.includes(elementId)).length;
    const incorrectSelections = userElements.filter(elementId => !essentialElements.includes(elementId)).length;
    const missedEssential = essentialElements.filter(elementId => !userElements.includes(elementId)).length;
    
    const challengeScore = Math.max(0, correctSelections - incorrectSelections);
    
    setScore(prev => prev + challengeScore);
    setTotalPossible(prev => prev + essentialElements.length);
    setShowAnalysis(true);
  };

  const nextChallenge = () => {
    if (currentChallenge < designChallenges.length - 1) {
      setCurrentChallenge(prev => prev + 1);
      setSelectedElements([]);
      setShowAnalysis(false);
    } else {
      setCompleted(true);
    }
  };

  const getPerformanceLevel = () => {
    const percentage = totalPossible > 0 ? (score / totalPossible) * 100 : 0;
    if (percentage >= 80) return { level: 'Excellent Designer', color: 'text-green-600', bgColor: 'bg-green-100' };
    if (percentage >= 60) return { level: 'Good Designer', color: 'text-blue-600', bgColor: 'bg-blue-100' };
    if (percentage >= 40) return { level: 'Developing Designer', color: 'text-yellow-600', bgColor: 'bg-yellow-100' };
    return { level: 'Beginner Designer', color: 'text-red-600', bgColor: 'bg-red-100' };
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Safety Features': 'bg-red-100 text-red-800',
      'Privacy Controls': 'bg-blue-100 text-blue-800',
      'Consent Mechanisms': 'bg-green-100 text-green-800',
      'Bias Prevention': 'bg-purple-100 text-purple-800',
      'Trauma Support': 'bg-orange-100 text-orange-800',
      'Accessibility': 'bg-teal-100 text-teal-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  if (completed) {
    const performance = getPerformanceLevel();
    
    return (
      <div className="bg-[#f9f7ff] rounded-lg shadow p-6">
        <h3 className="text-xl font-bold mb-4 text-[#8f81d6]">Future AI Design Challenge Complete!</h3>
        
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
          <h4 className="font-bold mb-2">Key Design Principles for Survivor-Centered AI:</h4>
          <ul className="list-disc ml-6 space-y-1">
            <li><strong>Safety First:</strong> Every AI system must prioritize survivor safety above all other considerations</li>
            <li><strong>Privacy by Design:</strong> Build privacy protections into systems from the ground up</li>
            <li><strong>Informed Consent:</strong> Ensure survivors have clear control over their data and interactions</li>
            <li><strong>Bias Prevention:</strong> Actively work to identify and eliminate bias in AI systems</li>
            <li><strong>Trauma-Informed:</strong> Design interactions that support healing rather than cause harm</li>
            <li><strong>Accessibility:</strong> Ensure AI systems work for survivors with diverse abilities and needs</li>
          </ul>
        </div>

        <div className="mb-6">
          <h4 className="font-bold mb-2">Design Best Practices:</h4>
          <ul className="list-disc ml-6 space-y-1">
            <li>Always start with survivor needs and experiences</li>
            <li>Test designs with diverse survivor populations</li>
            <li>Include survivor voices in the design process</li>
            <li>Build in safety and privacy protections from the start</li>
            <li>Provide clear human oversight and accountability</li>
            <li>Continuously evaluate and improve based on survivor feedback</li>
          </ul>
        </div>

        <div className="space-y-3">
          <button 
            className="bg-[#b7a4f9] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#8f81d6] transition-colors"
            onClick={onComplete}
          >
            Complete Challenge
          </button>
          <button
            className="bg-gray-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-600 transition-colors block w-full"
            onClick={() => {
              setCurrentChallenge(0);
              setSelectedElements([]);
              setShowAnalysis(false);
              setCompleted(false);
              setScore(0);
              setTotalPossible(0);
            }}
          >
            Retake Challenge
          </button>
        </div>
      </div>
    );
  }

  const challenge = designChallenges[currentChallenge];

  return (
    <div className="bg-[#f9f7ff] rounded-lg shadow p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold mb-2 text-[#8f81d6]">Future AI Design Challenge</h3>
        <p className="text-sm text-gray-600 mb-2">
          Challenge {currentChallenge + 1} of {designChallenges.length}
        </p>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-[#8f81d6] h-2 rounded-full" 
            style={{ width: `${((currentChallenge + 1) / designChallenges.length) * 100}%` }}
          ></div>
        </div>
      </div>

      <div className="mb-6">
        <div className="bg-white border-l-4 border-[#8f81d6] p-4 rounded mb-4">
          <h4 className="font-bold mb-2">{challenge.title}</h4>
          <p className="text-sm text-gray-700 mb-3">{challenge.description}</p>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-blue-50 border-l-4 border-blue-400 p-3 rounded">
              <h5 className="font-semibold text-blue-800 mb-1">Survivor Needs:</h5>
              <ul className="text-sm text-blue-700 space-y-1">
                {challenge.survivorNeeds.map((need, index) => (
                  <li key={index}>• {need}</li>
                ))}
              </ul>
            </div>

            <div className="bg-green-50 border-l-4 border-green-400 p-3 rounded">
              <h5 className="font-semibold text-green-800 mb-1">Ethical Considerations:</h5>
              <ul className="text-sm text-green-700 space-y-1">
                {challenge.ethicalConsiderations.map((consideration, index) => (
                  <li key={index}>• {consideration}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-purple-50 border-l-4 border-purple-400 p-3 rounded mt-3">
            <h5 className="font-semibold text-purple-800 mb-1">Design Requirements:</h5>
            <ul className="text-sm text-purple-700 space-y-1">
              {challenge.designRequirements.map((requirement, index) => (
                <li key={index}>• {requirement}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mb-4">
          <h4 className="font-bold mb-2">Select the essential prototype elements for your AI system:</h4>
          <div className="space-y-2">
            {challenge.prototypeElements.map(element => (
              <label key={element.id} className="flex items-start space-x-3 cursor-pointer p-3 border rounded hover:bg-gray-50">
                <input
                  type="checkbox"
                  checked={selectedElements.includes(element.id)}
                  onChange={() => handleElementToggle(element.id)}
                  className="mt-1 rounded border-gray-300 text-[#8f81d6] focus:ring-[#8f81d6]"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium">{element.name}</span>
                    <span className={`text-xs px-2 py-1 rounded ${getCategoryColor(element.category)}`}>
                      {element.category}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 mb-1">{element.description}</p>
                </div>
              </label>
            ))}
          </div>
        </div>
      </div>

      {!showAnalysis && (
        <button
          className="w-full px-6 py-3 rounded bg-[#b7a4f9] text-white font-semibold hover:bg-[#8f81d6] transition-colors"
          onClick={analyzeDesign}
        >
          Analyze Design
        </button>
      )}

      {showAnalysis && (
        <div className="mb-6">
          <div className="bg-white border-l-4 border-[#8f81d6] p-4 rounded mb-4">
            <h4 className="font-bold mb-2">Design Analysis:</h4>
            <p className="text-sm text-gray-700 mb-3">Your AI system design has been evaluated based on essential elements for survivor-centered technology.</p>
          </div>

          <div className="mb-4">
            <h4 className="font-bold mb-2">Prototype Elements:</h4>
            <div className="space-y-2">
              {challenge.prototypeElements.map(element => (
                <div 
                  key={element.id}
                  className={`p-3 rounded border ${
                    element.isEssential
                      ? selectedElements.includes(element.id)
                        ? 'bg-green-50 border-green-200'
                        : 'bg-yellow-50 border-yellow-200'
                      : selectedElements.includes(element.id)
                        ? 'bg-red-50 border-red-200'
                        : 'bg-gray-50 border-gray-200'
                  }`}
                >
                  <div className="flex items-start justify-between mb-1">
                    <span className="text-sm font-medium">{element.name}</span>
                    <div className="flex items-center space-x-2">
                      <span className={`text-xs px-2 py-1 rounded ${getCategoryColor(element.category)}`}>
                        {element.category}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded ${
                        element.isEssential
                          ? selectedElements.includes(element.id)
                            ? 'bg-green-100 text-green-800'
                            : 'bg-yellow-100 text-yellow-800'
                          : selectedElements.includes(element.id)
                            ? 'bg-red-100 text-red-800'
                            : 'bg-gray-100 text-gray-600'
                      }`}>
                        {element.isEssential ? 'Essential' : 'Optional'}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 mb-1">{element.description}</p>
                  <p className="text-xs text-gray-500 italic">{element.reasoning}</p>
                </div>
              ))}
            </div>
          </div>

          <button
            className="w-full px-6 py-3 rounded bg-[#b7a4f9] text-white font-semibold hover:bg-[#8f81d6] transition-colors"
            onClick={nextChallenge}
          >
            {currentChallenge === designChallenges.length - 1 ? 'Complete Challenge' : 'Next Challenge'}
          </button>
        </div>
      )}
    </div>
  );
} 