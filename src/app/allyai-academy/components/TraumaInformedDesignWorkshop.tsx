import React, { useState } from 'react';

interface DesignScenario {
  id: number;
  title: string;
  description: string;
  currentDesign: string;
  traumaInformedPrinciples: string[];
  userChoices: DesignChoice[];
  explanation: string;
}

interface DesignChoice {
  id: string;
  text: string;
  isTraumaInformed: boolean;
  reasoning: string;
}

const designScenarios: DesignScenario[] = [
  {
    id: 1,
    title: "Crisis Response Interface",
    description: "Design an AI interface for survivors in immediate crisis who need urgent support.",
    currentDesign: "A bright red screen with flashing 'EMERGENCY' text and multiple pop-up windows asking for detailed information.",
    traumaInformedPrinciples: ['Safety', 'Trustworthiness', 'Choice', 'Collaboration', 'Empowerment'],
    userChoices: [
      {
        id: '1a',
        text: "Keep the bright red design but add calming blue elements",
        isTraumaInformed: false,
        reasoning: "Bright red can be triggering and overwhelming for survivors in crisis. Calming colors are essential."
      },
      {
        id: '1b',
        text: "Use soft, neutral colors with clear, simple navigation and an option to skip detailed questions",
        isTraumaInformed: true,
        reasoning: "Soft colors reduce sensory overload, simple navigation reduces cognitive load, and choice empowers survivors."
      },
      {
        id: '1c',
        text: "Add more emergency buttons and warning sounds",
        isTraumaInformed: false,
        reasoning: "Additional sensory stimulation can retraumatize survivors and increase anxiety."
      },
      {
        id: '1d',
        text: "Create a quiet, minimal interface with breathing exercises and step-by-step guidance",
        isTraumaInformed: true,
        reasoning: "Minimal design reduces overwhelm, breathing exercises help regulate nervous system, and step-by-step guidance provides structure."
      }
    ],
    explanation: "Trauma-informed crisis interfaces should prioritize calming sensory experiences, clear choices, and empowering navigation that doesn't overwhelm survivors who are already in a heightened state of arousal."
  },
  {
    id: 2,
    title: "Consent and Privacy Settings",
    description: "Design how an AI system handles consent and privacy for survivors sharing sensitive information.",
    currentDesign: "A long legal document with pre-checked boxes and no option to save progress.",
    traumaInformedPrinciples: ['Choice', 'Trustworthiness', 'Safety', 'Transparency'],
    userChoices: [
      {
        id: '2a',
        text: "Use simple language with clear explanations and allow users to save and return later",
        isTraumaInformed: true,
        reasoning: "Simple language ensures understanding, and saving progress respects survivors' autonomy and time."
      },
      {
        id: '2b',
        text: "Keep the legal language but add more checkboxes for granular control",
        isTraumaInformed: false,
        reasoning: "Legal language can be confusing and overwhelming, and too many choices can create decision fatigue."
      },
      {
        id: '2c',
        text: "Create visual icons and allow users to change settings at any time",
        isTraumaInformed: true,
        reasoning: "Visual icons improve accessibility and understanding, while ongoing choice respects autonomy."
      },
      {
        id: '2d',
        text: "Require all information upfront to ensure complete consent",
        isTraumaInformed: false,
        reasoning: "Requiring all information upfront can be overwhelming and doesn't respect survivors' right to share only what they're comfortable with."
      }
    ],
    explanation: "Trauma-informed consent design should use clear, accessible language, provide ongoing choice, and respect survivors' autonomy in how and when they share information."
  },
  {
    id: 3,
    title: "Trigger Warning System",
    description: "Design how an AI system provides trigger warnings for potentially distressing content.",
    currentDesign: "No trigger warnings, with graphic content appearing immediately.",
    traumaInformedPrinciples: ['Safety', 'Choice', 'Transparency', 'Trustworthiness'],
    userChoices: [
      {
        id: '3a',
        text: "Add detailed trigger warnings with specific content descriptions",
        isTraumaInformed: true,
        reasoning: "Specific warnings help survivors make informed choices about what content they can handle."
      },
      {
        id: '3b',
        text: "Use vague warnings like 'sensitive content' for everything",
        isTraumaInformed: false,
        reasoning: "Vague warnings don't provide enough information for survivors to make informed decisions."
      },
      {
        id: '3c',
        text: "Allow users to customize their trigger warning preferences and skip content",
        isTraumaInformed: true,
        reasoning: "Customization respects individual needs and preferences, while skip options provide choice."
      },
      {
        id: '3d',
        text: "Show all content without warnings to avoid 'coddling' users",
        isTraumaInformed: false,
        reasoning: "This approach ignores the reality of trauma triggers and can cause harm to survivors."
      }
    ],
    explanation: "Effective trigger warning systems should be specific, customizable, and respect survivors' right to choose what content they engage with."
  },
  {
    id: 4,
    title: "Language and Tone",
    description: "Design the language and tone an AI system uses when responding to survivors.",
    currentDesign: "Formal, clinical language with medical terminology and passive voice.",
    traumaInformedPrinciples: ['Trustworthiness', 'Collaboration', 'Empowerment', 'Safety'],
    userChoices: [
      {
        id: '4a',
        text: "Use warm, validating language that acknowledges the survivor's experience",
        isTraumaInformed: true,
        reasoning: "Warm, validating language builds trust and helps survivors feel heard and understood."
      },
      {
        id: '4b',
        text: "Keep clinical language to maintain professionalism",
        isTraumaInformed: false,
        reasoning: "Clinical language can feel cold and impersonal, making it harder to build trust with survivors."
      },
      {
        id: '4c',
        text: "Use empowering language that focuses on the survivor's strengths and choices",
        isTraumaInformed: true,
        reasoning: "Empowering language helps survivors recognize their agency and resilience."
      },
      {
        id: '4d',
        text: "Use directive language to tell survivors what they should do",
        isTraumaInformed: false,
        reasoning: "Directive language can feel controlling and doesn't respect survivors' autonomy and expertise in their own lives."
      }
    ],
    explanation: "Trauma-informed language should be warm, validating, and empowering, focusing on collaboration rather than direction."
  },
  {
    id: 5,
    title: "Support Resource Navigation",
    description: "Design how an AI system helps survivors navigate to support resources and services.",
    currentDesign: "A long list of services with no filtering or personalization options.",
    traumaInformedPrinciples: ['Choice', 'Collaboration', 'Empowerment', 'Safety'],
    userChoices: [
      {
        id: '5a',
        text: "Allow survivors to filter resources by their specific needs and preferences",
        isTraumaInformed: true,
        reasoning: "Filtering options respect survivors' autonomy and help them find relevant support without overwhelm."
      },
      {
        id: '5b',
        text: "Show all available resources to ensure nothing is missed",
        isTraumaInformed: false,
        reasoning: "Too many options can be overwhelming and make it harder for survivors to make decisions."
      },
      {
        id: '5c',
        text: "Provide step-by-step guidance with the option to save favorites",
        isTraumaInformed: true,
        reasoning: "Step-by-step guidance provides structure, while saving favorites respects survivors' preferences."
      },
      {
        id: '5d',
        text: "Automatically recommend services based on the survivor's story",
        isTraumaInformed: false,
        reasoning: "Automatic recommendations can feel presumptuous and don't respect survivors' right to choose what services they want."
      }
    ],
    explanation: "Trauma-informed resource navigation should provide choice, structure, and respect for survivors' autonomy in seeking support."
  }
];

export default function TraumaInformedDesignWorkshop({ onComplete }: { onComplete?: () => void }) {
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
    const scenario = designScenarios[currentScenario];
    const correctChoices = scenario.userChoices.filter(choice => choice.isTraumaInformed).map(choice => choice.id);
    const userChoices = selectedChoices;
    
    // Calculate score: correct trauma-informed choices minus incorrect ones
    const correctSelections = userChoices.filter(choiceId => correctChoices.includes(choiceId)).length;
    const incorrectSelections = userChoices.filter(choiceId => !correctChoices.includes(choiceId)).length;
    const missedCorrect = correctChoices.filter(choiceId => !userChoices.includes(choiceId)).length;
    
    const scenarioScore = Math.max(0, correctSelections - incorrectSelections);
    
    setScore(prev => prev + scenarioScore);
    setTotalPossible(prev => prev + correctChoices.length);
    setShowAnalysis(true);
  };

  const nextScenario = () => {
    if (currentScenario < designScenarios.length - 1) {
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

  if (completed) {
    const performance = getPerformanceLevel();
    
    return (
      <div className="bg-[#f9f7ff] rounded-lg shadow p-6">
        <h3 className="text-xl font-bold mb-4 text-[#8f81d6]">Trauma-Informed Design Workshop Complete!</h3>
        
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
          <h4 className="font-bold mb-2">Key Trauma-Informed Design Principles:</h4>
          <ul className="list-disc ml-6 space-y-1">
            <li><strong>Safety:</strong> Create environments that feel physically and emotionally safe</li>
            <li><strong>Trustworthiness:</strong> Be transparent, consistent, and reliable</li>
            <li><strong>Choice:</strong> Provide options and respect autonomy</li>
            <li><strong>Collaboration:</strong> Work with survivors, not for them</li>
            <li><strong>Empowerment:</strong> Recognize and build on survivors' strengths</li>
          </ul>
        </div>

        <div className="mb-6">
          <h4 className="font-bold mb-2">Design Best Practices:</h4>
          <ul className="list-disc ml-6 space-y-1">
            <li>Use calming colors and minimal sensory stimulation</li>
            <li>Provide clear, simple navigation and language</li>
            <li>Offer choices and customization options</li>
            <li>Respect survivors' autonomy and pace</li>
            <li>Build trust through transparency and consistency</li>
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

  const scenario = designScenarios[currentScenario];

  return (
    <div className="bg-[#f9f7ff] rounded-lg shadow p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold mb-2 text-[#8f81d6]">Trauma-Informed Design Workshop</h3>
        <p className="text-sm text-gray-600 mb-2">
          Scenario {currentScenario + 1} of {designScenarios.length}
        </p>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-[#8f81d6] h-2 rounded-full" 
            style={{ width: `${((currentScenario + 1) / designScenarios.length) * 100}%` }}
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
          <h4 className="font-bold mb-2">Select the trauma-informed design improvements:</h4>
          <div className="space-y-2">
            {scenario.userChoices.map(choice => (
              <label key={choice.id} className="flex items-start space-x-3 cursor-pointer p-3 border rounded hover:bg-gray-50">
                <input
                  type="checkbox"
                  checked={selectedChoices.includes(choice.id)}
                  onChange={() => handleChoiceToggle(choice.id)}
                  className="mt-1 rounded border-gray-300 text-[#8f81d6] focus:ring-[#8f81d6]"
                />
                <div className="flex-1">
                  <span className="text-sm font-medium">{choice.text}</span>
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
          Analyze Design Choices
        </button>
      )}

      {showAnalysis && (
        <div className="mb-6">
          <div className="bg-white border-l-4 border-[#8f81d6] p-4 rounded mb-4">
            <h4 className="font-bold mb-2">Design Analysis:</h4>
            <p className="text-sm text-gray-700 mb-3">{scenario.explanation}</p>
          </div>

          <div className="mb-4">
            <h4 className="font-bold mb-2">Trauma-Informed Choices:</h4>
            <div className="space-y-2">
              {scenario.userChoices.map(choice => (
                <div 
                  key={choice.id}
                  className={`p-3 rounded border ${
                    choice.isTraumaInformed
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
                    <span className={`text-xs px-2 py-1 rounded ${
                      choice.isTraumaInformed
                        ? selectedChoices.includes(choice.id)
                          ? 'bg-green-100 text-green-800'
                          : 'bg-yellow-100 text-yellow-800'
                        : selectedChoices.includes(choice.id)
                          ? 'bg-red-100 text-red-800'
                          : 'bg-gray-100 text-gray-600'
                    }`}>
                      {choice.isTraumaInformed ? 'Trauma-Informed' : 'Not Trauma-Informed'}
                    </span>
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
            {currentScenario === designScenarios.length - 1 ? 'Complete Workshop' : 'Next Scenario'}
          </button>
        </div>
      )}
    </div>
  );
} 