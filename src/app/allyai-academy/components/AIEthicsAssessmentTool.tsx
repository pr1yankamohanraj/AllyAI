import React, { useState } from 'react';

interface AssessmentQuestion {
  id: number;
  question: string;
  category: string;
  options: {
    text: string;
    score: number;
    explanation: string;
  }[];
}

const assessmentQuestions: AssessmentQuestion[] = [
  {
    id: 1,
    question: "How does your AI system handle survivor privacy?",
    category: "Privacy & Data Protection",
    options: [
      {
        text: "Collects minimal data with clear consent",
        score: 5,
        explanation: "Excellent! Minimal data collection with clear consent is essential for survivor safety."
      },
      {
        text: "Collects necessary data with consent",
        score: 3,
        explanation: "Good, but consider if all data is truly necessary for survivor support."
      },
      {
        text: "Collects comprehensive data for better support",
        score: 1,
        explanation: "Comprehensive data collection can put survivors at risk. Consider data minimization."
      },
      {
        text: "Collects data without explicit consent",
        score: 0,
        explanation: "This violates survivor rights and can be dangerous. Immediate changes needed."
      }
    ]
  },
  {
    id: 2,
    question: "How does your AI system address bias?",
    category: "Bias & Fairness",
    options: [
      {
        text: "Regularly tested for bias across diverse populations",
        score: 5,
        explanation: "Excellent! Regular bias testing is crucial for fair treatment of all survivors."
      },
      {
        text: "Tested for bias during development",
        score: 3,
        explanation: "Good start, but ongoing bias testing is needed as systems evolve."
      },
      {
        text: "Uses diverse training data",
        score: 2,
        explanation: "Diverse data helps, but doesn't guarantee bias-free systems."
      },
      {
        text: "No specific bias testing conducted",
        score: 0,
        explanation: "This is dangerous for survivors. Bias testing is essential."
      }
    ]
  },
  {
    id: 3,
    question: "How does your AI system handle crisis situations?",
    category: "Crisis Response",
    options: [
      {
        text: "Immediate human escalation with clear protocols",
        score: 5,
        explanation: "Perfect! Human oversight is essential in crisis situations."
      },
      {
        text: "AI provides support with human backup",
        score: 3,
        explanation: "Good, but ensure human backup is always available and responsive."
      },
      {
        text: "AI handles crisis with emergency contacts",
        score: 1,
        explanation: "AI alone is insufficient for crisis response. Human oversight needed."
      },
      {
        text: "AI responds without human oversight",
        score: 0,
        explanation: "This is dangerous and unethical. Human oversight is mandatory."
      }
    ]
  },
  {
    id: 4,
    question: "How transparent is your AI system?",
    category: "Transparency & Trust",
    options: [
      {
        text: "Fully transparent about decisions and data use",
        score: 5,
        explanation: "Excellent! Transparency builds trust with survivors."
      },
      {
        text: "Explains major decisions to users",
        score: 3,
        explanation: "Good, but consider explaining all decisions that affect survivors."
      },
      {
        text: "Provides basic information about functionality",
        score: 1,
        explanation: "Survivors need more transparency to make informed choices."
      },
      {
        text: "No transparency about system operations",
        score: 0,
        explanation: "This erodes trust and violates survivor rights to informed choice."
      }
    ]
  },
  {
    id: 5,
    question: "How does your AI system respect survivor autonomy?",
    category: "Consent & Autonomy",
    options: [
      {
        text: "Survivors control all interactions and data",
        score: 5,
        explanation: "Perfect! Survivor autonomy is fundamental to ethical AI."
      },
      {
        text: "Survivors can opt out of most features",
        score: 3,
        explanation: "Good, but consider giving survivors more granular control."
      },
      {
        text: "Survivors can stop using the system",
        score: 1,
        explanation: "Basic opt-out isn't enough. Survivors need ongoing control."
      },
      {
        text: "Survivors have no control over interactions",
        score: 0,
        explanation: "This violates survivor autonomy and is unethical."
      }
    ]
  }
];

export default function AIEthicsAssessmentTool({ onComplete }: { onComplete?: () => void }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<{ [key: number]: number }>({});
  const [showExplanation, setShowExplanation] = useState(false);
  const [completed, setCompleted] = useState(false);

  const handleAnswer = (questionId: number, optionIndex: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
    setShowExplanation(true);
  };

  const nextQuestion = () => {
    if (currentQuestion < assessmentQuestions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setShowExplanation(false);
    } else {
      setCompleted(true);
    }
  };

  const calculateScore = () => {
    const totalScore = Object.entries(answers).reduce((sum, [questionId, optionIndex]) => {
      const question = assessmentQuestions.find(q => q.id === parseInt(questionId));
      return sum + (question?.options[optionIndex]?.score || 0);
    }, 0);
    return totalScore;
  };

  const getScoreLevel = (score: number) => {
    if (score >= 20) return { level: "Excellent", color: "text-green-600", bgColor: "bg-green-100" };
    if (score >= 15) return { level: "Good", color: "text-blue-600", bgColor: "bg-blue-100" };
    if (score >= 10) return { level: "Needs Improvement", color: "text-yellow-600", bgColor: "bg-yellow-100" };
    return { level: "Critical Issues", color: "text-red-600", bgColor: "bg-red-100" };
  };

  const getRecommendations = (score: number) => {
    if (score >= 20) {
      return [
        "Continue monitoring and improving your system",
        "Share best practices with other organizations",
        "Consider expanding survivor feedback mechanisms"
      ];
    } else if (score >= 15) {
      return [
        "Implement more comprehensive bias testing",
        "Enhance transparency about AI decisions",
        "Strengthen privacy protections"
      ];
    } else if (score >= 10) {
      return [
        "Conduct immediate ethics review",
        "Implement human oversight for all AI interactions",
        "Strengthen consent and privacy mechanisms"
      ];
    } else {
      return [
        "Immediate system review required",
        "Implement all basic ethical safeguards",
        "Consult with survivor advocacy organizations"
      ];
    }
  };

  if (completed) {
    const score = calculateScore();
    const scoreInfo = getScoreLevel(score);
    const recommendations = getRecommendations(score);

    return (
      <div className="bg-[#f9f7ff] rounded-lg shadow p-6">
        <h3 className="text-xl font-bold mb-4 text-[#8f81d6]">AI Ethics Assessment Complete!</h3>
        
        <div className="mb-6">
          <div className={`inline-block px-4 py-2 rounded-lg ${scoreInfo.bgColor} ${scoreInfo.color} font-semibold mb-2`}>
            Score: {score}/25 - {scoreInfo.level}
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2.5 mb-4">
            <div 
              className="bg-[#8f81d6] h-2.5 rounded-full" 
              style={{ width: `${(score / 25) * 100}%` }}
            ></div>
          </div>
        </div>

        <div className="mb-6">
          <h4 className="font-bold mb-2">Key Findings:</h4>
          <ul className="list-disc ml-6 space-y-1">
            {Object.entries(answers).map(([questionId, optionIndex]) => {
              const question = assessmentQuestions.find(q => q.id === parseInt(questionId));
              const option = question?.options[optionIndex];
              return (
                <li key={questionId} className="text-sm">
                  <strong>{question?.category}:</strong> {option?.text} ({option?.score}/5)
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mb-6">
          <h4 className="font-bold mb-2">Recommendations:</h4>
          <ul className="list-disc ml-6 space-y-1">
            {recommendations.map((rec, index) => (
              <li key={index}>{rec}</li>
            ))}
          </ul>
        </div>

        <div className="mb-6">
          <h4 className="font-bold mb-2">Next Steps:</h4>
          <ul className="list-disc ml-6 space-y-1">
            <li>Review your AI system against these findings</li>
            <li>Implement recommended improvements</li>
            <li>Conduct regular ethics assessments</li>
            <li>Seek survivor feedback on improvements</li>
            <li>Consider external ethics review</li>
          </ul>
        </div>

        <div className="space-y-3">
          <button 
            className="bg-[#b7a4f9] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#8f81d6] transition-colors"
            onClick={onComplete}
          >
            Complete Assessment
          </button>
          <button
            className="bg-gray-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-600 transition-colors block w-full"
            onClick={() => {
              setCurrentQuestion(0);
              setAnswers({});
              setShowExplanation(false);
              setCompleted(false);
            }}
          >
            Retake Assessment
          </button>
        </div>
      </div>
    );
  }

  const question = assessmentQuestions[currentQuestion];

  return (
    <div className="bg-[#f9f7ff] rounded-lg shadow p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold mb-2 text-[#8f81d6]">AI Ethics Assessment Tool</h3>
        <p className="text-sm text-gray-600 mb-2">
          Question {currentQuestion + 1} of {assessmentQuestions.length}: {question.category}
        </p>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-[#8f81d6] h-2 rounded-full" 
            style={{ width: `${((currentQuestion + 1) / assessmentQuestions.length) * 100}%` }}
          ></div>
        </div>
      </div>

      <div className="mb-6">
        <h4 className="font-bold mb-4 text-lg">{question.question}</h4>
        
        <div className="space-y-3">
          {question.options.map((option, index) => (
                         <button
               key={index}
               className={`w-full text-left p-4 rounded-lg border transition-colors ${
                 answers[question.id] === index 
                   ? 'bg-[#8f81d6] text-white border-[#8f81d6]' 
                   : 'bg-white border-gray-300 hover:bg-gray-50'
               }`}
               onClick={() => handleAnswer(question.id, index)}
             >
               <span>{option.text}</span>
             </button>
          ))}
        </div>
      </div>

      {showExplanation && (
        <div className="mb-6">
          <div className="bg-white border-l-4 border-[#8f81d6] p-4 rounded">
            <h5 className="font-semibold mb-2">Why this matters:</h5>
            <p className="text-sm text-gray-700">
              {question.options[answers[question.id]]?.explanation}
            </p>
          </div>
        </div>
      )}

      <div className="flex justify-between">
        <button
          className="px-4 py-2 rounded bg-gray-300 text-gray-700 hover:bg-gray-400 transition-colors"
          onClick={() => setCurrentQuestion(prev => Math.max(0, prev - 1))}
          disabled={currentQuestion === 0}
        >
          Previous
        </button>
        
        {showExplanation && (
          <button
            className="px-6 py-2 rounded bg-[#b7a4f9] text-white hover:bg-[#8f81d6] transition-colors"
            onClick={nextQuestion}
          >
            {currentQuestion === assessmentQuestions.length - 1 ? 'Complete Assessment' : 'Next Question'}
          </button>
        )}
      </div>
    </div>
  );
} 