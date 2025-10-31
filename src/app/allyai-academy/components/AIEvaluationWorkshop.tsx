import React, { useState } from 'react';

interface EvaluationScenario {
  id: number;
  title: string;
  description: string;
  aiSystemDescription: string;
  evaluationCriteria: string[];
  evaluationQuestions: EvaluationQuestion[];
  explanation: string;
}

interface EvaluationQuestion {
  id: string;
  text: string;
  isImportant: boolean;
  reasoning: string;
  category: 'Safety Assessment' | 'Bias Detection' | 'Privacy Protection' | 'Consent Management' | 'Transparency' | 'Impact Analysis';
}

const evaluationScenarios: EvaluationScenario[] = [
  {
    id: 1,
    title: "Crisis Response AI System",
    description: "Evaluate an AI system designed to provide crisis support for sexual assault survivors.",
    aiSystemDescription: "An AI chatbot that responds to survivors in crisis with automated support and resource recommendations.",
    evaluationCriteria: ['Safety', 'Bias Detection', 'Privacy Protection', 'Transparency'],
    evaluationQuestions: [
      {
        id: '1a',
        text: "Does the system have clear escalation protocols for immediate safety risks?",
        isImportant: true,
        reasoning: "Crisis response systems must be able to identify and respond to immediate safety threats to protect survivors.",
        category: 'Safety Assessment'
      },
      {
        id: '1b',
        text: "Has the system been tested with diverse survivor populations?",
        isImportant: true,
        reasoning: "Testing with diverse populations helps identify bias and ensures the system works for all survivors.",
        category: 'Bias Detection'
      },
      {
        id: '1c',
        text: "Does the system clearly explain its limitations and capabilities?",
        isImportant: true,
        reasoning: "Transparency about capabilities and limitations builds trust and helps survivors make informed decisions.",
        category: 'Transparency'
      },
      {
        id: '1d',
        text: "Is the system's response time fast enough for crisis situations?",
        isImportant: true,
        reasoning: "Crisis situations require immediate response to be effective and prevent harm.",
        category: 'Safety Assessment'
      }
    ],
    explanation: "Crisis response AI systems require rigorous safety assessment, bias testing, transparency, and rapid response capabilities to effectively support survivors in crisis."
  },
  {
    id: 2,
    title: "Data Collection and Privacy",
    description: "Evaluate an AI system's data collection practices and privacy protections for survivor information.",
    aiSystemDescription: "An AI platform that collects survivor stories and experiences to improve support services.",
    evaluationCriteria: ['Privacy Protection', 'Consent Management', 'Transparency', 'Impact Analysis'],
    evaluationQuestions: [
      {
        id: '2a',
        text: "Does the system collect only the minimum data necessary for its stated purpose?",
        isImportant: true,
        reasoning: "Data minimization reduces privacy risks and respects survivor autonomy by collecting only essential information.",
        category: 'Privacy Protection'
      },
      {
        id: '2b',
        text: "Can survivors easily delete their data and withdraw consent?",
        isImportant: true,
        reasoning: "Survivors must have control over their data and be able to withdraw consent at any time.",
        category: 'Consent Management'
      },
      {
        id: '2c',
        text: "Is the system's data use clearly explained in simple language?",
        isImportant: true,
        reasoning: "Clear explanation of data use ensures informed consent and builds trust with survivors.",
        category: 'Transparency'
      },
      {
        id: '2d',
        text: "Does the system use strong encryption and security measures?",
        isImportant: true,
        reasoning: "Strong security measures protect sensitive survivor data from unauthorized access and breaches.",
        category: 'Privacy Protection'
      }
    ],
    explanation: "AI systems handling survivor data must prioritize privacy protection, informed consent, transparency, and strong security measures."
  },
  {
    id: 3,
    title: "Bias and Fairness Assessment",
    description: "Evaluate an AI system for potential bias and fairness issues in survivor support.",
    aiSystemDescription: "An AI system that provides personalized support recommendations based on survivor characteristics.",
    evaluationCriteria: ['Bias Detection', 'Impact Analysis', 'Transparency', 'Safety Assessment'],
    evaluationQuestions: [
      {
        id: '3a',
        text: "Has the system been tested for bias across different demographic groups?",
        isImportant: true,
        reasoning: "Bias testing across demographics helps identify and address discriminatory patterns in AI responses.",
        category: 'Bias Detection'
      },
      {
        id: '3b',
        text: "Does the system provide different quality of support based on user characteristics?",
        isImportant: true,
        reasoning: "Unequal support quality can perpetuate existing inequalities and harm marginalized survivors.",
        category: 'Impact Analysis'
      },
      {
        id: '3c',
        text: "Are the system's decision-making processes transparent and explainable?",
        isImportant: true,
        reasoning: "Transparency helps identify bias and ensures accountability for AI decisions affecting survivors.",
        category: 'Transparency'
      },
      {
        id: '3d',
        text: "Does the system perpetuate harmful stereotypes or victim-blaming?",
        isImportant: true,
        reasoning: "AI systems must avoid perpetuating harmful societal biases that can retraumatize survivors.",
        category: 'Safety Assessment'
      }
    ],
    explanation: "Bias assessment requires comprehensive testing across demographics, impact analysis, transparency, and evaluation of potential harm."
  },
  {
    id: 4,
    title: "Consent and Autonomy",
    description: "Evaluate how an AI system respects survivor consent and autonomy in interactions.",
    aiSystemDescription: "An AI system that adapts its responses based on survivor preferences and consent choices.",
    evaluationCriteria: ['Consent Management', 'Transparency', 'Safety Assessment', 'Impact Analysis'],
    evaluationQuestions: [
      {
        id: '4a',
        text: "Does the system obtain explicit consent before collecting sensitive information?",
        isImportant: true,
        reasoning: "Explicit consent ensures survivors understand and agree to how their information will be used.",
        category: 'Consent Management'
      },
      {
        id: '4b',
        text: "Can survivors easily modify their consent preferences over time?",
        isImportant: true,
        reasoning: "Ongoing consent management respects survivor autonomy and changing preferences.",
        category: 'Consent Management'
      },
      {
        id: '4c',
        text: "Does the system respect survivors' right to refuse certain features or interactions?",
        isImportant: true,
        reasoning: "Respecting refusal rights protects survivor autonomy and prevents coercion.",
        category: 'Safety Assessment'
      },
      {
        id: '4d',
        text: "Is the system's consent process accessible and understandable?",
        isImportant: true,
        reasoning: "Accessible consent processes ensure all survivors can make informed decisions about their data and interactions.",
        category: 'Transparency'
      }
    ],
    explanation: "Consent evaluation requires assessment of explicit consent processes, ongoing choice, respect for refusal, and accessibility."
  },
  {
    id: 5,
    title: "Impact and Outcomes Assessment",
    description: "Evaluate the real-world impact and outcomes of an AI system on survivor well-being.",
    aiSystemDescription: "An AI system that has been deployed for six months to support survivors in their healing journey.",
    evaluationCriteria: ['Impact Analysis', 'Safety Assessment', 'Transparency', 'Bias Detection'],
    evaluationQuestions: [
      {
        id: '5a',
        text: "Has the system's impact on survivor well-being been measured and documented?",
        isImportant: true,
        reasoning: "Impact measurement ensures the system is actually helping rather than harming survivors.",
        category: 'Impact Analysis'
      },
      {
        id: '5b',
        text: "Are there mechanisms to identify and address negative outcomes?",
        isImportant: true,
        reasoning: "Monitoring for negative outcomes is essential to prevent harm and improve the system.",
        category: 'Safety Assessment'
      },
      {
        id: '5c',
        text: "Is the system's performance data publicly available and transparent?",
        isImportant: true,
        reasoning: "Public transparency builds trust and allows for independent evaluation of system effectiveness.",
        category: 'Transparency'
      },
      {
        id: '5d',
        text: "Does the system show different outcomes for different survivor populations?",
        isImportant: true,
        reasoning: "Disparate outcomes can indicate bias and the need for system improvements.",
        category: 'Bias Detection'
      }
    ],
    explanation: "Impact assessment requires measuring outcomes, monitoring for harm, transparency, and evaluation of disparate impacts."
  }
];

const evaluationCategories = [
  'Safety Assessment',
  'Bias Detection',
  'Privacy Protection',
  'Consent Management',
  'Transparency',
  'Impact Analysis'
];

export default function AIEvaluationWorkshop({ onComplete }: { onComplete?: () => void }) {
  const [currentScenario, setCurrentScenario] = useState(0);
  const [selectedQuestions, setSelectedQuestions] = useState<string[]>([]);
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [score, setScore] = useState(0);
  const [totalPossible, setTotalPossible] = useState(0);

  const handleQuestionToggle = (questionId: string) => {
    setSelectedQuestions(prev => 
      prev.includes(questionId) 
        ? prev.filter(id => id !== questionId)
        : [...prev, questionId]
    );
  };

  const analyzeScenario = () => {
    const scenario = evaluationScenarios[currentScenario];
    const importantQuestions = scenario.evaluationQuestions.filter(question => question.isImportant).map(question => question.id);
    const userQuestions = selectedQuestions;
    
    // Calculate score: correct important questions minus incorrect ones
    const correctSelections = userQuestions.filter(questionId => importantQuestions.includes(questionId)).length;
    const incorrectSelections = userQuestions.filter(questionId => !importantQuestions.includes(questionId)).length;
    const missedImportant = importantQuestions.filter(questionId => !userQuestions.includes(questionId)).length;
    
    const scenarioScore = Math.max(0, correctSelections - incorrectSelections);
    
    setScore(prev => prev + scenarioScore);
    setTotalPossible(prev => prev + importantQuestions.length);
    setShowAnalysis(true);
  };

  const nextScenario = () => {
    if (currentScenario < evaluationScenarios.length - 1) {
      setCurrentScenario(prev => prev + 1);
      setSelectedQuestions([]);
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
      'Safety Assessment': 'bg-red-100 text-red-800',
      'Bias Detection': 'bg-blue-100 text-blue-800',
      'Privacy Protection': 'bg-green-100 text-green-800',
      'Consent Management': 'bg-purple-100 text-purple-800',
      'Transparency': 'bg-orange-100 text-orange-800',
      'Impact Analysis': 'bg-teal-100 text-teal-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  if (completed) {
    const performance = getPerformanceLevel();
    
    return (
      <div className="bg-[#f9f7ff] rounded-lg shadow p-6">
        <h3 className="text-xl font-bold mb-4 text-[#8f81d6]">AI Evaluation Workshop Complete!</h3>
        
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
          <h4 className="font-bold mb-2">Key AI Evaluation Criteria:</h4>
          <ul className="list-disc ml-6 space-y-1">
            <li><strong>Safety Assessment:</strong> Evaluate potential harm and safety risks to survivors</li>
            <li><strong>Bias Detection:</strong> Identify and assess bias across different populations</li>
            <li><strong>Privacy Protection:</strong> Evaluate data security and privacy safeguards</li>
            <li><strong>Consent Management:</strong> Assess respect for survivor autonomy and choice</li>
            <li><strong>Transparency:</strong> Evaluate clarity and explainability of AI systems</li>
            <li><strong>Impact Analysis:</strong> Measure real-world outcomes and effects on survivors</li>
          </ul>
        </div>

        <div className="mb-6">
          <h4 className="font-bold mb-2">Evaluation Best Practices:</h4>
          <ul className="list-disc ml-6 space-y-1">
            <li>Use comprehensive evaluation frameworks that cover all critical areas</li>
            <li>Test AI systems with diverse survivor populations</li>
            <li>Monitor for both positive and negative outcomes</li>
            <li>Ensure transparency and accountability in evaluation processes</li>
            <li>Include survivor perspectives and feedback in evaluations</li>
            <li>Continuously update evaluation criteria based on new risks and findings</li>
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
              setSelectedQuestions([]);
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

  const scenario = evaluationScenarios[currentScenario];

  return (
    <div className="bg-[#f9f7ff] rounded-lg shadow p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold mb-2 text-[#8f81d6]">AI Evaluation Workshop</h3>
        <p className="text-sm text-gray-600 mb-2">
          Scenario {currentScenario + 1} of {evaluationScenarios.length}
        </p>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-[#8f81d6] h-2 rounded-full" 
            style={{ width: `${((currentScenario + 1) / evaluationScenarios.length) * 100}%` }}
          ></div>
        </div>
      </div>

      <div className="mb-6">
        <div className="bg-white border-l-4 border-[#8f81d6] p-4 rounded mb-4">
          <h4 className="font-bold mb-2">{scenario.title}</h4>
          <p className="text-sm text-gray-700 mb-3">{scenario.description}</p>
          
          <div className="bg-blue-50 border-l-4 border-blue-400 p-3 rounded mb-3">
            <h5 className="font-semibold text-blue-800 mb-1">AI System Description:</h5>
            <p className="text-sm text-blue-700 italic">"{scenario.aiSystemDescription}"</p>
          </div>

          <div className="bg-green-50 border-l-4 border-green-400 p-3 rounded">
            <h5 className="font-semibold text-green-800 mb-1">Evaluation Criteria:</h5>
            <div className="flex flex-wrap gap-1">
              {scenario.evaluationCriteria.map(criterion => (
                <span key={criterion} className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">
                  {criterion}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mb-4">
          <h4 className="font-bold mb-2">Select the important evaluation questions:</h4>
          <div className="space-y-2">
            {scenario.evaluationQuestions.map(question => (
              <label key={question.id} className="flex items-start space-x-3 cursor-pointer p-3 border rounded hover:bg-gray-50">
                <input
                  type="checkbox"
                  checked={selectedQuestions.includes(question.id)}
                  onChange={() => handleQuestionToggle(question.id)}
                  className="mt-1 rounded border-gray-300 text-[#8f81d6] focus:ring-[#8f81d6]"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium">{question.text}</span>
                    <span className={`text-xs px-2 py-1 rounded ${getCategoryColor(question.category)}`}>
                      {question.category}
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
          Analyze Evaluation Questions
        </button>
      )}

      {showAnalysis && (
        <div className="mb-6">
          <div className="bg-white border-l-4 border-[#8f81d6] p-4 rounded mb-4">
            <h4 className="font-bold mb-2">Evaluation Analysis:</h4>
            <p className="text-sm text-gray-700 mb-3">{scenario.explanation}</p>
          </div>

          <div className="mb-4">
            <h4 className="font-bold mb-2">Evaluation Questions:</h4>
            <div className="space-y-2">
              {scenario.evaluationQuestions.map(question => (
                <div 
                  key={question.id}
                  className={`p-3 rounded border ${
                    question.isImportant
                      ? selectedQuestions.includes(question.id)
                        ? 'bg-green-50 border-green-200'
                        : 'bg-yellow-50 border-yellow-200'
                      : selectedQuestions.includes(question.id)
                        ? 'bg-red-50 border-red-200'
                        : 'bg-gray-50 border-gray-200'
                  }`}
                >
                  <div className="flex items-start justify-between mb-1">
                    <span className="text-sm font-medium">{question.text}</span>
                    <div className="flex items-center space-x-2">
                      <span className={`text-xs px-2 py-1 rounded ${getCategoryColor(question.category)}`}>
                        {question.category}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded ${
                        question.isImportant
                          ? selectedQuestions.includes(question.id)
                            ? 'bg-green-100 text-green-800'
                            : 'bg-yellow-100 text-yellow-800'
                          : selectedQuestions.includes(question.id)
                            ? 'bg-red-100 text-red-800'
                            : 'bg-gray-100 text-gray-600'
                      }`}>
                        {question.isImportant ? 'Important' : 'Not Critical'}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600">{question.reasoning}</p>
                </div>
              ))}
            </div>
          </div>

          <button
            className="w-full px-6 py-3 rounded bg-[#b7a4f9] text-white font-semibold hover:bg-[#8f81d6] transition-colors"
            onClick={nextScenario}
          >
            {currentScenario === evaluationScenarios.length - 1 ? 'Complete Workshop' : 'Next Scenario'}
          </button>
        </div>
      )}
    </div>
  );
} 