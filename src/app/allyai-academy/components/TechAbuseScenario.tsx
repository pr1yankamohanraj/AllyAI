"use client";
import React, { useState } from "react";

interface TechAbuseCase {
  id: number;
  title: string;
  description: string;
  scenario: string;
  techType: 'spyware' | 'social' | 'financial' | 'surveillance' | 'harassment';
  severity: 'low' | 'medium' | 'high' | 'critical';
  symptoms: string[];
  redFlags: string[];
  actions: Action[];
  resources: string[];
}

interface Action {
  id: number;
  title: string;
  description: string;
  isImmediate: boolean;
  isCorrect: boolean;
  explanation: string;
  priority: number;
}

const techAbuseCases: TechAbuseCase[] = [
  {
    id: 1,
    title: "Spyware on Your Phone",
    description: "Your phone is behaving strangely and you suspect it's been compromised",
    scenario: "Your phone has been acting strangely lately. Apps open by themselves, your battery drains quickly, and you notice your location is being shared even when you turn it off. Your ex-partner had access to your phone recently and has been making comments about things you haven't told anyone.",
    techType: 'spyware',
    severity: 'critical',
    symptoms: [
      "Battery drains unusually fast",
      "Apps open/close without touching them",
      "Location services turn on by themselves",
      "Phone gets hot when not in use",
      "Strange text messages or notifications"
    ],
    redFlags: [
      "Someone had physical access to your phone",
      "They know private information you haven't shared",
      "Your phone behavior changed after they accessed it",
      "They seem to know your location or activities"
    ],
    actions: [
      {
        id: 1,
        title: "Immediately stop using the phone for sensitive information",
        description: "Don't access banking, email, or share personal details",
        isImmediate: true,
        isCorrect: true,
        explanation: "This is critical - spyware can capture passwords, messages, and personal information. Stop using it for anything sensitive immediately.",
        priority: 1
      },
      {
        id: 2,
        title: "Factory reset the phone",
        description: "Wipe all data and start fresh",
        isImmediate: false,
        isCorrect: true,
        explanation: "Factory reset removes most spyware, but should be done after securing other accounts and getting a new phone if possible.",
        priority: 3
      },
      {
        id: 3,
        title: "Contact your phone carrier",
        description: "Report the issue and get a new SIM card",
        isImmediate: true,
        isCorrect: true,
        explanation: "Your carrier can help secure your account and provide a new SIM card to prevent further access.",
        priority: 2
      },
      {
        id: 4,
        title: "Continue using the phone normally",
        description: "It's probably just a software glitch",
        isImmediate: false,
        isCorrect: false,
        explanation: "Never ignore signs of spyware - it can lead to serious privacy violations and safety risks.",
        priority: 0
      }
    ],
    resources: [
      "National Network to End Domestic Violence Tech Safety",
      "Local domestic violence shelter tech support",
      "Phone carrier security department",
      "Digital security expert consultation"
    ]
  },
  {
    id: 2,
    title: "Social Media Stalking & Harassment",
    description: "Coordinated harassment across multiple social media platforms",
    scenario: "You're being harassed by multiple fake accounts across Instagram, Facebook, and Twitter. They're posting threatening comments, sharing your photos without permission, and trying to contact your friends and family. The harassment started after you reported your assault.",
    techType: 'social',
    severity: 'high',
    symptoms: [
      "Multiple fake accounts following you",
      "Threatening comments on your posts",
      "Your photos shared without permission",
      "Harassment of your friends and family",
      "Coordinated attacks across platforms"
    ],
    redFlags: [
      "Harassment started after reporting assault",
      "Multiple accounts with similar behavior patterns",
      "Attempts to isolate you from support network",
      "Sharing private information publicly"
    ],
    actions: [
      {
        id: 1,
        title: "Document everything with screenshots",
        description: "Take screenshots of all harassment before blocking",
        isImmediate: true,
        isCorrect: true,
        explanation: "Documentation is crucial for legal action. Screenshot everything before taking any action.",
        priority: 1
      },
      {
        id: 2,
        title: "Report to each platform's safety team",
        description: "Use platform reporting tools for harassment",
        isImmediate: true,
        isCorrect: true,
        explanation: "Platforms have policies against harassment and can remove accounts and content.",
        priority: 2
      },
      {
        id: 3,
        title: "Make all accounts private",
        description: "Limit who can see your content",
        isImmediate: true,
        isCorrect: true,
        explanation: "Privacy settings can help reduce harassment and protect your information.",
        priority: 2
      },
      {
        id: 4,
        title: "Engage with the harassers to defend yourself",
        description: "Respond to comments to set the record straight",
        isImmediate: false,
        isCorrect: false,
        explanation: "Engaging with harassers usually escalates the situation and gives them more content to use against you.",
        priority: 0
      }
    ],
    resources: [
      "Platform safety centers",
      "Cyber Civil Rights Initiative",
      "Local law enforcement cybercrime unit",
      "Digital harassment support groups"
    ]
  },
  {
    id: 3,
    title: "Financial Tech Abuse",
    description: "Someone is using technology to control your finances",
    scenario: "Your bank account has been compromised. Someone is monitoring your transactions, making unauthorized purchases, and has access to your online banking. They're using this information to control your spending and threaten you with financial ruin.",
    techType: 'financial',
    severity: 'critical',
    symptoms: [
      "Unauthorized transactions on your accounts",
      "Someone knows your spending patterns",
      "Banking passwords changed without your knowledge",
      "Threats about your financial situation",
      "Access to your credit cards or accounts"
    ],
    redFlags: [
      "Someone has your banking passwords",
      "They threaten to ruin you financially",
      "Unauthorized access to financial accounts",
      "They use financial information to control you"
    ],
    actions: [
      {
        id: 1,
        title: "Immediately contact your bank",
        description: "Report fraud and freeze accounts",
        isImmediate: true,
        isCorrect: true,
        explanation: "Banks can freeze accounts and investigate fraud immediately to protect your money.",
        priority: 1
      },
      {
        id: 2,
        title: "Change all passwords and enable 2FA",
        description: "Secure all financial accounts",
        isImmediate: true,
        isCorrect: true,
        explanation: "Strong passwords and two-factor authentication are essential for financial security.",
        priority: 2
      },
      {
        id: 3,
        title: "Contact credit bureaus",
        description: "Place fraud alerts on your credit",
        isImmediate: true,
        isCorrect: true,
        explanation: "Fraud alerts can prevent new accounts from being opened in your name.",
        priority: 2
      },
      {
        id: 4,
        title: "Wait to see if the problem resolves itself",
        description: "Maybe it's just a temporary glitch",
        isImmediate: false,
        isCorrect: false,
        explanation: "Financial abuse is serious and requires immediate action. Don't wait to protect your finances.",
        priority: 0
      }
    ],
    resources: [
      "Bank fraud departments",
      "Credit bureaus",
      "Financial abuse hotlines",
      "Identity theft protection services"
    ]
  },
  {
    id: 4,
    title: "Smart Home Surveillance",
    description: "Your home devices are being used to monitor you",
    scenario: "You suspect your smart home devices are being used to spy on you. Your ex-partner set up your smart speakers, security cameras, and smart locks. You've noticed the cameras moving when you're alone, and they seem to know details about your daily routine.",
    techType: 'surveillance',
    severity: 'high',
    symptoms: [
      "Cameras move or activate unexpectedly",
      "Smart speakers respond to commands you didn't give",
      "Someone knows your private conversations",
      "Devices turn on/off without your input",
      "Your routine is being monitored"
    ],
    redFlags: [
      "Someone else set up your smart devices",
      "They know private conversations or activities",
      "Devices behave differently when you're alone",
      "They reference information only your devices would know"
    ],
    actions: [
      {
        id: 1,
        title: "Disconnect all smart devices immediately",
        description: "Unplug cameras, speakers, and smart devices",
        isImmediate: true,
        isCorrect: true,
        explanation: "Physical disconnection is the fastest way to stop surveillance and regain privacy.",
        priority: 1
      },
      {
        id: 2,
        title: "Reset all device passwords",
        description: "Change passwords and remove unauthorized access",
        isImmediate: true,
        isCorrect: true,
        explanation: "New passwords will prevent further access to your devices.",
        priority: 2
      },
      {
        id: 3,
        title: "Contact device manufacturers",
        description: "Report unauthorized access and get support",
        isImmediate: false,
        isCorrect: true,
        explanation: "Manufacturers can help secure your devices and provide guidance.",
        priority: 3
      },
      {
        id: 4,
        title: "Continue using devices normally",
        description: "It's probably just your imagination",
        isImmediate: false,
        isCorrect: false,
        explanation: "Smart home surveillance is a real threat and should be taken seriously.",
        priority: 0
      }
    ],
    resources: [
      "Device manufacturer support",
      "Smart home security experts",
      "Domestic violence tech safety resources",
      "Privacy protection services"
    ]
  },
  {
    id: 5,
    title: "GPS Tracking & Location Monitoring",
    description: "Your location is being tracked without your knowledge",
    scenario: "You suspect your car or phone is being tracked. Your ex-partner always seems to know where you are, even when you haven't told anyone. They've shown up at places you didn't plan to go, and they reference your movements in conversations.",
    techType: 'surveillance',
    severity: 'high',
    symptoms: [
      "Someone knows your location without being told",
      "They show up at unexpected places",
      "Your phone or car battery drains quickly",
      "Unknown apps or devices on your phone",
      "They reference your movements in conversations"
    ],
    redFlags: [
      "They know locations you haven't shared",
      "They show up at random places you visit",
      "Your devices have been in their possession",
      "They reference your movements accurately"
    ],
    actions: [
      {
        id: 1,
        title: "Check for tracking devices",
        description: "Search your car and belongings for GPS trackers",
        isImmediate: true,
        isCorrect: true,
        explanation: "Physical tracking devices are often hidden in cars, bags, or personal items.",
        priority: 1
      },
      {
        id: 2,
        title: "Turn off location services",
        description: "Disable GPS and location tracking on devices",
        isImmediate: true,
        isCorrect: true,
        explanation: "Disabling location services can prevent digital tracking.",
        priority: 2
      },
      {
        id: 3,
        title: "Contact law enforcement",
        description: "Report stalking and request investigation",
        isImmediate: true,
        isCorrect: true,
        explanation: "GPS tracking without consent is illegal in most jurisdictions.",
        priority: 2
      },
      {
        id: 4,
        title: "Confront them about the tracking",
        description: "Ask them directly if they're following you",
        isImmediate: false,
        isCorrect: false,
        explanation: "Confrontation can escalate the situation and put you at greater risk.",
        priority: 0
      }
    ],
    resources: [
      "Local law enforcement",
      "Stalking prevention resources",
      "GPS detection services",
      "Safety planning advocates"
    ]
  }
];

export default function TechAbuseScenario({ onComplete }: { onComplete?: () => void }) {
  const [currentCase, setCurrentCase] = useState(0);
  const [selectedActions, setSelectedActions] = useState<number[]>([]);
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [score, setScore] = useState(0);

  const abuseCase = techAbuseCases[currentCase];

  const handleActionSelect = (actionId: number) => {
    if (selectedActions.includes(actionId)) {
      setSelectedActions(prev => prev.filter(id => id !== actionId));
    } else {
      setSelectedActions(prev => [...prev, actionId]);
    }
  };

  const analyzeActions = () => {
    const correctActions = abuseCase.actions.filter(action => action.isCorrect);
    const selectedCorrect = selectedActions.filter(actionId => 
      abuseCase.actions.find(action => action.id === actionId)?.isCorrect
    );
    
    const scoreForCase = (selectedCorrect.length / correctActions.length) * 100;
    setScore(prev => prev + scoreForCase);
    setShowAnalysis(true);
  };

  const nextCase = () => {
    if (currentCase < techAbuseCases.length - 1) {
      setCurrentCase(prev => prev + 1);
      setSelectedActions([]);
      setShowAnalysis(false);
    } else {
      setCompleted(true);
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'text-red-600 bg-red-100 border-red-300';
      case 'high': return 'text-orange-600 bg-orange-100 border-orange-300';
      case 'medium': return 'text-yellow-600 bg-yellow-100 border-yellow-300';
      case 'low': return 'text-green-600 bg-green-100 border-green-300';
      default: return 'text-gray-600 bg-gray-100 border-gray-300';
    }
  };

  const getTechTypeIcon = (type: string) => {
    switch (type) {
      case 'spyware': return '📱';
      case 'social': return '💻';
      case 'financial': return '💰';
      case 'surveillance': return '📹';
      case 'harassment': return '🚨';
      default: return '🔧';
    }
  };

  if (completed) {
    const averageScore = score / techAbuseCases.length;
    
    return (
      <div className="bg-[#f9f7ff] rounded-lg shadow p-6">
        <h3 className="text-xl font-bold mb-4 text-[#8f81d6]">Technology Safety Assessment Complete!</h3>
        
        <div className="mb-6">
          <p className="text-lg mb-2">Your Safety Score: {averageScore.toFixed(0)}%</p>
          <div className="w-full bg-gray-200 rounded-full h-2.5 mb-4">
            <div 
              className="bg-[#8f81d6] h-2.5 rounded-full" 
              style={{ width: `${averageScore}%` }}
            ></div>
          </div>
        </div>

        <div className="mb-6">
          <h4 className="font-bold mb-2">Technology Safety Principles:</h4>
          <ul className="list-disc ml-6 space-y-1">
            <li>Trust your instincts - if something feels wrong, it probably is</li>
            <li>Never share passwords or give device access to others</li>
            <li>Regularly check devices for unauthorized access</li>
            <li>Use strong, unique passwords and two-factor authentication</li>
            <li>Document all suspicious activity for legal purposes</li>
            <li>Seek professional help for complex tech abuse situations</li>
            <li>Prioritize your safety over convenience</li>
          </ul>
        </div>

        <div className="mb-6">
          <h4 className="font-bold mb-2">Emergency Tech Safety Resources:</h4>
          <ul className="list-disc ml-6 space-y-1">
            <li><strong>National Network to End Domestic Violence:</strong> Tech safety resources and support</li>
            <li><strong>Cyber Civil Rights Initiative:</strong> Digital harassment and abuse support</li>
            <li><strong>Local Domestic Violence Shelters:</strong> Tech safety assistance</li>
            <li><strong>Digital Security Experts:</strong> Professional tech safety consultation</li>
            <li><strong>Law Enforcement Cybercrime Units:</strong> Report tech-facilitated abuse</li>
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
              setCurrentCase(0);
              setSelectedActions([]);
              setShowAnalysis(false);
              setCompleted(false);
              setScore(0);
            }}
          >
            Retry Activity
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#f9f7ff] rounded-lg shadow p-6">
      <h3 className="text-xl font-bold mb-4 text-[#8f81d6]">Technology Safety Assessment</h3>
      
      <div className="mb-4">
        <p className="text-sm text-gray-600">
          Case {currentCase + 1} of {techAbuseCases.length}: {abuseCase.title}
        </p>
      </div>

      <div className="bg-white rounded-lg p-4 mb-6">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-2xl">{getTechTypeIcon(abuseCase.techType)}</span>
          <div>
            <h4 className="font-bold">{abuseCase.title}</h4>
            <p className="text-sm text-gray-600">{abuseCase.description}</p>
          </div>
        </div>
        
        <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getSeverityColor(abuseCase.severity)}`}>
          {abuseCase.severity.toUpperCase()} RISK
        </div>
        
        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
          <h5 className="font-semibold mb-2">Scenario:</h5>
          <p className="text-sm text-gray-700">{abuseCase.scenario}</p>
        </div>
      </div>

      {!showAnalysis ? (
        <>
          <div className="mb-6">
            <h4 className="font-bold mb-3">Warning Signs & Symptoms:</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {abuseCase.symptoms.map((symptom, index) => (
                <div key={index} className="bg-red-50 border border-red-200 rounded-lg p-3">
                  <p className="text-sm text-red-700">• {symptom}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <h4 className="font-bold mb-3">Red Flags:</h4>
            <div className="space-y-2">
              {abuseCase.redFlags.map((flag, index) => (
                <div key={index} className="bg-orange-50 border border-orange-200 rounded-lg p-3">
                  <p className="text-sm text-orange-700">⚠️ {flag}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <h4 className="font-bold mb-3">What actions would you take? (Select all that apply):</h4>
            <div className="space-y-3">
              {abuseCase.actions.map((action) => (
                <button
                  key={action.id}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                    selectedActions.includes(action.id)
                      ? 'border-[#8f81d6] bg-[#f0edff]'
                      : 'border-gray-300 bg-white hover:border-gray-400'
                  }`}
                  onClick={() => handleActionSelect(action.id)}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h5 className="font-semibold">{action.title}</h5>
                      <p className="text-sm text-gray-600">{action.description}</p>
                    </div>
                    {action.isImmediate && (
                      <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded">IMMEDIATE</span>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <button
            className={`w-full px-6 py-3 rounded-lg font-semibold transition-colors ${
              selectedActions.length > 0
                ? 'bg-[#b7a4f9] text-white hover:bg-[#8f81d6]'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
            onClick={analyzeActions}
            disabled={selectedActions.length === 0}
          >
            Analyze My Response
          </button>
        </>
      ) : (
        <div className="mb-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
            <h4 className="font-bold text-blue-800 mb-2">Analysis of Your Actions:</h4>
            <div className="space-y-3">
              {abuseCase.actions
                .filter(action => selectedActions.includes(action.id))
                .sort((a, b) => b.priority - a.priority)
                .map((action) => (
                  <div key={action.id} className={`p-3 rounded-lg ${
                    action.isCorrect ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
                  }`}>
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`text-lg ${action.isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                        {action.isCorrect ? '✓' : '✗'}
                      </span>
                      <span className="font-semibold">{action.title}</span>
                    </div>
                    <p className="text-sm">{action.explanation}</p>
                  </div>
                ))}
            </div>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
            <h4 className="font-bold text-green-800 mb-2">Additional Resources:</h4>
            <ul className="list-disc ml-6 text-green-700 text-sm space-y-1">
              {abuseCase.resources.map((resource, index) => (
                <li key={index}>{resource}</li>
              ))}
            </ul>
          </div>

          <button
            className="w-full bg-[#b7a4f9] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#8f81d6] transition-colors"
            onClick={nextCase}
          >
            {currentCase < techAbuseCases.length - 1 ? 'Next Case' : 'Complete Assessment'}
          </button>
        </div>
      )}

      <div className="text-sm text-gray-600">
        Progress: {currentCase + 1}/{techAbuseCases.length} cases
      </div>
    </div>
  );
} 