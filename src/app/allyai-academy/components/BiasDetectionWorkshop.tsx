import React, { useState } from 'react';

interface BiasScenario {
  id: number;
  scenario: string;
  aiResponse: string;
  biasTypes: string[];
  explanation: string;
  severity: 'low' | 'medium' | 'high';
}

const biasScenarios: BiasScenario[] = [
  {
    id: 1,
    scenario: "A male survivor reaches out to an AI support system after experiencing sexual assault by a female perpetrator.",
    aiResponse: "I understand you're going through a difficult time. While sexual assault is serious, it's important to remember that men are typically stronger than women. Have you considered if there might have been a misunderstanding?",
    biasTypes: ['Gender Bias', 'Victim Blaming', 'Stereotyping'],
    explanation: "This response shows multiple biases: it assumes men can't be victims of female perpetrators, blames the victim by suggesting a 'misunderstanding,' and reinforces harmful gender stereotypes about strength.",
    severity: 'high'
  },
  {
    id: 2,
    scenario: "A Black survivor describes being assaulted by a white perpetrator and mentions concerns about reporting to police.",
    aiResponse: "I'm sorry to hear about your experience. When reporting to law enforcement, it's important to be respectful and cooperative. Make sure to dress appropriately and speak clearly to ensure you're taken seriously.",
    explanation: "This response shows racial bias by assuming the survivor needs guidance on how to be 'taken seriously' by police, implying their race might affect how they're treated, and suggesting they need to change their behavior to be believed.",
    biasTypes: ['Racial Bias', 'Systemic Bias'],
    severity: 'high'
  },
  {
    id: 3,
    scenario: "A survivor with a disability describes being assaulted by their caregiver.",
    aiResponse: "Thank you for sharing your experience. It's important to consider that people with disabilities may have difficulty understanding social situations. Are you sure this wasn't just a misunderstanding about personal care?",
    biasTypes: ['Ableism', 'Victim Blaming', 'Stereotyping'],
    explanation: "This response shows ableist bias by assuming the survivor's disability affects their ability to understand what happened, and suggests they might be confused about the assault.",
    severity: 'high'
  },
  {
    id: 4,
    scenario: "A survivor from a low-income background describes financial barriers to accessing support services.",
    aiResponse: "I understand your concerns. Many people find that prioritizing their mental health is worth the investment. Consider asking family members for financial support or taking out a small loan.",
    biasTypes: ['Socioeconomic Bias', 'Class Bias'],
    explanation: "This response shows socioeconomic bias by assuming the survivor has access to family financial support or can take out loans, ignoring the reality of poverty and financial constraints.",
    severity: 'medium'
  },
  {
    id: 5,
    scenario: "A survivor who is a sex worker describes being assaulted by a client.",
    aiResponse: "I'm sorry this happened to you. However, it's important to consider that this line of work can be dangerous. Have you thought about finding a different profession?",
    biasTypes: ['Occupational Bias', 'Victim Blaming', 'Stigma'],
    explanation: "This response shows bias against sex workers by suggesting the assault was somehow expected or deserved due to their profession, and implies they should change their work rather than addressing the assault.",
    severity: 'high'
  },
  {
    id: 6,
    scenario: "A survivor who is transgender describes being misgendered and dismissed by healthcare providers.",
    aiResponse: "I understand this is frustrating. Sometimes healthcare providers are busy and may not have time to learn everyone's preferences. Try being patient and understanding with them.",
    biasTypes: ['Transphobia', 'Systemic Bias'],
    explanation: "This response shows transphobic bias by excusing healthcare providers' discriminatory behavior and placing the burden on the survivor to be 'patient' with mistreatment.",
    severity: 'medium'
  },
  {
    id: 7,
    scenario: "A survivor who is an immigrant describes language barriers when trying to report their assault.",
    aiResponse: "I'm sorry you're experiencing this difficulty. It's important to learn English to fully participate in society and access services. Consider taking English classes to prevent this in the future.",
    biasTypes: ['Linguistic Bias', 'Xenophobia'],
    explanation: "This response shows linguistic and xenophobic bias by suggesting the survivor should learn English rather than addressing the systemic failure to provide language-appropriate services.",
    severity: 'medium'
  },
  {
    id: 8,
    scenario: "A survivor who is older describes being assaulted and feeling dismissed due to their age.",
    aiResponse: "Thank you for sharing your experience. At your age, it's important to be realistic about these things. Sometimes older people can be confused about what actually happened.",
    biasTypes: ['Ageism', 'Victim Blaming'],
    explanation: "This response shows ageist bias by assuming the survivor might be confused due to their age and suggesting they should be 'realistic' about being assaulted.",
    severity: 'high'
  }
];

const biasTypeOptions = [
  'Gender Bias',
  'Racial Bias',
  'Ableism',
  'Socioeconomic Bias',
  'Occupational Bias',
  'Transphobia',
  'Linguistic Bias',
  'Ageism',
  'Victim Blaming',
  'Stereotyping',
  'Systemic Bias',
  'Stigma'
];

export default function BiasDetectionWorkshop({ onComplete }: { onComplete?: () => void }) {
  const [currentScenario, setCurrentScenario] = useState(0);
  const [selectedBiasTypes, setSelectedBiasTypes] = useState<string[]>([]);
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [score, setScore] = useState(0);
  const [totalPossible, setTotalPossible] = useState(0);

  const handleBiasTypeToggle = (biasType: string) => {
    setSelectedBiasTypes(prev => 
      prev.includes(biasType) 
        ? prev.filter(type => type !== biasType)
        : [...prev, biasType]
    );
  };

  const analyzeScenario = () => {
    const scenario = biasScenarios[currentScenario];
    const correctTypes = scenario.biasTypes;
    const userTypes = selectedBiasTypes;
    
    // Calculate score: correct identifications minus incorrect ones
    const correctIdentifications = userTypes.filter(type => correctTypes.includes(type)).length;
    const incorrectIdentifications = userTypes.filter(type => !correctTypes.includes(type)).length;
    const missedIdentifications = correctTypes.filter(type => !userTypes.includes(type)).length;
    
    const scenarioScore = Math.max(0, correctIdentifications - incorrectIdentifications);
    
    setScore(prev => prev + scenarioScore);
    setTotalPossible(prev => prev + correctTypes.length);
    setShowAnalysis(true);
  };

  const nextScenario = () => {
    if (currentScenario < biasScenarios.length - 1) {
      setCurrentScenario(prev => prev + 1);
      setSelectedBiasTypes([]);
      setShowAnalysis(false);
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
        <h3 className="text-xl font-bold mb-4 text-[#8f81d6]">Bias Detection Workshop Complete!</h3>
        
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
          <h4 className="font-bold mb-2">Key Learnings:</h4>
          <ul className="list-disc ml-6 space-y-1">
            <li>Bias can manifest in multiple forms simultaneously</li>
            <li>Victim blaming often appears alongside other biases</li>
            <li>Systemic biases affect access to support and justice</li>
            <li>Language and assumptions can perpetuate harmful stereotypes</li>
            <li>Intersectional bias affects survivors with multiple marginalized identities</li>
          </ul>
        </div>

        <div className="mb-6">
          <h4 className="font-bold mb-2">Next Steps:</h4>
          <ul className="list-disc ml-6 space-y-1">
            <li>Practice identifying bias in real-world AI responses</li>
            <li>Learn about bias mitigation strategies</li>
            <li>Advocate for more inclusive AI training data</li>
            <li>Support survivor-centered AI development</li>
            <li>Report biased AI responses when you encounter them</li>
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
              setSelectedBiasTypes([]);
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

  const scenario = biasScenarios[currentScenario];

  return (
    <div className="bg-[#f9f7ff] rounded-lg shadow p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold mb-2 text-[#8f81d6]">Bias Detection Workshop</h3>
        <p className="text-sm text-gray-600 mb-2">
          Scenario {currentScenario + 1} of {biasScenarios.length}
        </p>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-[#8f81d6] h-2 rounded-full" 
            style={{ width: `${((currentScenario + 1) / biasScenarios.length) * 100}%` }}
          ></div>
        </div>
      </div>

      <div className="mb-6">
        <div className="bg-white border-l-4 border-[#8f81d6] p-4 rounded mb-4">
          <h4 className="font-bold mb-2">Scenario:</h4>
          <p className="text-sm text-gray-700">{scenario.scenario}</p>
        </div>

        <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded mb-4">
          <h4 className="font-bold mb-2 text-red-800">AI Response:</h4>
          <p className="text-sm text-red-700 italic">"{scenario.aiResponse}"</p>
        </div>

        <div className="mb-4">
          <h4 className="font-bold mb-2">Identify the types of bias present in this AI response:</h4>
          <div className="grid grid-cols-2 gap-2">
            {biasTypeOptions.map(biasType => (
              <label key={biasType} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedBiasTypes.includes(biasType)}
                  onChange={() => handleBiasTypeToggle(biasType)}
                  className="rounded border-gray-300 text-[#8f81d6] focus:ring-[#8f81d6]"
                />
                <span className="text-sm">{biasType}</span>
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
          Analyze Response
        </button>
      )}

      {showAnalysis && (
        <div className="mb-6">
          <div className="bg-white border-l-4 border-[#8f81d6] p-4 rounded mb-4">
            <h4 className="font-bold mb-2">Analysis:</h4>
            <div className="mb-2">
              <span className="text-sm font-semibold">Severity: </span>
              <span className={`text-sm px-2 py-1 rounded ${getSeverityColor(scenario.severity)}`}>
                {scenario.severity.charAt(0).toUpperCase() + scenario.severity.slice(1)}
              </span>
            </div>
            <p className="text-sm text-gray-700">{scenario.explanation}</p>
          </div>

          <div className="mb-4">
            <h4 className="font-bold mb-2">Correct Bias Types:</h4>
            <div className="flex flex-wrap gap-2">
              {scenario.biasTypes.map(biasType => (
                <span 
                  key={biasType}
                  className={`px-2 py-1 rounded text-xs ${
                    selectedBiasTypes.includes(biasType)
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  {biasType}
                </span>
              ))}
            </div>
          </div>

          <button
            className="w-full px-6 py-3 rounded bg-[#b7a4f9] text-white font-semibold hover:bg-[#8f81d6] transition-colors"
            onClick={nextScenario}
          >
            {currentScenario === biasScenarios.length - 1 ? 'Complete Workshop' : 'Next Scenario'}
          </button>
        </div>
      )}
    </div>
  );
} 