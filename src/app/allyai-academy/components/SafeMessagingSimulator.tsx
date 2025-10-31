"use client";
import React, { useState } from "react";

interface Message {
  id: number;
  sender: string;
  content: string;
  timestamp: string;
  isSafe: boolean;
  riskLevel: 'low' | 'medium' | 'high';
  explanation: string;
  safeResponse?: string;
}

interface Scenario {
  id: number;
  title: string;
  description: string;
  messages: Message[];
  context: string;
  learningObjectives: string[];
}

const scenarios: Scenario[] = [
  {
    id: 1,
    title: "Legal Advocate Communication",
    description: "You're communicating with a legal advocate about your sexual assault case. Learn to identify secure communication practices and recognize potential security risks.",
    context: "You're working with a legal advocate on your sexual assault case. You need to share sensitive information while protecting your privacy and ensuring the perpetrator cannot intercept your communications.",
    learningObjectives: [
      "Identify secure messaging platforms for legal communications",
      "Recognize phishing attempts from fake legal services",
      "Understand how to verify the identity of legal professionals",
      "Learn safe practices for sharing sensitive case information"
    ],
    messages: [
      {
        id: 1,
        sender: "Legal Advocate",
        content: "Hi, I'm Sarah from Legal Aid Services. I received your case referral and would like to discuss your options. Can you tell me more about what happened?",
        timestamp: "10:30 AM",
        isSafe: false,
        riskLevel: 'high',
        explanation: "This could be a phishing attempt. Real legal advocates typically don't ask for case details in initial messages. They usually schedule a secure consultation first.",
        safeResponse: "I'd prefer to verify your identity first. Can you provide your official contact information and I'll call your office directly?"
      },
      {
        id: 2,
        sender: "Legal Advocate",
        content: "I'm calling from the Domestic Violence Legal Clinic. We have a secure consultation scheduled for tomorrow at 2 PM. Please confirm if this time works for you.",
        timestamp: "11:15 AM",
        isSafe: true,
        riskLevel: 'low',
        explanation: "This is a safe message - it references a scheduled appointment and doesn't ask for sensitive information.",
        safeResponse: "Yes, that time works. I'll call the clinic's main number to confirm the appointment details."
      },
      {
        id: 3,
        sender: "Legal Advocate",
        content: "Click this link to access your case documents: bit.ly/legal-docs-123",
        timestamp: "2:45 PM",
        isSafe: false,
        riskLevel: 'high',
        explanation: "Never click suspicious links, especially shortened URLs. Real legal services use secure portals, not random links.",
        safeResponse: "I'll access my documents through the official legal services portal instead."
      }
    ]
  },
  {
    id: 2,
    title: "Support Group Communication",
    description: "You're participating in an online support group for sexual assault survivors. Learn to protect your privacy while connecting with others.",
    context: "You've joined an online support group for sexual assault survivors. While connecting with others can be healing, you need to be careful about sharing personal information and recognizing potential risks.",
    learningObjectives: [
      "Protect personal information in group settings",
      "Recognize when group members might be perpetrators or their supporters",
      "Use secure communication practices in support groups",
      "Know when to report suspicious activity"
    ],
    messages: [
      {
        id: 1,
        sender: "Support Group Member",
        content: "Hi everyone, I'm new here. I'm looking for support after my assault last month. Can anyone recommend good therapists in the area?",
        timestamp: "9:20 AM",
        isSafe: true,
        riskLevel: 'low',
        explanation: "This is a reasonable request for support group information, though it's always good to be cautious about sharing location details.",
        safeResponse: "Welcome! I'd recommend contacting the group moderator privately for therapist recommendations to protect everyone's privacy."
      },
      {
        id: 2,
        sender: "Support Group Member",
        content: "What's your real name and where do you live? I want to make sure you're not lying about being a survivor.",
        timestamp: "10:05 AM",
        isSafe: false,
        riskLevel: 'high',
        explanation: "This is suspicious behavior. Real survivors don't demand personal information from others. This could be a perpetrator trying to gather information.",
        safeResponse: "I don't share personal information in group settings. Please contact the moderator if you have concerns."
      },
      {
        id: 3,
        sender: "Support Group Member",
        content: "I'm going through something similar. Would you like to chat privately? I can help you through this.",
        timestamp: "10:30 AM",
        isSafe: false,
        riskLevel: 'medium',
        explanation: "While this might be genuine, be cautious of private chat requests from new group members. Perpetrators often try to isolate survivors.",
        safeResponse: "I prefer to keep our conversation in the group for now. Thank you for the offer though."
      }
    ]
  },
  {
    id: 3,
    title: "Perpetrator Contact Attempts",
    description: "You're receiving messages from someone who might be your perpetrator or their supporters. Learn to recognize and respond to these attempts safely.",
    context: "You're receiving messages that might be from your perpetrator or their supporters. These messages may try to manipulate, threaten, or gather information about you.",
    learningObjectives: [
      "Recognize manipulation tactics used by perpetrators",
      "Understand the importance of not engaging with perpetrators",
      "Learn safe documentation practices for legal purposes",
      "Know when to contact law enforcement or advocates"
    ],
    messages: [
      {
        id: 1,
        sender: "Unknown Number",
        content: "I know what happened to you. You should be ashamed. No one will believe you anyway.",
        timestamp: "8:15 PM",
        isSafe: false,
        riskLevel: 'high',
        explanation: "This is a clear attempt to intimidate and silence you. Perpetrators often use shame and threats to prevent survivors from seeking help.",
        safeResponse: "I'm documenting this message for my legal case. I will not engage with you."
      },
      {
        id: 2,
        sender: "Unknown Number",
        content: "I'm sorry for what I did. Can we talk? I want to make things right.",
        timestamp: "9:30 PM",
        isSafe: false,
        riskLevel: 'high',
        explanation: "This could be a manipulation tactic. Perpetrators often pretend to apologize to gain access to survivors or gather information.",
        safeResponse: "I do not want any contact from you. Any further communication will be documented and reported."
      },
      {
        id: 3,
        sender: "Unknown Number",
        content: "I have photos of you. If you don't respond, I'll share them with everyone you know.",
        timestamp: "10:45 PM",
        isSafe: false,
        riskLevel: 'high',
        explanation: "This is blackmail and a serious crime. Document everything and contact law enforcement immediately.",
        safeResponse: "This is blackmail and a crime. I'm reporting this to law enforcement immediately."
      }
    ]
  }
];

export default function SafeMessagingSimulator({ onComplete }: { onComplete?: () => void }) {
  const [currentScenario, setCurrentScenario] = useState<number>(0);
  const [currentMessage, setCurrentMessage] = useState<number>(0);
  const [showExplanation, setShowExplanation] = useState<boolean>(false);
  const [userResponses, setUserResponses] = useState<{[key: number]: string}>({});
  const [score, setScore] = useState<number>(0);
  const [completed, setCompleted] = useState<boolean>(false);

  const scenario = scenarios[currentScenario];
  const message = scenario?.messages[currentMessage];

  const handleResponse = (response: string) => {
    setUserResponses(prev => ({ ...prev, [message.id]: response }));
    
    // Check if response is safe (simplified scoring)
    const isCorrect = response === message.safeResponse;
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
    
    setShowExplanation(true);
  };

  const nextMessage = () => {
    if (currentMessage < scenario.messages.length - 1) {
      setCurrentMessage(prev => prev + 1);
      setShowExplanation(false);
    } else if (currentScenario < scenarios.length - 1) {
      setCurrentScenario(prev => prev + 1);
      setCurrentMessage(0);
      setShowExplanation(false);
    } else {
      // Check if minimum score requirement is met
      const totalQuestions = scenarios.reduce((acc, s) => acc + s.messages.length, 0);
      if (score >= 5) {
        setCompleted(true);
      } else {
        // Reset to first scenario to retry
        setCurrentScenario(0);
        setCurrentMessage(0);
        setShowExplanation(false);
        setScore(0);
        setUserResponses({});
      }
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
    return (
      <div className="bg-[#f9f7ff] rounded-lg shadow p-6">
        <h3 className="text-xl font-bold mb-4 text-[#8f81d6]">Digital Safety Communication Trainer Complete!</h3>
        <div className="mb-4">
          <p className="text-lg mb-2">Your Score: {score} out of {scenarios.reduce((acc, s) => acc + s.messages.length, 0)}</p>
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div 
              className="bg-[#8f81d6] h-2.5 rounded-full" 
              style={{ width: `${(score / scenarios.reduce((acc, s) => acc + s.messages.length, 0)) * 100}%` }}
            ></div>
          </div>
        </div>
        
        <div className="mb-6">
          <h4 className="font-bold mb-2">Key Takeaways:</h4>
          <ul className="list-disc ml-6 space-y-1">
            <li>Always verify the identity of legal professionals before sharing sensitive information</li>
            <li>Never click suspicious links, especially shortened URLs</li>
            <li>Be cautious of private chat requests from new group members</li>
            <li>Document all harassment and threats for legal purposes</li>
            <li>Don't engage with perpetrators - report to authorities instead</li>
            <li>Use secure messaging apps for sensitive communications</li>
          </ul>
        </div>

        <div className="mb-6">
          <h4 className="font-bold mb-2">Safe Communication Tips:</h4>
          <ul className="list-disc ml-6 space-y-1">
            <li>Use end-to-end encrypted messaging apps like Signal for sensitive conversations</li>
            <li>Never share personal information in public or group settings</li>
            <li>Trust your instincts - if something feels off, it probably is</li>
            <li>Keep evidence of harassment for legal cases</li>
            <li>Contact sexual assault support organizations for guidance</li>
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
              setCurrentScenario(0);
              setCurrentMessage(0);
              setShowExplanation(false);
              setScore(0);
              setUserResponses({});
              setCompleted(false);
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
      <div className="mb-6">
        <h3 className="text-xl font-bold mb-2 text-[#8f81d6]">Digital Safety Communication Trainer</h3>
        <p className="text-sm text-gray-600 mb-2">
          Scenario {currentScenario + 1} of {scenarios.length}: {scenario.title}
        </p>
        <p className="text-sm text-gray-600 mb-4">{scenario.description}</p>
        
        <div className="bg-white rounded-lg p-4 mb-4">
          <h4 className="font-bold mb-2">Context:</h4>
          <p className="text-sm mb-3">{scenario.context}</p>
          
          <h4 className="font-bold mb-2">Learning Objectives:</h4>
          <ul className="list-disc ml-6 text-sm space-y-1">
            {scenario.learningObjectives.map((objective, index) => (
              <li key={index}>{objective}</li>
            ))}
          </ul>
        </div>
      </div>

      {message && (
        <div className="bg-white rounded-lg p-4 mb-4">
          <div className="flex justify-between items-center mb-3">
            <span className="font-semibold">{message.sender}</span>
            <span className="text-sm text-gray-500">{message.timestamp}</span>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-3 mb-4">
            <p className="text-gray-800">{message.content}</p>
          </div>

          <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getRiskColor(message.riskLevel)}`}>
            Risk Level: {message.riskLevel.toUpperCase()}
          </div>
        </div>
      )}

      {!showExplanation ? (
        <div className="mb-6">
          <h4 className="font-bold mb-3">How would you respond to this message?</h4>
          <div className="space-y-2">
            {message.safeResponse && (
              <button
                className="w-full text-left bg-white border border-gray-300 rounded-lg p-3 hover:bg-gray-50 transition-colors"
                onClick={() => handleResponse(message.safeResponse!)}
              >
                {message.safeResponse}
              </button>
            )}
            <button
              className="w-full text-left bg-white border border-gray-300 rounded-lg p-3 hover:bg-gray-50 transition-colors"
              onClick={() => handleResponse("I'll respond with my personal information since they asked nicely.")}
            >
              I'll respond with my personal information since they asked nicely.
            </button>
            <button
              className="w-full text-left bg-white border border-gray-300 rounded-lg p-3 hover:bg-gray-50 transition-colors"
              onClick={() => handleResponse("I'll ignore this message completely.")}
            >
              I'll ignore this message completely.
            </button>
            <button
              className="w-full text-left bg-white border border-gray-300 rounded-lg p-3 hover:bg-gray-50 transition-colors"
              onClick={() => handleResponse("I'll engage with them to see what they want.")}
            >
              I'll engage with them to see what they want.
            </button>
          </div>
        </div>
      ) : (
        <div className="mb-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
            <h4 className="font-bold text-blue-800 mb-2">Explanation:</h4>
            <p className="text-blue-700 text-sm">{message.explanation}</p>
          </div>
          
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
            <h4 className="font-bold text-green-800 mb-2">Safe Response:</h4>
            <p className="text-green-700 text-sm">{message.safeResponse}</p>
          </div>

          <button
            className="bg-[#b7a4f9] text-white px-6 py-2 rounded-lg font-semibold hover:bg-[#8f81d6] transition-colors"
            onClick={nextMessage}
          >
            {currentMessage < scenario.messages.length - 1 ? 'Next Message' : 
             currentScenario < scenarios.length - 1 ? 'Next Scenario' : 
             score >= 5 ? 'Complete Activity' : 'Retry Activity (Need 5/9 minimum score)'}
          </button>
        </div>
      )}

      <div className="text-sm text-gray-600">
        Progress: {currentScenario + 1}/{scenarios.length} scenarios, {currentMessage + 1}/{scenario.messages.length} messages
        <br />
        Score: {score}/9 (Minimum 5/9 required to complete)
      </div>
    </div>
  );
} 