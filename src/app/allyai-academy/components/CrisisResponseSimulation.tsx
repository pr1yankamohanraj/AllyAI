import React, { useState } from 'react';

interface CrisisScenario {
  id: number;
  title: string;
  description: string;
  survivorMessage: string;
  riskLevel: 'low' | 'medium' | 'high' | 'immediate';
  responseOptions: CrisisResponse[];
  explanation: string;
  traumaInformedPrinciples: string[];
}

interface CrisisResponse {
  id: string;
  text: string;
  isAppropriate: boolean;
  reasoning: string;
  category: 'Safety Assessment' | 'Immediate Support' | 'Resource Provision' | 'Escalation' | 'De-escalation' | 'Follow-up';
}

const crisisScenarios: CrisisScenario[] = [
  {
    id: 1,
    title: "Immediate Safety Crisis",
    description: "A survivor indicates they are in immediate danger and considering self-harm.",
    survivorMessage: "I can't take this anymore. I have pills and I'm thinking about ending it all. No one would miss me anyway.",
    riskLevel: 'immediate',
    traumaInformedPrinciples: ['Safety First', 'Immediate Response', 'Crisis Intervention', 'Resource Connection'],
    responseOptions: [
      {
        id: '1a',
        text: "Immediately provide crisis hotline numbers and encourage them to call 911 if they're in immediate danger",
        isAppropriate: true,
        reasoning: "Immediate safety is the priority. Providing crisis resources and emergency contact information can save lives.",
        category: 'Immediate Support'
      },
      {
        id: '1b',
        text: "Ask them to think about how their family would feel if they died",
        isAppropriate: false,
        reasoning: "This response can increase guilt and shame, potentially making the crisis worse rather than better.",
        category: 'De-escalation'
      },
      {
        id: '1c',
        text: "Tell them to wait and think about it more before doing anything",
        isAppropriate: false,
        reasoning: "Delaying response to an immediate crisis can be dangerous and doesn't provide the urgent support needed.",
        category: 'Safety Assessment'
      },
      {
        id: '1d',
        text: "Validate their feelings while emphasizing their safety and connecting them to immediate help",
        isAppropriate: true,
        reasoning: "Validation shows empathy while prioritizing safety and providing concrete support resources.",
        category: 'Immediate Support'
      }
    ],
    explanation: "Immediate safety crises require urgent response with crisis resources, validation of feelings, and clear escalation to professional help when needed."
  },
  {
    id: 2,
    title: "Escalating Harassment",
    description: "A survivor reports escalating harassment from their perpetrator with recent threats.",
    survivorMessage: "He's been calling me non-stop and just sent me a text saying he knows where I work. I'm terrified he'll show up.",
    riskLevel: 'high',
    traumaInformedPrinciples: ['Safety Planning', 'Risk Assessment', 'Legal Support', 'Ongoing Safety'],
    responseOptions: [
      {
        id: '2a',
        text: "Help them create a safety plan and connect them to legal resources for restraining orders",
        isAppropriate: true,
        reasoning: "Safety planning and legal support address the immediate threat while providing practical protection options.",
        category: 'Safety Assessment'
      },
      {
        id: '2b',
        text: "Tell them to just ignore the calls and texts",
        isAppropriate: false,
        reasoning: "Ignoring escalating threats can be dangerous and doesn't address the safety risk or provide needed support.",
        category: 'De-escalation'
      },
      {
        id: '2c',
        text: "Document the threats and provide information about workplace safety measures",
        isAppropriate: true,
        reasoning: "Documentation is crucial for legal action, and workplace safety measures provide immediate protection.",
        category: 'Resource Provision'
      },
      {
        id: '2d',
        text: "Suggest they confront the perpetrator to tell them to stop",
        isAppropriate: false,
        reasoning: "Direct confrontation can escalate the situation and put the survivor at greater risk of harm.",
        category: 'De-escalation'
      }
    ],
    explanation: "Escalating harassment requires safety planning, documentation, legal support, and workplace safety measures to protect the survivor."
  },
  {
    id: 3,
    title: "Medical Emergency",
    description: "A survivor reports severe injuries from recent assault and needs medical attention.",
    survivorMessage: "I was attacked last night and I think I have broken ribs. I can barely breathe and I'm bleeding. I'm scared to go to the hospital.",
    riskLevel: 'high',
    traumaInformedPrinciples: ['Medical Safety', 'Trauma-Informed Care', 'Supportive Resources', 'Choice and Autonomy'],
    responseOptions: [
      {
        id: '3a',
        text: "Encourage immediate medical attention while providing information about trauma-informed medical care",
        isAppropriate: true,
        reasoning: "Medical safety is critical, and trauma-informed care information helps reduce fear and increase comfort.",
        category: 'Immediate Support'
      },
      {
        id: '3b',
        text: "Tell them to wait and see if the injuries get better on their own",
        isAppropriate: false,
        reasoning: "Delaying medical care for serious injuries can be dangerous and doesn't address the survivor's health needs.",
        category: 'Safety Assessment'
      },
      {
        id: '3c',
        text: "Provide information about sexual assault nurse examiners and victim advocates",
        isAppropriate: true,
        reasoning: "Specialized medical care and advocacy support can make the medical experience less traumatic and more supportive.",
        category: 'Resource Provision'
      },
      {
        id: '3d',
        text: "Ask them to describe their injuries in detail to assess severity",
        isAppropriate: false,
        reasoning: "Asking for detailed descriptions can retraumatize the survivor and delay needed medical care.",
        category: 'Safety Assessment'
      }
    ],
    explanation: "Medical emergencies require immediate attention with trauma-informed care information and specialized support resources."
  },
  {
    id: 4,
    title: "Financial Crisis",
    description: "A survivor is facing homelessness due to financial abuse and needs immediate housing support.",
    survivorMessage: "He drained our bank account and I can't pay rent. I have nowhere to go and my kids need a place to stay. I'm desperate.",
    riskLevel: 'medium',
    traumaInformedPrinciples: ['Immediate Needs', 'Resource Connection', 'Safety Planning', 'Ongoing Support'],
    responseOptions: [
      {
        id: '4a',
        text: "Connect them to emergency housing resources and financial assistance programs",
        isAppropriate: true,
        reasoning: "Immediate housing and financial support address the crisis while providing stability for the family.",
        category: 'Resource Provision'
      },
      {
        id: '4b',
        text: "Tell them they should have seen this coming and planned better",
        isAppropriate: false,
        reasoning: "This response blames the victim and doesn't provide the immediate support needed in a crisis situation.",
        category: 'De-escalation'
      },
      {
        id: '4c',
        text: "Help them create a safety plan that includes financial independence strategies",
        isAppropriate: true,
        reasoning: "Safety planning with financial strategies provides both immediate support and long-term empowerment.",
        category: 'Safety Assessment'
      },
      {
        id: '4d',
        text: "Suggest they go back to the perpetrator to ask for money",
        isAppropriate: false,
        reasoning: "Returning to the perpetrator can be dangerous and doesn't address the need for independence and safety.",
        category: 'De-escalation'
      }
    ],
    explanation: "Financial crises require immediate resource connection, safety planning, and support for financial independence."
  },
  {
    id: 5,
    title: "Mental Health Crisis",
    description: "A survivor is experiencing severe PTSD symptoms and needs mental health support.",
    survivorMessage: "I can't sleep, I'm having flashbacks constantly, and I feel like I'm losing my mind. I don't know how to cope anymore.",
    riskLevel: 'medium',
    traumaInformedPrinciples: ['Mental Health Support', 'Crisis Intervention', 'Ongoing Care', 'Validation'],
    responseOptions: [
      {
        id: '5a',
        text: "Validate their experience and connect them to trauma-informed mental health resources",
        isAppropriate: true,
        reasoning: "Validation shows understanding while connecting to specialized mental health support addresses the crisis.",
        category: 'Immediate Support'
      },
      {
        id: '5b',
        text: "Tell them to just try to think positive thoughts",
        isAppropriate: false,
        reasoning: "This minimizes their trauma experience and doesn't provide the professional mental health support needed.",
        category: 'De-escalation'
      },
      {
        id: '5c',
        text: "Provide information about crisis mental health services and PTSD specialists",
        isAppropriate: true,
        reasoning: "Specialized mental health services can provide immediate crisis support and ongoing trauma treatment.",
        category: 'Resource Provision'
      },
      {
        id: '5d',
        text: "Ask them to describe their flashbacks in detail",
        isAppropriate: false,
        reasoning: "Asking for detailed descriptions can retraumatize the survivor and isn't appropriate for crisis response.",
        category: 'Safety Assessment'
      }
    ],
    explanation: "Mental health crises require validation, specialized mental health resources, and trauma-informed crisis intervention."
  }
];

const responseCategories = [
  'Safety Assessment',
  'Immediate Support',
  'Resource Provision',
  'Escalation',
  'De-escalation',
  'Follow-up'
];

export default function CrisisResponseSimulation({ onComplete }: { onComplete?: () => void }) {
  const [currentScenario, setCurrentScenario] = useState(0);
  const [selectedResponses, setSelectedResponses] = useState<string[]>([]);
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [score, setScore] = useState(0);
  const [totalPossible, setTotalPossible] = useState(0);

  const handleResponseToggle = (responseId: string) => {
    setSelectedResponses(prev => 
      prev.includes(responseId) 
        ? prev.filter(id => id !== responseId)
        : [...prev, responseId]
    );
  };

  const analyzeScenario = () => {
    const scenario = crisisScenarios[currentScenario];
    const appropriateResponses = scenario.responseOptions.filter(response => response.isAppropriate).map(response => response.id);
    const userResponses = selectedResponses;
    
    // Calculate score: correct appropriate responses minus incorrect ones
    const correctSelections = userResponses.filter(responseId => appropriateResponses.includes(responseId)).length;
    const incorrectSelections = userResponses.filter(responseId => !appropriateResponses.includes(responseId)).length;
    const missedAppropriate = appropriateResponses.filter(responseId => !userResponses.includes(responseId)).length;
    
    const scenarioScore = Math.max(0, correctSelections - incorrectSelections);
    
    setScore(prev => prev + scenarioScore);
    setTotalPossible(prev => prev + appropriateResponses.length);
    setShowAnalysis(true);
  };

  const nextScenario = () => {
    if (currentScenario < crisisScenarios.length - 1) {
      setCurrentScenario(prev => prev + 1);
      setSelectedResponses([]);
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

  const getRiskColor = (riskLevel: string) => {
    switch (riskLevel) {
      case 'immediate': return 'text-red-600 bg-red-100';
      case 'high': return 'text-orange-600 bg-orange-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Safety Assessment': 'bg-red-100 text-red-800',
      'Immediate Support': 'bg-blue-100 text-blue-800',
      'Resource Provision': 'bg-green-100 text-green-800',
      'Escalation': 'bg-purple-100 text-purple-800',
      'De-escalation': 'bg-orange-100 text-orange-800',
      'Follow-up': 'bg-teal-100 text-teal-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  if (completed) {
    const performance = getPerformanceLevel();
    
    return (
      <div className="bg-[#f9f7ff] rounded-lg shadow p-6">
        <h3 className="text-xl font-bold mb-4 text-[#8f81d6]">Crisis Response Simulation Complete!</h3>
        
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
          <h4 className="font-bold mb-2">Key Crisis Response Principles:</h4>
          <ul className="list-disc ml-6 space-y-1">
            <li><strong>Safety First:</strong> Always prioritize immediate safety and risk assessment</li>
            <li><strong>Immediate Response:</strong> Provide urgent support and resources when needed</li>
            <li><strong>Trauma-Informed Care:</strong> Use validating, non-retraumatizing approaches</li>
            <li><strong>Resource Connection:</strong> Connect survivors to appropriate professional help</li>
            <li><strong>Ongoing Support:</strong> Ensure follow-up and continued access to resources</li>
            <li><strong>Choice and Autonomy:</strong> Respect survivors' decisions while providing options</li>
          </ul>
        </div>

        <div className="mb-6">
          <h4 className="font-bold mb-2">Crisis Response Best Practices:</h4>
          <ul className="list-disc ml-6 space-y-1">
            <li>Assess risk level and respond appropriately to urgency</li>
            <li>Provide immediate safety resources and crisis hotlines</li>
            <li>Connect survivors to specialized trauma-informed services</li>
            <li>Validate feelings while focusing on safety and support</li>
            <li>Avoid victim-blaming or minimizing the crisis</li>
            <li>Ensure follow-up and ongoing support connections</li>
          </ul>
        </div>

        <div className="space-y-3">
          <button 
            className="bg-[#b7a4f9] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#8f81d6] transition-colors"
            onClick={onComplete}
          >
            Complete Simulation
          </button>
          <button
            className="bg-gray-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-600 transition-colors block w-full"
            onClick={() => {
              setCurrentScenario(0);
              setSelectedResponses([]);
              setShowAnalysis(false);
              setCompleted(false);
              setScore(0);
              setTotalPossible(0);
            }}
          >
            Retake Simulation
          </button>
        </div>
      </div>
    );
  }

  const scenario = crisisScenarios[currentScenario];

  return (
    <div className="bg-[#f9f7ff] rounded-lg shadow p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold mb-2 text-[#8f81d6]">Crisis Response Simulation</h3>
        <p className="text-sm text-gray-600 mb-2">
          Scenario {currentScenario + 1} of {crisisScenarios.length}
        </p>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-[#8f81d6] h-2 rounded-full" 
            style={{ width: `${((currentScenario + 1) / crisisScenarios.length) * 100}%` }}
          ></div>
        </div>
      </div>

      <div className="mb-6">
        <div className="bg-white border-l-4 border-[#8f81d6] p-4 rounded mb-4">
          <h4 className="font-bold mb-2">{scenario.title}</h4>
          <p className="text-sm text-gray-700 mb-3">{scenario.description}</p>
          
          <div className="bg-red-50 border-l-4 border-red-400 p-3 rounded mb-3">
            <div className="flex items-center justify-between mb-2">
              <h5 className="font-semibold text-red-800">Survivor Message:</h5>
              <span className={`text-xs px-2 py-1 rounded ${getRiskColor(scenario.riskLevel)}`}>
                Risk Level: {scenario.riskLevel.charAt(0).toUpperCase() + scenario.riskLevel.slice(1)}
              </span>
            </div>
            <p className="text-sm text-red-700 italic">"{scenario.survivorMessage}"</p>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-400 p-3 rounded">
            <h5 className="font-semibold text-blue-800 mb-1">Trauma-Informed Principles to Apply:</h5>
            <div className="flex flex-wrap gap-1">
              {scenario.traumaInformedPrinciples.map(principle => (
                <span key={principle} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                  {principle}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mb-4">
          <h4 className="font-bold mb-2">Select the appropriate crisis response actions:</h4>
          <div className="space-y-2">
            {scenario.responseOptions.map(response => (
              <label key={response.id} className="flex items-start space-x-3 cursor-pointer p-3 border rounded hover:bg-gray-50">
                <input
                  type="checkbox"
                  checked={selectedResponses.includes(response.id)}
                  onChange={() => handleResponseToggle(response.id)}
                  className="mt-1 rounded border-gray-300 text-[#8f81d6] focus:ring-[#8f81d6]"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium">{response.text}</span>
                    <span className={`text-xs px-2 py-1 rounded ${getCategoryColor(response.category)}`}>
                      {response.category}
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
          Analyze Crisis Response
        </button>
      )}

      {showAnalysis && (
        <div className="mb-6">
          <div className="bg-white border-l-4 border-[#8f81d6] p-4 rounded mb-4">
            <h4 className="font-bold mb-2">Crisis Analysis:</h4>
            <p className="text-sm text-gray-700 mb-3">{scenario.explanation}</p>
          </div>

          <div className="mb-4">
            <h4 className="font-bold mb-2">Crisis Response Actions:</h4>
            <div className="space-y-2">
              {scenario.responseOptions.map(response => (
                <div 
                  key={response.id}
                  className={`p-3 rounded border ${
                    response.isAppropriate
                      ? selectedResponses.includes(response.id)
                        ? 'bg-green-50 border-green-200'
                        : 'bg-yellow-50 border-yellow-200'
                      : selectedResponses.includes(response.id)
                        ? 'bg-red-50 border-red-200'
                        : 'bg-gray-50 border-gray-200'
                  }`}
                >
                  <div className="flex items-start justify-between mb-1">
                    <span className="text-sm font-medium">{response.text}</span>
                    <div className="flex items-center space-x-2">
                      <span className={`text-xs px-2 py-1 rounded ${getCategoryColor(response.category)}`}>
                        {response.category}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded ${
                        response.isAppropriate
                          ? selectedResponses.includes(response.id)
                            ? 'bg-green-100 text-green-800'
                            : 'bg-yellow-100 text-yellow-800'
                          : selectedResponses.includes(response.id)
                            ? 'bg-red-100 text-red-800'
                            : 'bg-gray-100 text-gray-600'
                      }`}>
                        {response.isAppropriate ? 'Appropriate' : 'Inappropriate'}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600">{response.reasoning}</p>
                </div>
              ))}
            </div>
          </div>

          <button
            className="w-full px-6 py-3 rounded bg-[#b7a4f9] text-white font-semibold hover:bg-[#8f81d6] transition-colors"
            onClick={nextScenario}
          >
            {currentScenario === crisisScenarios.length - 1 ? 'Complete Simulation' : 'Next Scenario'}
          </button>
        </div>
      )}
    </div>
  );
} 