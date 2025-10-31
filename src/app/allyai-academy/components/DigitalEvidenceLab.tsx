"use client";
import React, { useState } from "react";

interface EvidenceItem {
  id: string;
  type: 'text' | 'screenshot' | 'email' | 'location' | 'call' | 'social';
  title: string;
  description: string;
  content: string;
  timestamp: string;
  importance: 'critical' | 'high' | 'medium' | 'low';
  collected: boolean;
  notes: string;
}

interface EvidenceStep {
  id: number;
  title: string;
  description: string;
  task: string;
  evidenceItems: EvidenceItem[];
  tips: string[];
  completed: boolean;
}

const evidenceSteps: EvidenceStep[] = [
  {
    id: 1,
    title: "Documenting Threatening Messages",
    description: "Learn to properly capture and preserve threatening digital communications",
    task: "You've received threatening messages from your perpetrator. Document them properly for legal use.",
    evidenceItems: [
      {
        id: "msg1",
        type: "text",
        title: "Threatening Text Message",
        description: "Direct threat via SMS",
        content: "I know where you live. If you tell anyone what happened, I'll make sure everyone knows you're lying. You'll regret this.",
        timestamp: "2024-01-15 14:30",
        importance: "critical",
        collected: false,
        notes: ""
      },
      {
        id: "msg2",
        type: "social",
        title: "Social Media Threat",
        description: "Threatening comment on social media",
        content: "You think you can just accuse me and get away with it? Think again. I have evidence that will destroy you.",
        timestamp: "2024-01-15 16:45",
        importance: "high",
        collected: false,
        notes: ""
      }
    ],
    tips: [
      "Take screenshots of the entire conversation, not just individual messages",
      "Include the date and time in your screenshots",
      "Save the original device if possible",
      "Document the phone number or username of the sender",
      "Note any patterns in timing or frequency"
    ],
    completed: false
  },
  {
    id: 2,
    title: "Capturing Location Evidence",
    description: "Document location-based harassment and stalking incidents",
    task: "Your perpetrator has been showing up at places you frequent. Document these incidents.",
    evidenceItems: [
      {
        id: "loc1",
        type: "location",
        title: "Stalking Incident at Coffee Shop",
        description: "Perpetrator appeared at regular coffee shop",
        content: "Perpetrator appeared at Starbucks on Main St. at 8:30 AM. I was there for my usual morning coffee. They sat at a table across from me and stared for 20 minutes before leaving.",
        timestamp: "2024-01-16 08:30",
        importance: "high",
        collected: false,
        notes: ""
      },
      {
        id: "loc2",
        type: "location",
        title: "Following Incident",
        description: "Perpetrator followed me home from work",
        content: "Perpetrator followed my car from work parking lot. They maintained 2-3 car distance for 15 minutes until I pulled into police station parking lot.",
        timestamp: "2024-01-17 17:15",
        importance: "critical",
        collected: false,
        notes: ""
      }
    ],
    tips: [
      "Document exact times, dates, and locations",
      "Take photos if safe to do so",
      "Note any witnesses present",
      "Record your route and their behavior",
      "Report to police immediately for serious incidents"
    ],
    completed: false
  },
  {
    id: 3,
    title: "Email and Digital Communication Evidence",
    description: "Preserve email threats and digital harassment",
    task: "You've received threatening emails and digital communications. Preserve them properly.",
    evidenceItems: [
      {
        id: "email1",
        type: "email",
        title: "Threatening Email",
        description: "Direct threat via email",
        content: "Subject: You made a big mistake\n\nI know you reported me to the police. You have no evidence. I'll make sure you regret this decision. Watch your back.",
        timestamp: "2024-01-18 09:20",
        importance: "critical",
        collected: false,
        notes: ""
      },
      {
        id: "email2",
        type: "email",
        title: "Harassment Email",
        description: "Continued harassment via email",
        content: "Subject: You can't hide forever\n\nI know where you work. I know where you live. You can't escape what you started. Drop the charges or face the consequences.",
        timestamp: "2024-01-19 11:45",
        importance: "high",
        collected: false,
        notes: ""
      }
    ],
    tips: [
      "Save emails in their original format",
      "Print hard copies as backup",
      "Document email headers and metadata",
      "Don't delete any emails, even if they're upsetting",
      "Forward important emails to a secure backup account"
    ],
    completed: false
  },
  {
    id: 4,
    title: "Call Logs and Phone Evidence",
    description: "Document unwanted calls and phone harassment",
    task: "Your perpetrator has been calling repeatedly. Document these calls for evidence.",
    evidenceItems: [
      {
        id: "call1",
        type: "call",
        title: "Repeated Unwanted Calls",
        description: "Multiple calls from perpetrator",
        content: "Received 15 calls from perpetrator's number between 8 PM and 11 PM. Each call lasted 2-3 seconds before hanging up. No voicemails left.",
        timestamp: "2024-01-20 20:00-23:00",
        importance: "medium",
        collected: false,
        notes: ""
      },
      {
        id: "call2",
        type: "call",
        title: "Threatening Voicemail",
        description: "Threatening message left on voicemail",
        content: "Voicemail: 'You think you can just ignore me? I know where you are right now. You better answer your phone or you'll regret it.'",
        timestamp: "2024-01-21 14:30",
        importance: "critical",
        collected: false,
        notes: ""
      }
    ],
    tips: [
      "Save call logs from your phone carrier",
      "Record threatening voicemails",
      "Document the frequency and timing of calls",
      "Note any patterns in calling behavior",
      "Contact your phone carrier for detailed records"
    ],
    completed: false
  },
  {
    id: 5,
    title: "Social Media and Online Evidence",
    description: "Capture social media harassment and online threats",
    task: "Your perpetrator is harassing you on social media platforms. Document this evidence.",
    evidenceItems: [
      {
        id: "social1",
        type: "social",
        title: "Facebook Harassment",
        description: "Harassing posts and comments",
        content: "Perpetrator posted: 'Some people will do anything for attention. Making false accusations is a serious crime. #justice #truth' with a photo of me tagged.",
        timestamp: "2024-01-22 19:15",
        importance: "high",
        collected: false,
        notes: ""
      },
      {
        id: "social2",
        type: "social",
        title: "Instagram Stalking",
        description: "Multiple fake accounts following",
        content: "Created 5 fake Instagram accounts following me. Each account posts threatening comments on my photos. Accounts: stalker1, stalker2, stalker3, etc.",
        timestamp: "2024-01-23 10:00",
        importance: "medium",
        collected: false,
        notes: ""
      }
    ],
    tips: [
      "Take screenshots of all harassing content",
      "Document the URLs and usernames",
      "Report harassment to the platform",
      "Save the original posts before they're deleted",
      "Note any coordinated harassment from multiple accounts"
    ],
    completed: false
  }
];

export default function DigitalEvidenceLab({ onComplete }: { onComplete?: () => void }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [evidencePortfolio, setEvidencePortfolio] = useState<EvidenceItem[]>([]);
  const [currentEvidenceItem, setCurrentEvidenceItem] = useState<EvidenceItem | null>(null);
  const [showEvidenceModal, setShowEvidenceModal] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [stepNotes, setStepNotes] = useState<{[key: string]: string}>({});

  const step = evidenceSteps[currentStep];

  const collectEvidence = (evidenceItem: EvidenceItem) => {
    setCurrentEvidenceItem(evidenceItem);
    setShowEvidenceModal(true);
  };

  const addToPortfolio = (evidenceItem: EvidenceItem, notes: string) => {
    const updatedItem = { ...evidenceItem, collected: true, notes };
    setEvidencePortfolio(prev => [...prev, updatedItem]);
    setShowEvidenceModal(false);
    setCurrentEvidenceItem(null);
  };

  const completeStep = () => {
    const stepEvidence = step.evidenceItems.filter(item => 
      evidencePortfolio.some(collected => collected.id === item.id)
    );
    
    if (stepEvidence.length >= step.evidenceItems.length * 0.8) { // 80% completion threshold
      setCurrentStep(prev => prev + 1);
      if (currentStep === evidenceSteps.length - 1) {
        setCompleted(true);
      }
    }
  };

  const getImportanceColor = (importance: string) => {
    switch (importance) {
      case 'critical': return 'text-red-600 bg-red-100 border-red-300';
      case 'high': return 'text-orange-600 bg-orange-100 border-orange-300';
      case 'medium': return 'text-yellow-600 bg-yellow-100 border-yellow-300';
      case 'low': return 'text-green-600 bg-green-100 border-green-300';
      default: return 'text-gray-600 bg-gray-100 border-gray-300';
    }
  };

  const getEvidenceTypeIcon = (type: string) => {
    switch (type) {
      case 'text': return '📱';
      case 'screenshot': return '📸';
      case 'email': return '📧';
      case 'location': return '📍';
      case 'call': return '📞';
      case 'social': return '💻';
      default: return '📄';
    }
  };

  if (completed) {
    const totalEvidence = evidencePortfolio.length;
    const criticalEvidence = evidencePortfolio.filter(item => item.importance === 'critical').length;
    
    return (
      <div className="bg-[#f9f7ff] rounded-lg shadow p-6">
        <h3 className="text-xl font-bold mb-4 text-[#8f81d6]">Evidence Collection & Documentation Workshop Complete!</h3>
        
        <div className="mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="bg-white rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-[#8f81d6]">{totalEvidence}</div>
              <div className="text-sm text-gray-600">Evidence Items Collected</div>
            </div>
            <div className="bg-white rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-red-600">{criticalEvidence}</div>
              <div className="text-sm text-gray-600">Critical Evidence</div>
            </div>
            <div className="bg-white rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-green-600">{evidenceSteps.length}</div>
              <div className="text-sm text-gray-600">Steps Completed</div>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <h4 className="font-bold mb-2">Your Evidence Portfolio:</h4>
          <div className="space-y-2 max-h-60 overflow-y-auto">
            {evidencePortfolio.map((item) => (
              <div key={item.id} className={`p-3 rounded-lg border ${getImportanceColor(item.importance)}`}>
                <div className="flex items-center gap-2">
                  <span>{getEvidenceTypeIcon(item.type)}</span>
                  <span className="font-semibold">{item.title}</span>
                  <span className="text-xs bg-white px-2 py-1 rounded">{item.importance}</span>
                </div>
                <p className="text-sm mt-1">{item.description}</p>
                {item.notes && (
                  <p className="text-xs mt-1 italic">Notes: {item.notes}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <h4 className="font-bold mb-2">Key Evidence Collection Principles:</h4>
          <ul className="list-disc ml-6 space-y-1">
            <li>Document everything immediately - don't wait</li>
            <li>Preserve evidence in multiple formats (screenshots, prints, digital)</li>
            <li>Include timestamps and context with all evidence</li>
            <li>Store evidence securely and make backups</li>
            <li>Don't delete anything, even if it's upsetting</li>
            <li>Work with law enforcement to ensure evidence is admissible</li>
            <li>Consider consulting with a legal advocate</li>
          </ul>
        </div>

        <div className="space-y-3">
          <button
            className="bg-[#b7a4f9] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#8f81d6] transition-colors"
            onClick={onComplete}
          >
            Complete Activity
          </button>
          <button
            className="bg-gray-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-600 transition-colors block w-full"
            onClick={() => {
              setCurrentStep(0);
              setEvidencePortfolio([]);
              setCurrentEvidenceItem(null);
              setShowEvidenceModal(false);
              setCompleted(false);
              setStepNotes({});
            }}
          >
            Retry Activity
          </button>
        </div>
      </div>
    );
  }

  if (showEvidenceModal && currentEvidenceItem) {
    return (
      <div className="bg-[#f9f7ff] rounded-lg shadow p-6">
        <h3 className="text-xl font-bold mb-4 text-[#8f81d6]">Collect Evidence</h3>
        
        <div className="bg-white rounded-lg p-4 mb-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">{getEvidenceTypeIcon(currentEvidenceItem.type)}</span>
            <div>
              <h4 className="font-bold">{currentEvidenceItem.title}</h4>
              <p className="text-sm text-gray-600">{currentEvidenceItem.description}</p>
            </div>
          </div>
          
          <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getImportanceColor(currentEvidenceItem.importance)}`}>
            {currentEvidenceItem.importance.toUpperCase()} PRIORITY
          </div>
          
          <div className="mt-4 p-3 bg-gray-50 rounded-lg">
            <h5 className="font-semibold mb-2">Evidence Content:</h5>
            <p className="text-sm text-gray-700">{currentEvidenceItem.content}</p>
            <p className="text-xs text-gray-500 mt-2">Timestamp: {currentEvidenceItem.timestamp}</p>
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium mb-2">Add Notes (Optional):</label>
          <textarea
            className="w-full p-3 border border-gray-300 rounded-lg"
            rows={3}
            placeholder="Add any additional context, observations, or notes about this evidence..."
            value={stepNotes[currentEvidenceItem.id] || ''}
            onChange={(e) => setStepNotes(prev => ({ ...prev, [currentEvidenceItem.id]: e.target.value }))}
          />
        </div>

        <div className="space-y-3">
          <button
            className="w-full bg-[#b7a4f9] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#8f81d6] transition-colors"
            onClick={() => addToPortfolio(currentEvidenceItem, stepNotes[currentEvidenceItem.id] || '')}
          >
            Add to Evidence Portfolio
          </button>
          <button
            className="w-full bg-gray-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-600 transition-colors"
            onClick={() => setShowEvidenceModal(false)}
          >
            Cancel
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#f9f7ff] rounded-lg shadow p-6">
             <h3 className="text-xl font-bold mb-4 text-[#8f81d6]">Evidence Collection & Documentation Workshop</h3>
      
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-sm text-gray-600">Step {currentStep + 1} of {evidenceSteps.length}</span>
          <div className="flex-1 bg-gray-200 rounded-full h-2">
            <div 
              className="bg-[#8f81d6] h-2 rounded-full" 
              style={{ width: `${((currentStep + 1) / evidenceSteps.length) * 100}%` }}
            ></div>
          </div>
        </div>
        
        <h4 className="text-lg font-bold mb-2">{step.title}</h4>
        <p className="text-gray-600 mb-4">{step.description}</p>
        
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <h5 className="font-bold text-blue-800 mb-2">Your Task:</h5>
          <p className="text-blue-700">{step.task}</p>
        </div>
      </div>

      <div className="mb-6">
        <h4 className="font-bold mb-3">Evidence to Collect:</h4>
        <div className="space-y-3">
          {step.evidenceItems.map((item) => {
            const isCollected = evidencePortfolio.some(collected => collected.id === item.id);
            return (
              <div 
                key={item.id} 
                className={`p-4 rounded-lg border-2 transition-all ${
                  isCollected 
                    ? 'border-green-300 bg-green-50' 
                    : 'border-gray-300 bg-white hover:border-[#8f81d6] cursor-pointer'
                }`}
                onClick={() => !isCollected && collectEvidence(item)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{getEvidenceTypeIcon(item.type)}</span>
                    <div>
                      <h5 className="font-semibold">{item.title}</h5>
                      <p className="text-sm text-gray-600">{item.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getImportanceColor(item.importance)}`}>
                      {item.importance}
                    </span>
                    {isCollected && <span className="text-green-600">✓</span>}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mb-6">
        <h4 className="font-bold mb-2">Evidence Collection Tips:</h4>
        <ul className="list-disc ml-6 space-y-1 text-sm">
          {step.tips.map((tip, index) => (
            <li key={index}>{tip}</li>
          ))}
        </ul>
      </div>

      <div className="flex justify-between items-center">
        <div className="text-sm text-gray-600">
          Evidence Collected: {evidencePortfolio.filter(item => 
            step.evidenceItems.some(stepItem => stepItem.id === item.id)
          ).length}/{step.evidenceItems.length}
        </div>
        
        <button
          className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
            evidencePortfolio.filter(item => 
              step.evidenceItems.some(stepItem => stepItem.id === item.id)
            ).length >= step.evidenceItems.length * 0.8
              ? 'bg-[#b7a4f9] text-white hover:bg-[#8f81d6]'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
          onClick={completeStep}
          disabled={evidencePortfolio.filter(item => 
            step.evidenceItems.some(stepItem => stepItem.id === item.id)
          ).length < step.evidenceItems.length * 0.8}
        >
          {currentStep === evidenceSteps.length - 1 ? 'Complete Lab' : 'Next Step'}
        </button>
      </div>
    </div>
  );
} 