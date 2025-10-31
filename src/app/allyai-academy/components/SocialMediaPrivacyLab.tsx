"use client";
import React, { useState } from "react";

interface PrivacySetting {
  id: number;
  name: string;
  description: string;
  currentSetting: string;
  safeSetting: string;
  explanation: string;
  riskLevel: 'low' | 'medium' | 'high';
}

interface ContentScenario {
  id: number;
  title: string;
  content: string;
  isSafe: boolean;
  riskLevel: 'low' | 'medium' | 'high';
  explanation: string;
  safeAlternative: string;
}

const privacySettings: PrivacySetting[] = [
  {
    id: 1,
    name: "Profile Visibility",
    description: "Who can see your profile information",
    currentSetting: "Public - Anyone can see my profile",
    safeSetting: "Private - Only approved followers can see my profile",
    explanation: "Public profiles allow perpetrators to easily find and monitor you. Private profiles give you control over who sees your information.",
    riskLevel: 'high'
  },
  {
    id: 2,
    name: "Location Sharing",
    description: "Whether your posts show your location",
    currentSetting: "On - All posts show my location",
    safeSetting: "Off - Never share location in posts",
    explanation: "Location sharing can help perpetrators track your movements and daily routines, putting you at risk.",
    riskLevel: 'high'
  },
  {
    id: 3,
    name: "Tagging Permissions",
    description: "Who can tag you in posts",
    currentSetting: "Anyone can tag me",
    safeSetting: "Only I can tag myself",
    explanation: "Unwanted tagging can expose you to harassment and make it easier for perpetrators to find your content.",
    riskLevel: 'medium'
  },
  {
    id: 4,
    name: "Message Requests",
    description: "Who can send you direct messages",
    currentSetting: "Anyone can message me",
    safeSetting: "Only people I follow can message me",
    explanation: "Open messaging allows perpetrators to contact you directly with threats or manipulation attempts.",
    riskLevel: 'high'
  },
  {
    id: 5,
    name: "Story Privacy",
    description: "Who can see your stories",
    currentSetting: "Public - Anyone can see my stories",
    safeSetting: "Close friends only",
    explanation: "Stories often contain personal details about your daily life that perpetrators can use to track you.",
    riskLevel: 'medium'
  }
];

const contentScenarios: ContentScenario[] = [
  {
    id: 1,
    title: "Sharing Daily Routine",
    content: "Just finished my morning run at Central Park! Same time tomorrow, same route. #morningroutine #fitness",
    isSafe: false,
    riskLevel: 'high',
    explanation: "This reveals your exact location, timing, and routine. Perpetrators can use this to predict where you'll be and when.",
    safeAlternative: "Had a great morning workout! Feeling energized for the day ahead. #selfcare #motivation"
  },
  {
    id: 2,
    title: "Posting About Legal Case",
    content: "Finally got my court date - March 15th at 2 PM. Justice will be served! #metoo #survivor",
    isSafe: false,
    riskLevel: 'high',
    explanation: "Never share specific details about legal cases publicly. This gives perpetrators information they can use to interfere.",
    safeAlternative: "Taking steps toward healing and justice. Grateful for the support of my community. #healing #strength"
  },
  {
    id: 3,
    title: "Sharing Support Group Info",
    content: "Survivor support group meets every Tuesday at 7 PM at the Community Center on Main St. New members welcome!",
    isSafe: false,
    riskLevel: 'high',
    explanation: "This exposes other survivors and their meeting location. Perpetrators could target the group or individual members.",
    safeAlternative: "Found an amazing support community. If you're looking for resources, DM me privately."
  },
  {
    id: 4,
    title: "Posting About Therapy",
    content: "Just left my therapy session with Dr. Sarah Johnson. She's helping me work through my trauma. #therapy #healing",
    isSafe: false,
    riskLevel: 'medium',
    explanation: "While therapy is important, sharing specific details can make you vulnerable to harassment or stalking.",
    safeAlternative: "Taking care of my mental health today. Therapy is such an important part of healing. #selfcare #mentalhealth"
  },
  {
    id: 5,
    title: "Sharing Safe Content",
    content: "Beautiful sunset tonight. Grateful for moments of peace and beauty. #gratitude #healing",
    isSafe: true,
    riskLevel: 'low',
    explanation: "This is safe content that doesn't reveal personal information, location, or sensitive details.",
    safeAlternative: "Beautiful sunset tonight. Grateful for moments of peace and beauty. #gratitude #healing"
  }
];

export default function SocialMediaPrivacyLab({ onComplete }: { onComplete?: () => void }) {
  const [currentStep, setCurrentStep] = useState<'intro' | 'privacy' | 'content' | 'complete'>('intro');
  const [currentPrivacySetting, setCurrentPrivacySetting] = useState(0);
  const [currentContentScenario, setCurrentContentScenario] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const [privacyScore, setPrivacyScore] = useState(0);
  const [contentScore, setContentScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const handlePrivacyChoice = (choseSafe: boolean) => {
    if (choseSafe) {
      setPrivacyScore(prev => prev + 1);
    }
    setShowExplanation(true);
  };

  const handleContentChoice = (choseSafe: boolean) => {
    if (choseSafe) {
      setContentScore(prev => prev + 1);
    }
    setShowExplanation(true);
  };

  const nextPrivacySetting = () => {
    if (currentPrivacySetting < privacySettings.length - 1) {
      setCurrentPrivacySetting(prev => prev + 1);
      setShowExplanation(false);
    } else {
      setCurrentStep('content');
      setShowExplanation(false);
    }
  };

  const nextContentScenario = () => {
    if (currentContentScenario < contentScenarios.length - 1) {
      setCurrentContentScenario(prev => prev + 1);
      setShowExplanation(false);
    } else {
      setCompleted(true);
    }
  };

  const getRiskColor = (riskLevel: string) => {
    switch (riskLevel) {
      case 'high': return 'text-red-600 bg-red-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  if (completed) {
    const totalScore = privacyScore + contentScore;
    const totalQuestions = privacySettings.length + contentScenarios.length;
    
    return (
      <div className="bg-[#f9f7ff] rounded-lg shadow p-6">
        <h3 className="text-xl font-bold mb-4 text-[#8f81d6]">Digital Privacy & Safety Workshop Complete!</h3>
        
        <div className="mb-6">
          <p className="text-lg mb-2">Your Score: {totalScore} out of {totalQuestions}</p>
          <div className="w-full bg-gray-200 rounded-full h-2.5 mb-4">
            <div 
              className="bg-[#8f81d6] h-2.5 rounded-full" 
              style={{ width: `${(totalScore / totalQuestions) * 100}%` }}
            ></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="bg-white rounded-lg p-4">
              <h4 className="font-bold mb-2">Privacy Settings: {privacyScore}/{privacySettings.length}</h4>
              <p className="text-sm text-gray-600">How well you identified safe privacy settings</p>
            </div>
            <div className="bg-white rounded-lg p-4">
              <h4 className="font-bold mb-2">Content Sharing: {contentScore}/{contentScenarios.length}</h4>
              <p className="text-sm text-gray-600">How well you identified safe content to share</p>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <h4 className="font-bold mb-2">Key Takeaways:</h4>
          <ul className="list-disc ml-6 space-y-1">
            <li>Keep your profile private and only approve trusted followers</li>
            <li>Never share your location, daily routines, or specific times</li>
            <li>Avoid posting about legal cases, therapy sessions, or support group details</li>
            <li>Control who can message you and tag you in posts</li>
            <li>Think before posting - could this information be used against you?</li>
            <li>Document any harassment or stalking attempts for legal purposes</li>
          </ul>
        </div>

        <div className="mb-6">
          <h4 className="font-bold mb-2">Safe Social Media Practices:</h4>
          <ul className="list-disc ml-6 space-y-1">
            <li>Use strong, unique passwords for all social media accounts</li>
            <li>Enable two-factor authentication</li>
            <li>Regularly review and update your privacy settings</li>
            <li>Be selective about what you share and who you share it with</li>
            <li>Trust your instincts - if something feels unsafe, don't post it</li>
            <li>Keep evidence of any online harassment or stalking</li>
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
              setCurrentStep('intro');
              setCurrentPrivacySetting(0);
              setCurrentContentScenario(0);
              setShowExplanation(false);
              setPrivacyScore(0);
              setContentScore(0);
              setCompleted(false);
            }}
          >
            Retry Activity
          </button>
        </div>
      </div>
    );
  }

  if (currentStep === 'intro') {
    return (
      <div className="bg-[#f9f7ff] rounded-lg shadow p-6">
        <h3 className="text-xl font-bold mb-4 text-[#8f81d6]">Digital Privacy & Safety Workshop</h3>
        
        <div className="mb-6">
          <p className="text-lg mb-4">
            Learn how to protect your privacy and safety on social media as a sexual assault survivor.
          </p>
          
          <div className="bg-white rounded-lg p-4 mb-4">
            <h4 className="font-bold mb-2">What You'll Learn:</h4>
            <ul className="list-disc ml-6 space-y-1">
              <li>How to configure privacy settings to protect yourself</li>
              <li>What content is safe to share and what to avoid</li>
              <li>How to recognize potential risks in social media posts</li>
              <li>Best practices for maintaining online safety</li>
            </ul>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-bold text-blue-800 mb-2">Why This Matters:</h4>
            <p className="text-blue-700 text-sm">
              Perpetrators often use social media to monitor, harass, or gather information about survivors. 
              Learning to protect your privacy online is crucial for your safety and healing journey.
            </p>
          </div>
        </div>

        <button
          className="bg-[#b7a4f9] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#8f81d6] transition-colors"
          onClick={() => setCurrentStep('privacy')}
        >
          Start Privacy Settings Review
        </button>
      </div>
    );
  }

  if (currentStep === 'privacy') {
    const setting = privacySettings[currentPrivacySetting];
    
    return (
      <div className="bg-[#f9f7ff] rounded-lg shadow p-6">
        <h3 className="text-xl font-bold mb-4 text-[#8f81d6]">Privacy Settings Review</h3>
        
        <div className="mb-4">
          <p className="text-sm text-gray-600">
            Step {currentPrivacySetting + 1} of {privacySettings.length}: {setting.name}
          </p>
        </div>

        <div className="bg-white rounded-lg p-4 mb-6">
          <h4 className="font-bold mb-2">{setting.name}</h4>
          <p className="text-sm text-gray-600 mb-3">{setting.description}</p>
          
          <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
            <h5 className="font-semibold text-red-800 mb-1">Current Setting:</h5>
            <p className="text-red-700 text-sm">{setting.currentSetting}</p>
          </div>

          <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getRiskColor(setting.riskLevel)}`}>
            Risk Level: {setting.riskLevel.toUpperCase()}
          </div>
        </div>

        {!showExplanation ? (
          <div className="mb-6">
            <h4 className="font-bold mb-3">What should you change this setting to?</h4>
            <div className="space-y-3">
              <button
                className="w-full text-left bg-white border border-gray-300 rounded-lg p-3 hover:bg-gray-50 transition-colors"
                onClick={() => handlePrivacyChoice(true)}
              >
                <span className="font-semibold text-green-700">Safe Option:</span> {setting.safeSetting}
              </button>
              <button
                className="w-full text-left bg-white border border-gray-300 rounded-lg p-3 hover:bg-gray-50 transition-colors"
                onClick={() => handlePrivacyChoice(false)}
              >
                <span className="font-semibold text-red-700">Keep Current:</span> {setting.currentSetting}
              </button>
            </div>
          </div>
        ) : (
          <div className="mb-6">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
              <h4 className="font-bold text-blue-800 mb-2">Why This Matters:</h4>
              <p className="text-blue-700 text-sm">{setting.explanation}</p>
            </div>
            
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
              <h4 className="font-bold text-green-800 mb-2">Recommended Setting:</h4>
              <p className="text-green-700 text-sm">{setting.safeSetting}</p>
            </div>

            <button
              className="bg-[#b7a4f9] text-white px-6 py-2 rounded-lg font-semibold hover:bg-[#8f81d6] transition-colors"
              onClick={nextPrivacySetting}
            >
              {currentPrivacySetting < privacySettings.length - 1 ? 'Next Setting' : 'Continue to Content Review'}
            </button>
          </div>
        )}

        <div className="text-sm text-gray-600">
          Progress: {currentPrivacySetting + 1}/{privacySettings.length} privacy settings
          <br />
          Score: {privacyScore}/{privacySettings.length}
        </div>
      </div>
    );
  }

  if (currentStep === 'content') {
    const scenario = contentScenarios[currentContentScenario];
    
    return (
      <div className="bg-[#f9f7ff] rounded-lg shadow p-6">
        <h3 className="text-xl font-bold mb-4 text-[#8f81d6]">Content Sharing Review</h3>
        
        <div className="mb-4">
          <p className="text-sm text-gray-600">
            Scenario {currentContentScenario + 1} of {contentScenarios.length}: {scenario.title}
          </p>
        </div>

        <div className="bg-white rounded-lg p-4 mb-6">
          <h4 className="font-bold mb-2">{scenario.title}</h4>
          
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 mb-4">
            <p className="text-gray-800">{scenario.content}</p>
          </div>

          <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getRiskColor(scenario.riskLevel)}`}>
            Risk Level: {scenario.riskLevel.toUpperCase()}
          </div>
        </div>

        {!showExplanation ? (
          <div className="mb-6">
            <h4 className="font-bold mb-3">Is this content safe to share on social media?</h4>
            <div className="space-y-3">
              <button
                className="w-full text-left bg-white border border-gray-300 rounded-lg p-3 hover:bg-gray-50 transition-colors"
                onClick={() => handleContentChoice(scenario.isSafe)}
              >
                <span className="font-semibold text-green-700">Safe to Share</span>
              </button>
              <button
                className="w-full text-left bg-white border border-gray-300 rounded-lg p-3 hover:bg-gray-50 transition-colors"
                onClick={() => handleContentChoice(!scenario.isSafe)}
              >
                <span className="font-semibold text-red-700">Not Safe to Share</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="mb-6">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
              <h4 className="font-bold text-blue-800 mb-2">Explanation:</h4>
              <p className="text-blue-700 text-sm">{scenario.explanation}</p>
            </div>
            
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
              <h4 className="font-bold text-green-800 mb-2">Safe Alternative:</h4>
              <p className="text-green-700 text-sm">{scenario.safeAlternative}</p>
            </div>

            <button
              className="bg-[#b7a4f9] text-white px-6 py-2 rounded-lg font-semibold hover:bg-[#8f81d6] transition-colors"
              onClick={nextContentScenario}
            >
              {currentContentScenario < contentScenarios.length - 1 ? 'Next Scenario' : 'Complete Activity'}
            </button>
          </div>
        )}

        <div className="text-sm text-gray-600">
          Progress: {currentContentScenario + 1}/{contentScenarios.length} content scenarios
          <br />
          Score: {contentScore}/{contentScenarios.length}
        </div>
      </div>
    );
  }

  return null;
} 