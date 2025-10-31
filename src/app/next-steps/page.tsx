"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { FaMicrophone, FaPaperPlane, FaArrowRight, FaArrowLeft, FaCheck, FaQuestionCircle, FaExternalLinkAlt } from "react-icons/fa";

interface ReportingStep {
  id: string;
  title: string;
  description: string;
  detailedExplanation: string;
  resources: Array<{
    title: string;
    description: string;
    link: string;
    phone?: string;
  }>;
  commonQuestions: Array<{
    question: string;
    answer: string;
  }>;
  tips: string[];
  estimatedTime: string;
  isRequired: boolean;
}

const reportingSteps: ReportingStep[] = [
  {
    id: 'immediate-safety',
    title: 'Immediate Safety & Support',
    description: 'Ensure your immediate safety and get emotional support',
    detailedExplanation: 'Your safety and well-being are the most important priorities right now. This step focuses on ensuring you are physically safe and have access to immediate emotional support. You don\'t have to make any decisions about reporting or legal action at this time.',
    resources: [
      {
        title: 'National Sexual Assault Hotline (RAINN)',
        description: '24/7 confidential support and crisis intervention',
        link: 'https://www.rainn.org/',
        phone: '800-656-HOPE (4673)'
      },
      {
        title: 'Crisis Text Line',
        description: 'Text-based crisis support',
        link: 'https://www.crisistextline.org/',
        phone: 'Text HOME to 741741'
      },
      {
        title: 'National Domestic Violence Hotline',
        description: 'Support for domestic violence situations',
        link: 'https://www.thehotline.org/',
        phone: '800-799-SAFE (7233)'
      }
    ],
    commonQuestions: [
      {
        question: 'What if I\'m not sure if I\'m safe?',
        answer: 'If you have any concerns about your safety, please call 911 or a crisis hotline immediately. Trust your instincts - if something doesn\'t feel right, it\'s better to be cautious.'
      },
      {
        question: 'I feel overwhelmed and don\'t know what to do next',
        answer: 'That\'s completely normal. You don\'t have to figure everything out right now. Focus on taking care of yourself and reaching out to someone you trust. Professional counselors are available 24/7 to help you process what happened.'
      }
    ],
    tips: [
      'Trust your instincts about your safety',
      'Reach out to someone you trust',
      'You don\'t have to make any decisions right now',
      'Professional support is available 24/7'
    ],
    estimatedTime: '5-10 minutes',
    isRequired: true
  },
  {
    id: 'medical-care',
    title: 'Medical Care & Evidence Collection',
    description: 'Seek medical attention and consider evidence collection',
    detailedExplanation: 'Medical care after sexual assault serves two important purposes: taking care of your health and preserving evidence if you choose to report later. You can receive medical care without reporting to law enforcement. A sexual assault nurse examiner (SANE) or specially trained medical professional can provide compassionate care and explain your options.',
    resources: [
      {
        title: 'RAINN - Medical Care After Sexual Assault',
        description: 'Detailed information about medical care options',
        link: 'https://www.rainn.org/articles/medical-care-after-sexual-assault'
      },
      {
        title: 'Find a Sexual Assault Service Provider',
        description: 'Locate services in your area',
        link: 'https://centers.rainn.org/'
      },
      {
        title: 'Emergency Contraception Information',
        description: 'Information about emergency contraception options',
        link: 'https://www.plannedparenthood.org/learn/morning-after-pill-emergency-contraception'
      }
    ],
    commonQuestions: [
      {
        question: 'Do I have to report to police to get medical care?',
        answer: 'No, you absolutely do not have to report to police to receive medical care. Medical professionals are there to help you, regardless of whether you choose to report.'
      },
      {
        question: 'What happens during a medical exam?',
        answer: 'A medical exam typically includes a physical examination, treatment for any injuries, testing for sexually transmitted infections, emergency contraception if needed, and evidence collection if you choose. You can decline any part of the exam.'
      },
      {
        question: 'How long do I have to get medical care?',
        answer: 'It\'s best to seek medical care as soon as possible, but you can still receive care even if some time has passed. Emergency contraception is most effective within 72 hours, and evidence collection is most effective within 120 hours.'
      }
    ],
    tips: [
      'You can bring a trusted friend or advocate with you',
      'Ask for a sexual assault nurse examiner (SANE) if available',
      'You can decline any part of the medical exam',
      'Medical care is confidential and separate from reporting'
    ],
    estimatedTime: '2-4 hours',
    isRequired: false
  },
  {
    id: 'emotional-support',
    title: 'Emotional Support & Counseling',
    description: 'Access professional mental health support',
    detailedExplanation: 'Experiencing sexual assault can have significant emotional and psychological impacts. Professional counseling and support groups can help you process what happened, develop coping strategies, and begin the healing process. Many survivors find that talking with a trained professional helps them feel less alone and more in control.',
    resources: [
      {
        title: 'RAINN - Find Local Support',
        description: 'Connect with local sexual assault service providers',
        link: 'https://centers.rainn.org/'
      },
      {
        title: 'Psychology Today - Find a Therapist',
        description: 'Search for therapists in your area',
        link: 'https://www.psychologytoday.com/us/therapists'
      },
      {
        title: 'BetterHelp - Online Therapy',
        description: 'Online counseling services',
        link: 'https://www.betterhelp.com/'
      },
      {
        title: 'Survivors Network of those Abused by Priests (SNAP)',
        description: 'Support for survivors of clergy abuse',
        link: 'https://www.snapnetwork.org/',
        phone: '877-762-7432'
      }
    ],
    commonQuestions: [
      {
        question: 'How do I know if I need counseling?',
        answer: 'There\'s no "right" way to feel after sexual assault. If you\'re struggling with your emotions, having difficulty with daily activities, or just want to talk to someone who understands, counseling can be helpful. Many survivors benefit from professional support.'
      },
      {
        question: 'What if I can\'t afford counseling?',
        answer: 'Many sexual assault service providers offer free or low-cost counseling. Contact your local rape crisis center or sexual assault service provider to ask about sliding scale fees or free services.'
      },
      {
        question: 'How long does it take to feel better?',
        answer: 'Healing from sexual assault is a process that looks different for everyone. There\'s no timeline for recovery, and it\'s normal to have good days and difficult days. Professional support can help you navigate this process.'
      }
    ],
    tips: [
      'Many services offer free or low-cost counseling',
      'You can try different therapists to find the right fit',
      'Group therapy can help you feel less alone',
      'Online therapy options are available if in-person isn\'t possible'
    ],
    estimatedTime: 'Ongoing',
    isRequired: false
  },
  {
    id: 'legal-options',
    title: 'Understanding Your Legal Options',
    description: 'Learn about your rights and legal options',
    detailedExplanation: 'Understanding your legal rights and options is important, even if you\'re not sure whether you want to pursue legal action. This step helps you understand what reporting involves, your rights as a survivor, and the different legal options available to you. Knowledge is power, and understanding your options can help you make informed decisions.',
    resources: [
      {
        title: 'RAINN - Legal Information',
        description: 'Comprehensive legal information for survivors',
        link: 'https://www.rainn.org/articles/legal-information'
      },
      {
        title: 'National Crime Victims Law Institute',
        description: 'Legal resources and information',
        link: 'https://law.lclark.edu/centers/national_crime_victim_law_institute/'
      },
      {
        title: 'VictimConnect Resource Center',
        description: 'Referrals to victim service providers',
        link: 'https://victimconnect.org/',
        phone: '855-484-2846'
      }
    ],
    commonQuestions: [
      {
        question: 'What are my legal rights as a survivor?',
        answer: 'You have the right to be treated with dignity and respect, to have an advocate present during interviews, to be informed about the progress of your case, and to be protected from retaliation. Laws vary by state, so it\'s helpful to connect with a local advocate.'
      },
      {
        question: 'Do I have to report to police?',
        answer: 'No, you do not have to report to police. This is entirely your choice. You can still access medical care, counseling, and other support services without reporting.'
      },
      {
        question: 'What happens if I report to police?',
        answer: 'If you choose to report, you\'ll typically give a statement to law enforcement. You may be asked to participate in an investigation, but you have rights throughout the process. An advocate can help you understand what to expect.'
      }
    ],
    tips: [
      'You have the right to have an advocate present',
      'You can change your mind about reporting',
      'Laws vary by state and jurisdiction',
      'An advocate can help you understand your rights'
    ],
    estimatedTime: '1-2 hours',
    isRequired: false
  },
  {
    id: 'reporting-process',
    title: 'The Reporting Process',
    description: 'Step-by-step guide to reporting if you choose to do so',
    detailedExplanation: 'If you choose to report to law enforcement, this step will guide you through the process. Reporting can be a complex and sometimes difficult process, but you don\'t have to go through it alone. Advocates can provide support and help you understand what to expect at each stage.',
    resources: [
      {
        title: 'RAINN - Reporting to Law Enforcement',
        description: 'Detailed guide to the reporting process',
        link: 'https://www.rainn.org/articles/reporting-law-enforcement'
      },
      {
        title: 'End Violence Against Women International',
        description: 'Resources for survivors and professionals',
        link: 'https://evawintl.org/'
      },
      {
        title: 'National Sexual Violence Resource Center',
        description: 'Information and resources about sexual violence',
        link: 'https://www.nsvrc.org/'
      }
    ],
    commonQuestions: [
      {
        question: 'What should I bring when I report?',
        answer: 'If possible, bring any evidence you have (clothing, text messages, etc.), a list of witnesses, and any medical records. However, you can still report even if you don\'t have these items. The most important thing is your statement.'
      },
      {
        question: 'Can I report anonymously?',
        answer: 'Some jurisdictions allow anonymous reporting, but this varies by location. An advocate can help you understand the options in your area.'
      },
      {
        question: 'What if the police don\'t believe me?',
        answer: 'You have the right to be treated with respect and dignity. If you feel you\'re not being taken seriously, you can ask to speak with a supervisor or contact a victim advocate for support.'
      }
    ],
    tips: [
      'You can bring a trusted friend or advocate',
      'Take notes during meetings with law enforcement',
      'Ask questions if you don\'t understand something',
      'You have the right to have an attorney present'
    ],
    estimatedTime: '2-4 hours',
    isRequired: false
  },
  {
    id: 'ongoing-support',
    title: 'Ongoing Support & Recovery',
    description: 'Long-term support and healing resources',
    detailedExplanation: 'Recovery from sexual assault is a journey that continues long after the initial crisis. This step focuses on building a support network, developing healthy coping strategies, and accessing resources for long-term healing. Remember that healing is not linear, and it\'s okay to have good days and difficult days.',
    resources: [
      {
        title: 'RAINN - Recovery and Healing',
        description: 'Resources for long-term healing and recovery',
        link: 'https://www.rainn.org/articles/recovery-and-healing'
      },
      {
        title: 'Pandora\'s Project',
        description: 'Online support for survivors',
        link: 'https://www.pandys.org/'
      },
      {
        title: 'MaleSurvivor',
        description: 'Support for male survivors',
        link: 'https://malesurvivor.org/'
      },
      {
        title: 'Survivors of Incest Anonymous',
        description: 'Support for survivors of incest',
        link: 'https://siawso.org/'
      }
    ],
    commonQuestions: [
      {
        question: 'How do I tell my family and friends?',
        answer: 'There\'s no right or wrong way to disclose. You might choose to tell everyone, no one, or just a few trusted people. Consider what feels right for you and what kind of support you need. You can also practice what you want to say or write it down first.'
      },
      {
        question: 'When will I feel normal again?',
        answer: 'There\'s no timeline for healing. Some survivors feel better quickly, while others take longer. It\'s normal to have ups and downs. Focus on taking care of yourself and being patient with your healing process.'
      },
      {
        question: 'How do I deal with triggers?',
        answer: 'Triggers are reminders that can cause difficult emotions or memories. Common coping strategies include deep breathing, grounding exercises, talking to a trusted person, or seeking professional help. It\'s okay to avoid triggers when possible.'
      }
    ],
    tips: [
      'Build a support network of trusted people',
      'Practice self-care and be patient with yourself',
      'Consider joining a support group',
      'Remember that healing is not linear'
    ],
    estimatedTime: 'Ongoing',
    isRequired: false
  }
];

export default function NextStepsPage() {
  const router = useRouter();
  const [summary, setSummary] = useState("");
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<Set<string>>(new Set());
  const [userQuestion, setUserQuestion] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [isAskingQuestion, setIsAskingQuestion] = useState(false);
  const [showDetailedView, setShowDetailedView] = useState(false);
  const [showWelcomeMessage, setShowWelcomeMessage] = useState(false);

  useEffect(() => {
    setSummary(sessionStorage.getItem("finalSummary") || "");
    
    // Check if user is coming from story summary review to start the AI-guided journey
    const journeyStarted = sessionStorage.getItem("reportingJourneyStarted");
    if (journeyStarted === 'true') {
      // Clear the flag so it doesn't trigger again on page refresh
      sessionStorage.removeItem("reportingJourneyStarted");
      // Show welcome message for users coming from story summary
      setShowWelcomeMessage(true);
      setTimeout(() => setShowWelcomeMessage(false), 5000); // Hide after 5 seconds
    }
  }, []);

  const currentStep = reportingSteps[currentStepIndex];

  const handleNextStep = () => {
    if (currentStepIndex < reportingSteps.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
      setShowDetailedView(false);
      setAiResponse("");
    }
  };

  const handlePreviousStep = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(currentStepIndex - 1);
      setShowDetailedView(false);
      setAiResponse("");
    }
  };

  const handleCompleteStep = () => {
    setCompletedSteps(prev => new Set([...prev, currentStep.id]));
  };

  const handleAskQuestion = async () => {
    if (!userQuestion.trim()) return;
    
    setIsAskingQuestion(true);
    setAiResponse("");

    try {
      const response = await fetch('/api/ai-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `I'm going through the reporting process for sexual assault. I'm currently on the step: "${currentStep.title}" - ${currentStep.description}. My question is: ${userQuestion}. Please provide a helpful, trauma-informed response with specific guidance and resources if relevant.`,
          context: 'reporting-guidance'
        })
      });

      if (response.ok) {
        const data = await response.json();
        setAiResponse(data.response || "I'm here to help. Could you please rephrase your question?");
      } else {
        setAiResponse("I'm having trouble processing your question right now. Please try again or contact a support hotline for immediate assistance.");
      }
    } catch (error) {
      setAiResponse("I'm having trouble processing your question right now. Please try again or contact a support hotline for immediate assistance.");
    } finally {
      setIsAskingQuestion(false);
    }
  };

  const progressPercentage = ((completedSteps.size + (completedSteps.has(currentStep.id) ? 0 : 1)) / reportingSteps.length) * 100;

  return (
    <div className="min-h-screen bg-[#f9f7ff] text-[#3a3a3a] font-serif relative">
      {/* Visual Effect Background */}
      <div
        className="fixed inset-0 -z-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at top left, #ffffff 15%, transparent 40%), radial-gradient(circle at bottom right, #c6b8ff 15%, transparent 40%)",
          mixBlendMode: "soft-light",
          opacity: 0.35,
        }}
      />
      
      {/* Navigation */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/90 shadow-sm">
        <nav className="max-w-[1600px] mx-auto flex justify-between items-center px-24 py-6">
          {[
            { label: "Home", route: "/" },
            { label: "Resources", route: "/resources" },
            { label: "Stories", route: "/stories" },
            { label: "Contact", route: "/contact" },
            { label: "Aid Provider Login", route: "/provider-login", isButton: true },
          ].map(({ label, route, isButton }) => (
            <button
              key={label}
              onClick={() => router.push(route)}
              className={`font-semibold transition duration-300 ${
                isButton
                  ? "bg-[#b7a4f9] text-white px-6 py-3 rounded-md shadow-md hover:bg-[#f0ebff]"
                  : "text-black hover:underline px-5 py-2"
              }`}
            >
              {label}
            </button>
          ))}
        </nav>
      </header>

      <main className="max-w-screen-xl mx-auto px-6 py-20 space-y-16">
        {/* Header Section */}
        <section className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#8f81d6] mb-4">
            Your Reporting Journey
          </h1>
          <p className="text-xl text-gray-700 max-w-4xl mx-auto mb-6">
            I'm here to guide you through each step of the reporting process. Take your time, ask questions, and remember: you're in control of your journey.
          </p>
          
          {/* Progress Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Step {currentStepIndex + 1} of {reportingSteps.length}</span>
              <span>{Math.round(progressPercentage)}% Complete</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="bg-[#b7a4f9] h-3 rounded-full transition-all duration-500"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
          </div>
        </section>

        {/* Welcome Message */}
        {showWelcomeMessage && (
          <section className="bg-green-50 border border-green-200 rounded-xl p-6 max-w-4xl mx-auto mb-8">
            <div className="text-center">
              <h3 className="text-xl font-semibold text-green-800 mb-2">Welcome to Your AI-Guided Journey</h3>
              <p className="text-green-700">
                I'm here to guide you through each step of the reporting process. Take your time, ask questions, and remember: you're in control of your journey. Let's start with ensuring your immediate safety and support.
              </p>
            </div>
          </section>
        )}

        {/* Current Step */}
        <section className="bg-white rounded-xl shadow-xl p-8 max-w-4xl mx-auto">
          {/* Step Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold ${
                completedSteps.has(currentStep.id) ? 'bg-green-500' : 'bg-[#b7a4f9]'
              }`}>
                {completedSteps.has(currentStep.id) ? <FaCheck /> : currentStepIndex + 1}
              </div>
              <div>
                <h2 className="text-2xl font-bold text-[#8f81d6]">{currentStep.title}</h2>
                <p className="text-gray-600">{currentStep.description}</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-500">Estimated Time</div>
              <div className="font-semibold">{currentStep.estimatedTime}</div>
            </div>
          </div>

          {/* Step Content */}
          <div className="space-y-6">
            {/* Basic View */}
            {!showDetailedView && (
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-lg leading-relaxed">{currentStep.detailedExplanation}</p>
                <button
                  onClick={() => setShowDetailedView(true)}
                  className="mt-4 text-[#b7a4f9] hover:underline font-semibold flex items-center gap-2"
                >
                  Learn More <FaArrowRight />
                </button>
              </div>
            )}

            {/* Detailed View */}
            {showDetailedView && (
              <div className="space-y-8">
                {/* Detailed Explanation */}
                <div>
                  <h3 className="text-xl font-semibold mb-3 text-[#8f81d6]">Detailed Explanation</h3>
                  <p className="text-lg leading-relaxed">{currentStep.detailedExplanation}</p>
                </div>

                {/* Resources */}
                <div>
                  <h3 className="text-xl font-semibold mb-3 text-[#8f81d6]">Resources & Links</h3>
                  <div className="grid gap-4">
                    {currentStep.resources.map((resource, index) => (
                      <div key={index} className="border border-gray-200 p-4 rounded-lg">
                        <h4 className="font-semibold text-lg mb-2">{resource.title}</h4>
                        <p className="text-gray-600 mb-3">{resource.description}</p>
                        <div className="flex gap-3">
                          <a
                            href={resource.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-[#b7a4f9] text-white px-4 py-2 rounded-md hover:bg-[#f0ebff] transition flex items-center gap-2"
                          >
                            Visit Website <FaExternalLinkAlt />
                          </a>
                          {resource.phone && (
                            <a
                              href={`tel:${resource.phone}`}
                              className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition"
                            >
                              Call {resource.phone}
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Common Questions */}
                <div>
                  <h3 className="text-xl font-semibold mb-3 text-[#8f81d6]">Common Questions</h3>
                  <div className="space-y-4">
                    {currentStep.commonQuestions.map((qa, index) => (
                      <div key={index} className="border border-gray-200 p-4 rounded-lg">
                        <h4 className="font-semibold text-lg mb-2 flex items-center gap-2">
                          <FaQuestionCircle className="text-[#b7a4f9]" />
                          {qa.question}
                        </h4>
                        <p className="text-gray-700 leading-relaxed">{qa.answer}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tips */}
                <div>
                  <h3 className="text-xl font-semibold mb-3 text-[#8f81d6]">Helpful Tips</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    {currentStep.tips.map((tip, index) => (
                      <li key={index} className="leading-relaxed">{tip}</li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => setShowDetailedView(false)}
                  className="text-[#b7a4f9] hover:underline font-semibold flex items-center gap-2"
                >
                  <FaArrowLeft /> Show Less
                </button>
              </div>
            )}

            {/* AI Question Section */}
            <div className="border-t pt-6">
                               <h3 className="text-xl font-semibold mb-4 text-[#8f81d6] flex items-center gap-2">
                   <FaQuestionCircle />
                   Ask Me About This Step
                 </h3>
                 <p className="text-gray-600 mb-4 text-sm">
                   Have questions about this step? I'm here to help with personalized guidance and resources.
                 </p>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={userQuestion}
                    onChange={(e) => setUserQuestion(e.target.value)}
                    placeholder="Ask any question about this step..."
                    className="flex-1 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#b7a4f9]"
                    onKeyPress={(e) => e.key === 'Enter' && handleAskQuestion()}
                  />
                  <button
                    onClick={handleAskQuestion}
                    disabled={isAskingQuestion || !userQuestion.trim()}
                    className="bg-[#b7a4f9] text-white px-6 py-3 rounded-md hover:bg-[#f0ebff] transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    {isAskingQuestion ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Asking...
                      </>
                    ) : (
                      <>
                        <FaPaperPlane />
                        Ask
                      </>
                    )}
                  </button>
                </div>
                
                {aiResponse && (
                  <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                    <h4 className="font-semibold text-blue-800 mb-2">AI Response:</h4>
                    <p className="text-blue-700 leading-relaxed">{aiResponse}</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between items-center mt-8 pt-6 border-t">
            <button
              onClick={handlePreviousStep}
              disabled={currentStepIndex === 0}
              className="bg-gray-200 text-gray-700 px-6 py-3 rounded-md hover:bg-gray-300 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <FaArrowLeft />
              Previous Step
            </button>

            <div className="flex gap-3">
              {!completedSteps.has(currentStep.id) && (
                <button
                  onClick={handleCompleteStep}
                  className="bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700 transition flex items-center gap-2"
                >
                  <FaCheck />
                  Mark Complete
                </button>
              )}
              
              <button
                onClick={handleNextStep}
                disabled={currentStepIndex === reportingSteps.length - 1}
                className="bg-[#b7a4f9] text-white px-6 py-3 rounded-md hover:bg-[#f0ebff] transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                Next Step
                <FaArrowRight />
              </button>
            </div>
          </div>
        </section>

        {/* Summary Section */}
        <section className="bg-white rounded-xl shadow-xl p-8 max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-[#8f81d6] mb-4">Your Story Summary</h2>
          <div className="bg-gray-50 border border-gray-300 p-6 rounded-md">
            <pre className="whitespace-pre-wrap text-sm">{summary}</pre>
          </div>
        </section>
      </main>
    </div>
  );
} 