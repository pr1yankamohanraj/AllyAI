import React, { useState } from 'react';

interface PrivacyScenario {
  id: number;
  title: string;
  description: string;
  currentSituation: string;
  privacyRisks: string[];
  protectionMeasures: ProtectionMeasure[];
  explanation: string;
}

interface ProtectionMeasure {
  id: string;
  text: string;
  isEffective: boolean;
  reasoning: string;
  category: 'Data Minimization' | 'Encryption' | 'Access Control' | 'Consent Management' | 'Anonymization' | 'Audit Trail';
}

const privacyScenarios: PrivacyScenario[] = [
  {
    id: 1,
    title: "Survivor Support Chat Data",
    description: "An AI system collects chat data from survivors seeking support. How should this sensitive information be protected?",
    currentSituation: "All chat logs are stored in plain text on a shared server accessible to all staff members.",
    privacyRisks: ['Data Breach', 'Unauthorized Access', 'Identity Exposure', 'Retraumatization'],
    protectionMeasures: [
      {
        id: '1a',
        text: "Encrypt all chat data at rest and in transit using strong encryption",
        isEffective: true,
        reasoning: "Encryption protects data even if there's a breach, ensuring survivors' privacy is maintained.",
        category: 'Encryption'
      },
      {
        id: '1b',
        text: "Store chat logs indefinitely for better service quality",
        isEffective: false,
        reasoning: "Indefinite storage increases breach risk and violates data minimization principles. Data should be deleted when no longer needed.",
        category: 'Data Minimization'
      },
      {
        id: '1c',
        text: "Implement role-based access controls with audit logging",
        isEffective: true,
        reasoning: "Access controls ensure only authorized personnel can view sensitive data, while audit logs track who accessed what and when.",
        category: 'Access Control'
      },
      {
        id: '1d',
        text: "Allow survivors to delete their chat history at any time",
        isEffective: true,
        reasoning: "Giving survivors control over their data respects their autonomy and provides immediate privacy protection.",
        category: 'Consent Management'
      }
    ],
    explanation: "Survivor chat data requires multiple layers of protection: encryption for security, access controls for authorization, data minimization for risk reduction, and user control for autonomy."
  },
  {
    id: 2,
    title: "Medical Records Integration",
    description: "An AI system needs to integrate with medical records to provide comprehensive support. How should this integration protect privacy?",
    currentSituation: "The AI system requests full medical history including unrelated conditions and personal details.",
    privacyRisks: ['Over-collection', 'Medical Privacy Violation', 'HIPAA Non-compliance', 'Unnecessary Exposure'],
    protectionMeasures: [
      {
        id: '2a',
        text: "Request only trauma-related medical information with explicit consent",
        isEffective: true,
        reasoning: "Data minimization ensures only necessary information is collected, reducing privacy risks and respecting medical privacy laws.",
        category: 'Data Minimization'
      },
      {
        id: '2b',
        text: "Use de-identified data for AI training and analysis",
        isEffective: true,
        reasoning: "De-identification protects individual privacy while still allowing the AI to learn from patterns in the data.",
        category: 'Anonymization'
      },
      {
        id: '2c',
        text: "Store medical data in the same database as chat logs",
        isEffective: false,
        reasoning: "Medical data should be stored separately with additional security measures due to its sensitive nature and regulatory requirements.",
        category: 'Access Control'
      },
      {
        id: '2d',
        text: "Implement granular consent for each type of medical data shared",
        isEffective: true,
        reasoning: "Granular consent gives survivors precise control over what medical information they share, respecting their autonomy.",
        category: 'Consent Management'
      }
    ],
    explanation: "Medical data integration requires strict data minimization, de-identification for analysis, separate secure storage, and granular consent to protect survivors' medical privacy."
  },
  {
    id: 3,
    title: "Location-Based Services",
    description: "An AI system offers location-based safety features for survivors. How should location data be protected?",
    currentSituation: "The system tracks survivors' real-time location and stores it indefinitely for safety purposes.",
    privacyRisks: ['Stalking Risk', 'Location Tracking', 'Safety Compromise', 'Data Misuse'],
    protectionMeasures: [
      {
        id: '3a',
        text: "Use approximate location (neighborhood level) instead of precise GPS",
        isEffective: true,
        reasoning: "Approximate location provides safety benefits while significantly reducing privacy risks from precise tracking.",
        category: 'Data Minimization'
      },
      {
        id: '3b',
        text: "Allow survivors to disable location tracking at any time",
        isEffective: true,
        reasoning: "User control is essential for location data, allowing survivors to protect their privacy when needed.",
        category: 'Consent Management'
      },
      {
        id: '3c',
        text: "Store location data for 30 days then automatically delete",
        isEffective: true,
        reasoning: "Limited retention reduces long-term privacy risks while maintaining safety benefits for a reasonable period.",
        category: 'Data Minimization'
      },
      {
        id: '3d',
        text: "Share location data with law enforcement without consent",
        isEffective: false,
        reasoning: "Sharing without consent violates privacy rights and could put survivors at risk if the perpetrator has law enforcement connections.",
        category: 'Consent Management'
      }
    ],
    explanation: "Location data requires careful balance between safety and privacy through approximate tracking, user control, limited retention, and strict consent requirements."
  },
  {
    id: 4,
    title: "Third-Party Service Integration",
    description: "An AI system integrates with external services like crisis hotlines and legal aid. How should data sharing be protected?",
    currentSituation: "The AI system automatically shares all survivor information with all integrated services.",
    privacyRisks: ['Unauthorized Sharing', 'Data Proliferation', 'Loss of Control', 'Service Misuse'],
    protectionMeasures: [
      {
        id: '4a',
        text: "Require explicit consent before sharing data with any third party",
        isEffective: true,
        reasoning: "Explicit consent ensures survivors maintain control over their data and understand exactly what's being shared.",
        category: 'Consent Management'
      },
      {
        id: '4b',
        text: "Use secure APIs with encrypted data transmission",
        isEffective: true,
        reasoning: "Secure APIs and encryption protect data during transmission, preventing interception and unauthorized access.",
        category: 'Encryption'
      },
      {
        id: '4c',
        text: "Share only the minimum data necessary for each service",
        isEffective: true,
        reasoning: "Data minimization reduces privacy risks by limiting the amount of sensitive information shared with third parties.",
        category: 'Data Minimization'
      },
      {
        id: '4d',
        text: "Allow third parties to store and use data indefinitely",
        isEffective: false,
        reasoning: "Indefinite storage by third parties increases privacy risks and reduces survivor control over their data.",
        category: 'Data Minimization'
      }
    ],
    explanation: "Third-party integration requires explicit consent, secure transmission, data minimization, and clear retention policies to protect survivor privacy."
  },
  {
    id: 5,
    title: "AI Training Data Protection",
    description: "An AI system needs training data to improve its responses. How should survivor data be protected during AI training?",
    currentSituation: "All survivor interactions are used for AI training without any privacy protections.",
    privacyRisks: ['Model Memorization', 'Data Extraction', 'Privacy Inference', 'Unintended Disclosure'],
    protectionMeasures: [
      {
        id: '5a',
        text: "Use differential privacy techniques to protect individual data",
        isEffective: true,
        reasoning: "Differential privacy adds noise to data, making it impossible to identify individuals while preserving useful patterns.",
        category: 'Anonymization'
      },
      {
        id: '5b',
        text: "Require explicit consent for data use in AI training",
        isEffective: true,
        reasoning: "Explicit consent ensures survivors understand how their data will be used and can make informed decisions.",
        category: 'Consent Management'
      },
      {
        id: '5c',
        text: "Use synthetic data generated from patterns rather than real conversations",
        isEffective: true,
        reasoning: "Synthetic data eliminates privacy risks while still allowing the AI to learn from realistic patterns.",
        category: 'Anonymization'
      },
      {
        id: '5d',
        text: "Train the AI on all available data to ensure accuracy",
        isEffective: false,
        reasoning: "Using all available data without privacy protections violates survivor privacy and could lead to data extraction attacks.",
        category: 'Data Minimization'
      }
    ],
    explanation: "AI training requires multiple privacy protections: differential privacy, explicit consent, synthetic data, and strict data minimization to prevent privacy violations."
  }
];

const protectionCategories = [
  'Data Minimization',
  'Encryption', 
  'Access Control',
  'Consent Management',
  'Anonymization',
  'Audit Trail'
];

export default function PrivacyProtectionLab({ onComplete }: { onComplete?: () => void }) {
  const [currentScenario, setCurrentScenario] = useState(0);
  const [selectedMeasures, setSelectedMeasures] = useState<string[]>([]);
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [score, setScore] = useState(0);
  const [totalPossible, setTotalPossible] = useState(0);

  const handleMeasureToggle = (measureId: string) => {
    setSelectedMeasures(prev => 
      prev.includes(measureId) 
        ? prev.filter(id => id !== measureId)
        : [...prev, measureId]
    );
  };

  const analyzeScenario = () => {
    const scenario = privacyScenarios[currentScenario];
    const effectiveMeasures = scenario.protectionMeasures.filter(measure => measure.isEffective).map(measure => measure.id);
    const userMeasures = selectedMeasures;
    
    // Calculate score: correct effective measures minus incorrect ones
    const correctSelections = userMeasures.filter(measureId => effectiveMeasures.includes(measureId)).length;
    const incorrectSelections = userMeasures.filter(measureId => !effectiveMeasures.includes(measureId)).length;
    const missedEffective = effectiveMeasures.filter(measureId => !userMeasures.includes(measureId)).length;
    
    const scenarioScore = Math.max(0, correctSelections - incorrectSelections);
    
    setScore(prev => prev + scenarioScore);
    setTotalPossible(prev => prev + effectiveMeasures.length);
    setShowAnalysis(true);
  };

  const nextScenario = () => {
    if (currentScenario < privacyScenarios.length - 1) {
      setCurrentScenario(prev => prev + 1);
      setSelectedMeasures([]);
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
      'Data Minimization': 'bg-blue-100 text-blue-800',
      'Encryption': 'bg-green-100 text-green-800',
      'Access Control': 'bg-purple-100 text-purple-800',
      'Consent Management': 'bg-orange-100 text-orange-800',
      'Anonymization': 'bg-teal-100 text-teal-800',
      'Audit Trail': 'bg-gray-100 text-gray-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  if (completed) {
    const performance = getPerformanceLevel();
    
    return (
      <div className="bg-[#f9f7ff] rounded-lg shadow p-6">
        <h3 className="text-xl font-bold mb-4 text-[#8f81d6]">Privacy Protection Lab Complete!</h3>
        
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
          <h4 className="font-bold mb-2">Key Privacy Protection Principles:</h4>
          <ul className="list-disc ml-6 space-y-1">
            <li><strong>Data Minimization:</strong> Collect and retain only the minimum data necessary</li>
            <li><strong>Encryption:</strong> Protect data at rest and in transit with strong encryption</li>
            <li><strong>Access Control:</strong> Limit access to authorized personnel only</li>
            <li><strong>Consent Management:</strong> Obtain and respect explicit, informed consent</li>
            <li><strong>Anonymization:</strong> Remove or mask identifying information</li>
            <li><strong>Audit Trail:</strong> Track all data access and modifications</li>
          </ul>
        </div>

        <div className="mb-6">
          <h4 className="font-bold mb-2">Privacy Best Practices for Survivor Support:</h4>
          <ul className="list-disc ml-6 space-y-1">
            <li>Always prioritize survivor safety and autonomy</li>
            <li>Use the principle of least privilege for data access</li>
            <li>Implement privacy by design from the start</li>
            <li>Provide clear, accessible privacy policies</li>
            <li>Regularly audit and update privacy protections</li>
            <li>Train all staff on privacy and confidentiality</li>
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
              setSelectedMeasures([]);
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

  const scenario = privacyScenarios[currentScenario];

  return (
    <div className="bg-[#f9f7ff] rounded-lg shadow p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold mb-2 text-[#8f81d6]">Privacy Protection Lab</h3>
        <p className="text-sm text-gray-600 mb-2">
          Scenario {currentScenario + 1} of {privacyScenarios.length}
        </p>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-[#8f81d6] h-2 rounded-full" 
            style={{ width: `${((currentScenario + 1) / privacyScenarios.length) * 100}%` }}
          ></div>
        </div>
      </div>

      <div className="mb-6">
        <div className="bg-white border-l-4 border-[#8f81d6] p-4 rounded mb-4">
          <h4 className="font-bold mb-2">{scenario.title}</h4>
          <p className="text-sm text-gray-700 mb-3">{scenario.description}</p>
          
          <div className="bg-red-50 border-l-4 border-red-400 p-3 rounded mb-3">
            <h5 className="font-semibold text-red-800 mb-1">Current Situation (Privacy Risk):</h5>
            <p className="text-sm text-red-700 italic">"{scenario.currentSituation}"</p>
          </div>

          <div className="bg-orange-50 border-l-4 border-orange-400 p-3 rounded">
            <h5 className="font-semibold text-orange-800 mb-1">Privacy Risks:</h5>
            <div className="flex flex-wrap gap-1">
              {scenario.privacyRisks.map(risk => (
                <span key={risk} className="px-2 py-1 bg-orange-100 text-orange-800 text-xs rounded">
                  {risk}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mb-4">
          <h4 className="font-bold mb-2">Select the effective privacy protection measures:</h4>
          <div className="space-y-2">
            {scenario.protectionMeasures.map(measure => (
              <label key={measure.id} className="flex items-start space-x-3 cursor-pointer p-3 border rounded hover:bg-gray-50">
                <input
                  type="checkbox"
                  checked={selectedMeasures.includes(measure.id)}
                  onChange={() => handleMeasureToggle(measure.id)}
                  className="mt-1 rounded border-gray-300 text-[#8f81d6] focus:ring-[#8f81d6]"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium">{measure.text}</span>
                    <span className={`text-xs px-2 py-1 rounded ${getCategoryColor(measure.category)}`}>
                      {measure.category}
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
          Analyze Privacy Measures
        </button>
      )}

      {showAnalysis && (
        <div className="mb-6">
          <div className="bg-white border-l-4 border-[#8f81d6] p-4 rounded mb-4">
            <h4 className="font-bold mb-2">Privacy Analysis:</h4>
            <p className="text-sm text-gray-700 mb-3">{scenario.explanation}</p>
          </div>

          <div className="mb-4">
            <h4 className="font-bold mb-2">Privacy Protection Measures:</h4>
            <div className="space-y-2">
              {scenario.protectionMeasures.map(measure => (
                <div 
                  key={measure.id}
                  className={`p-3 rounded border ${
                    measure.isEffective
                      ? selectedMeasures.includes(measure.id)
                        ? 'bg-green-50 border-green-200'
                        : 'bg-yellow-50 border-yellow-200'
                      : selectedMeasures.includes(measure.id)
                        ? 'bg-red-50 border-red-200'
                        : 'bg-gray-50 border-gray-200'
                  }`}
                >
                  <div className="flex items-start justify-between mb-1">
                    <span className="text-sm font-medium">{measure.text}</span>
                    <div className="flex items-center space-x-2">
                      <span className={`text-xs px-2 py-1 rounded ${getCategoryColor(measure.category)}`}>
                        {measure.category}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded ${
                        measure.isEffective
                          ? selectedMeasures.includes(measure.id)
                            ? 'bg-green-100 text-green-800'
                            : 'bg-yellow-100 text-yellow-800'
                          : selectedMeasures.includes(measure.id)
                            ? 'bg-red-100 text-red-800'
                            : 'bg-gray-100 text-gray-600'
                      }`}>
                        {measure.isEffective ? 'Effective' : 'Ineffective'}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600">{measure.reasoning}</p>
                </div>
              ))}
            </div>
          </div>

          <button
            className="w-full px-6 py-3 rounded bg-[#b7a4f9] text-white font-semibold hover:bg-[#8f81d6] transition-colors"
            onClick={nextScenario}
          >
            {currentScenario === privacyScenarios.length - 1 ? 'Complete Lab' : 'Next Scenario'}
          </button>
        </div>
      )}
    </div>
  );
} 