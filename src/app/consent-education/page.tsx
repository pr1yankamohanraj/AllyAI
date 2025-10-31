'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { FaCheckCircle, FaTimesCircle, FaBookOpen, FaHandshake, FaLightbulb, FaDownload, FaArrowLeft, FaArrowRight, FaComments, FaUserFriends, FaUndo } from 'react-icons/fa';
import UserProfileHeader from '../components/UserProfileHeader';

const FRIES = [
  { label: 'Freely Given', icon: <FaHandshake className="text-2xl text-[#7a6edc]" />, desc: 'Consent is a choice made without pressure, force, or manipulation.' },
  { label: 'Reversible', icon: <FaUndo className="text-2xl text-[#7a6edc]" />, desc: 'Anyone can change their mind at any time, for any reason.' },
  { label: 'Informed', icon: <FaBookOpen className="text-2xl text-[#7a6edc]" />, desc: 'Everyone knows exactly what they are consenting to.' },
  { label: 'Enthusiastic', icon: <FaLightbulb className="text-2xl text-[#7a6edc]" />, desc: 'Consent should be given with excitement and positivity, not reluctance.' },
  { label: 'Specific', icon: <FaCheckCircle className="text-2xl text-[#7a6edc]" />, desc: 'Saying yes to one thing doesn\'t mean yes to everything.' },
];

const MYTHS = [
  'If someone doesn\'t say "no," it means yes.',
  'Consent once means consent forever.',
  'You can tell if someone consents by how they dress or act.',
  'Consent is only needed for sex.',
  'If you\'re in a relationship, you don\'t need to ask for consent.',
];

const QUIZ = [
  {
    q: 'Can someone give valid consent if they are unconscious?',
    options: ['Yes', 'No'],
    answer: 1,
    explanation: 'No. Consent must be conscious and informed. Someone who is unconscious cannot give valid consent.'
  },
  {
    q: 'Consent can be withdrawn at any time, even after sexual activity has started.',
    options: ['True', 'False'],
    answer: 0,
    explanation: 'True. Consent is reversible and can be withdrawn at any time.'
  },
  {
    q: 'If someone says "maybe," is that consent?',
    options: ['Yes', 'No'],
    answer: 1,
    explanation: 'No. Consent should be clear and enthusiastic.'
  },
  {
    q: 'You need to ask for consent every time, even in a long-term relationship.',
    options: ['True', 'False'],
    answer: 0,
    explanation: 'True. Consent is ongoing and should be checked in every time.'
  },
  {
    q: 'If someone is pressured or manipulated into saying yes, is that real consent?',
    options: ['Yes', 'No'],
    answer: 1,
    explanation: 'No. Consent must be freely given, without pressure or manipulation.'
  },
  {
    q: 'Consent is only about sex.',
    options: ['True', 'False'],
    answer: 1,
    explanation: 'False. Consent is important in all kinds of situations, not just sex.'
  },
  {
    q: 'If you\'re not sure if someone is consenting, what should you do?',
    options: ['Go ahead anyway', 'Pause and check in'],
    answer: 1,
    explanation: 'Pause and check in. Always make sure everyone is comfortable and willing.'
  },
];

const SCENARIOS = [
  {
    scenario: 'Your partner says "I guess that\'s fine" but sounds hesitant. What do you do?',
    options: [
      { text: 'Continue', correct: false, feedback: 'It\'s important to check in if someone seems unsure.' },
      { text: 'Pause and ask if they\'re okay', correct: true, feedback: 'Great! Always check in and make sure everyone is comfortable.' },
    ],
  },
  {
    scenario: 'A friend is very drunk and flirty at a party. Is it okay to hook up?',
    options: [
      { text: 'Yes', correct: false, feedback: 'Someone who is very drunk cannot give valid consent.' },
      { text: 'No', correct: true, feedback: 'Correct. Consent requires sobriety and clear-mindedness.' },
    ],
  },
  {
    scenario: 'You want to post a group photo on social media, but one friend looks uncomfortable. What should you do?',
    options: [
      { text: 'Post it anyway', correct: false, feedback: 'Always get clear consent before sharing images of others online.' },
      { text: 'Ask everyone if they\'re okay with it first', correct: true, feedback: 'Correct! Digital consent matters—always check before posting.' },
    ],
  },
  {
    scenario: 'You\'re cuddling with your partner, and they suddenly go quiet and stop responding. What\'s the best next step?',
    options: [
      { text: 'Keep going, they probably like it', correct: false, feedback: 'Nonverbal cues matter. Silence or freezing is not consent.' },
      { text: 'Pause and check in with them', correct: true, feedback: 'Great! Always check in if someone seems uncomfortable or unresponsive.' },
    ],
  },
  {
    scenario: 'During a group activity, someone makes a joke that makes you uncomfortable. What\'s a healthy way to respond?',
    options: [
      { text: 'Say nothing and hope it stops', correct: false, feedback: 'It\'s okay to speak up or check in with others if something feels off.' },
      { text: 'Express your discomfort or check in with others', correct: true, feedback: 'Correct! Speaking up or checking in helps create a safer environment.' },
    ],
  },
];

const TIPS = [
  'Ask open-ended questions like "Are you comfortable with this?"',
  'Listen and respect a "no" without pressure or guilt.',
  'Check in regularly, especially if someone seems unsure.',
  'Use clear, direct language and avoid assumptions.',
  'Remember: Consent is about mutual respect and care.',
];

export default function ConsentEducationQuizPage() {
  const router = useRouter();
  const [quizStep, setQuizStep] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<(number | null)[]>(Array(QUIZ.length).fill(null));
  const [showQuizFeedback, setShowQuizFeedback] = useState(false);
  const [scenarioStep, setScenarioStep] = useState(0);
  const [scenarioAnswers, setScenarioAnswers] = useState<(number | null)[]>(Array(SCENARIOS.length).fill(null));
  const [showScenarioFeedback, setShowScenarioFeedback] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);
  const [scenarioComplete, setScenarioComplete] = useState(false);
  const bgColor = '#ffffff';
  const pastelPurpleLight = '#c6b8ff';
  const headerBgColor = '#f9f7ff';

  // Reset scenario answers if the number of scenarios changes
  useEffect(() => {
    setScenarioAnswers(Array(SCENARIOS.length).fill(null));
    setScenarioStep(0);
    setScenarioComplete(false);
    setShowScenarioFeedback(false);
  }, [SCENARIOS.length]);

  // Quiz logic
  const handleQuizAnswer = (idx: number) => {
    if (quizAnswers[quizStep] !== null) return;
    const updated = [...quizAnswers];
    updated[quizStep] = idx;
    setQuizAnswers(updated);
    setShowQuizFeedback(true);
  };
  const nextQuiz = () => {
    if (quizStep < QUIZ.length - 1) {
      setQuizStep(quizStep + 1);
      setShowQuizFeedback(false);
    } else {
      setQuizComplete(true);
    }
  };
  const resetQuiz = () => {
    setQuizStep(0);
    setQuizAnswers(Array(QUIZ.length).fill(null));
    setQuizComplete(false);
    setShowQuizFeedback(false);
  };

  // Scenario logic
  const handleScenarioAnswer = (idx: number) => {
    if (scenarioAnswers[scenarioStep] !== null) return;
    const updated = [...scenarioAnswers];
    updated[scenarioStep] = idx;
    setScenarioAnswers(updated);
    setShowScenarioFeedback(true);
  };
  const nextScenario = () => {
    if (scenarioStep < SCENARIOS.length - 1) {
      setScenarioStep(scenarioStep + 1);
      setShowScenarioFeedback(false);
    } else {
      setScenarioComplete(true);
    }
  };
  const resetScenario = () => {
    setScenarioStep(0);
    setScenarioAnswers(Array(SCENARIOS.length).fill(null));
    setScenarioComplete(false);
    setShowScenarioFeedback(false);
  };

  return (
    <div
      className="min-h-screen relative font-serif text-[#3a3a3a] overflow-y-auto"
      style={{ backgroundColor: headerBgColor }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background: `radial-gradient(circle at top left, ${bgColor} 15%, transparent 40%), radial-gradient(circle at bottom right, ${pastelPurpleLight} 15%, transparent 40%)`,
          mixBlendMode: 'soft-light',
          opacity: 0.35,
        }}
      />
      <div className="w-full sticky top-0 z-50 backdrop-blur-md bg-[#ffffff]/90 shadow-sm">
        <nav className="w-full max-w-[1600px] mx-auto flex items-center justify-between px-24 py-6">
          <div className="flex items-center space-x-8">
            {[
              { label: 'Home', route: '/' },
              { label: 'Knowledge Hub', route: '/knowledge-hub' },
              { label: 'Support Hub', route: '/support-hub' },
              { label: 'Contact', route: '/contact' },
            ].map(({ label, route }) => (
              <button
                key={label}
                onClick={() => router.push(route)}
                className="transition duration-300 font-semibold hover:underline px-4 py-2"
              >
                {label}
              </button>
            ))}
          </div>
          <div className="flex items-center space-x-4">
            <UserProfileHeader />
            <button
              onClick={() => router.push('/provider-login')}
              className="bg-[#b7a4f9] text-white hover:bg-[#f0ebff] px-6 py-3 rounded-md shadow-md font-semibold transition"
            >
              Aid Provider Login
            </button>
          </div>
        </nav>
      </div>
      <main className="py-20 px-4 max-w-[1600px] mx-auto">
        {/* Page Header */}
        <h1 className="text-5xl md:text-6xl font-bold text-[#8f81d6] text-center mb-6">Consent Education & Self-Check</h1>
        <p className="text-xl text-center text-gray-700 mb-12 max-w-2xl mx-auto">
          Learn what consent really means, why it matters, and test your knowledge in a judgment-free zone.
        </p>

        {/* What Is Consent? */}
        <section className="mb-16">
          <div className="bg-white/90 rounded-2xl shadow p-12 max-w-[1400px] mx-auto">
            <h2 className="text-3xl font-bold text-[#7a6edc] mb-6">What Is Consent?</h2>
            <p className="text-lg mb-8 leading-relaxed">Consent means giving clear, enthusiastic, and informed permission for something to happen. It's about respect, communication, and mutual agreement—every time. Consent is needed for all kinds of touch, intimacy, and even sharing personal information. It's a foundation of healthy relationships and personal autonomy.</p>
            
            <div className="bg-[#f8f7ff] rounded-xl p-8 mb-8">
              <h3 className="text-2xl font-bold text-[#7a6edc] mb-4">Why Consent Matters</h3>
              <p className="text-lg leading-relaxed">Consent protects everyone's boundaries and dignity. It helps prevent harm, builds trust, and ensures that all parties feel safe and respected. Practicing consent is a way to show care for yourself and others.</p>
            </div>
          </div>
        </section>

        {/* FRIES Framework */}
        <section className="mb-16">
          <div className="bg-white/90 rounded-2xl shadow p-12 max-w-[1400px] mx-auto">
            <h2 className="text-3xl font-bold text-[#7a6edc] mb-8 text-center">The FRIES Framework</h2>
            <p className="text-lg text-center mb-10 text-gray-700">Consent must meet all five criteria to be valid</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              {FRIES.map((item) => (
                <div key={item.label} className="bg-[#f8f7ff] rounded-xl p-6 text-center border-2 border-[#e8e4ff] hover:border-[#b7a4f9] transition-colors">
                  <div className="mb-4">{item.icon}</div>
                  <h3 className="font-bold text-lg mb-3 text-[#7a6edc]">{item.label}</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What Consent Sounds Like */}
        <section className="mb-16">
          <div className="bg-white/90 rounded-2xl shadow p-12 max-w-[1400px] mx-auto">
            <h2 className="text-3xl font-bold text-[#7a6edc] mb-8">What Consent Sounds Like</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-green-50 rounded-xl p-8 border-2 border-green-200">
                <h3 className="text-2xl font-bold text-green-700 mb-4 flex items-center gap-2">
                  <FaCheckCircle className="text-green-600" />
                  Good Examples
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-green-600 font-bold">✓</span>
                    <span className="text-lg">"Yes, I want to."</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-600 font-bold">✓</span>
                    <span className="text-lg">"I'm comfortable with this."</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-600 font-bold">✓</span>
                    <span className="text-lg">"Let's try this together."</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-600 font-bold">✓</span>
                    <span className="text-lg">"I'd like to stop now."</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-600 font-bold">✓</span>
                    <span className="text-lg">"Can we slow down?"</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-600 font-bold">✓</span>
                    <span className="text-lg">"I changed my mind."</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-red-50 rounded-xl p-8 border-2 border-red-200">
                <h3 className="text-2xl font-bold text-red-700 mb-4 flex items-center gap-2">
                  <FaTimesCircle className="text-red-600" />
                  Not Consent
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 font-bold">✗</span>
                    <span className="text-lg">"I guess that's fine…" (hesitant)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 font-bold">✗</span>
                    <span className="text-lg">Silence or not responding</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 font-bold">✗</span>
                    <span className="text-lg">"If you really loved me, you would…"</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 font-bold">✗</span>
                    <span className="text-lg">"I don't know…"</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 font-bold">✗</span>
                    <span className="text-lg">Someone freezing or looking uncomfortable</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Nonverbal Consent & Relationships */}
        <section className="mb-16">
          <div className="bg-white/90 rounded-2xl shadow p-12 max-w-[1400px] mx-auto">
            <h2 className="text-3xl font-bold text-[#7a6edc] mb-8 text-center">Understanding Nonverbal Consent</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold text-[#7a6edc] mb-4">Nonverbal Consent</h3>
                <p className="text-lg leading-relaxed">Consent can be communicated with words, but also with body language. Smiling, nodding, and active participation can show consent. However, silence, freezing, or lack of enthusiasm are not consent. When in doubt, always ask.</p>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold text-[#7a6edc] mb-4">Consent in Ongoing Relationships</h3>
                <p className="text-lg leading-relaxed">Even in long-term relationships, consent is always needed. Being in a relationship or having said yes before does not mean you have to say yes every time. Checking in regularly keeps trust and respect strong.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Common Myths */}
        <section className="mb-16">
          <div className="bg-white/90 rounded-2xl shadow p-12 max-w-[1400px] mx-auto">
            <h2 className="text-3xl font-bold text-[#7a6edc] mb-8">Common Myths About Consent</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {MYTHS.map((myth, i) => (
                <div key={i} className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                  <div className="flex items-start gap-3">
                    <span className="text-red-600 font-bold text-xl">✗</span>
                    <p className="text-lg font-medium text-red-800">{myth}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Power Dynamics */}
        <section className="mb-16">
          <div className="bg-white/90 rounded-2xl shadow p-12 max-w-[1400px] mx-auto">
            <h2 className="text-3xl font-bold text-[#7a6edc] mb-6">Consent and Power Dynamics</h2>
            <div className="bg-[#fff7f7] rounded-xl p-8 border-2 border-[#ffe8e8]">
              <p className="text-lg leading-relaxed">Consent can be complicated by power differences—like in medical, school, or work settings. It's important to be extra careful and make sure everyone feels safe and able to say no. If someone is in a position of authority, or if there are age, status, or financial differences, it's even more important to check in and avoid any pressure.</p>
            </div>
          </div>
        </section>

        {/* Digital Consent */}
        <section className="mb-16">
          <div className="bg-white/90 rounded-2xl shadow p-12 max-w-[1400px] mx-auto">
            <h2 className="text-3xl font-bold text-[#7a6edc] mb-8">Digital Consent & Online Safety</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold text-[#7a6edc] mb-4">Sharing Photos & Videos</h3>
                <ul className="space-y-3 text-lg">
                  <li className="flex items-start gap-3">
                    <span className="text-[#7a6edc] font-bold">•</span>
                    <span>Always ask before sharing someone's image online</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#7a6edc] font-bold">•</span>
                    <span>Respect requests to remove or delete content</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#7a6edc] font-bold">•</span>
                    <span>Never share intimate photos without explicit permission</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#7a6edc] font-bold">•</span>
                    <span>Remember: once shared online, it's hard to control</span>
                  </li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold text-[#7a6edc] mb-4">Social Media & Messaging</h3>
                <ul className="space-y-3 text-lg">
                  <li className="flex items-start gap-3">
                    <span className="text-[#7a6edc] font-bold">•</span>
                    <span>Ask before tagging people in posts</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#7a6edc] font-bold">•</span>
                    <span>Respect when someone doesn't want to be contacted</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#7a6edc] font-bold">•</span>
                    <span>Don't pressure others to share personal information</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#7a6edc] font-bold">•</span>
                    <span>Blocking and unfollowing are valid boundaries</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Age & Capacity */}
        <section className="mb-16">
          <div className="bg-white/90 rounded-2xl shadow p-12 max-w-[1400px] mx-auto">
            <h2 className="text-3xl font-bold text-[#7a6edc] mb-8">Age, Capacity & Legal Considerations</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-[#f0f8ff] rounded-xl p-6 border-2 border-[#e0f0ff]">
                <h3 className="text-2xl font-bold text-[#7a6edc] mb-4">Age of Consent</h3>
                <p className="text-lg mb-4">Age of consent laws vary by location, but generally:</p>
                <ul className="space-y-2 text-lg">
                  <li>• Minors cannot give legal consent to adults</li>
                  <li>• Age differences matter in many jurisdictions</li>
                  <li>• Being close in age doesn't always make it legal</li>
                  <li>• When in doubt, wait until everyone is of legal age</li>
                </ul>
              </div>
              
              <div className="bg-[#fff8f0] rounded-xl p-6 border-2 border-[#ffe8d0]">
                <h3 className="text-2xl font-bold text-[#7a6edc] mb-4">Capacity & Understanding</h3>
                <p className="text-lg mb-4">Consent requires the ability to understand and make decisions:</p>
                <ul className="space-y-2 text-lg">
                  <li>• Under the influence of drugs or alcohol</li>
                  <li>• Mental health conditions affecting judgment</li>
                  <li>• Developmental disabilities</li>
                  <li>• Sleep, unconsciousness, or medical conditions</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Bystander Intervention */}
        <section className="mb-16">
          <div className="bg-white/90 rounded-2xl shadow p-12 max-w-[1400px] mx-auto">
            <h2 className="text-3xl font-bold text-[#7a6edc] mb-8">Bystander Intervention & Supporting Others</h2>
            <div className="bg-[#f8fff8] rounded-xl p-8 border-2 border-[#e8ffe8]">
              <h3 className="text-2xl font-bold text-[#7a6edc] mb-4">How to Help When You See Something</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <h4 className="font-bold text-lg mb-2 text-[#7a6edc]">Direct Approach</h4>
                  <p className="text-lg">Safely intervene by directly addressing the situation. "Hey, are you okay?" or "I think we should check in with everyone."</p>
                </div>
                <div className="text-center">
                  <h4 className="font-bold text-lg mb-2 text-[#7a6edc]">Distract</h4>
                  <p className="text-lg">Create a distraction to give someone an opportunity to leave or change the situation. "Can you help me with something?"</p>
                </div>
                <div className="text-center">
                  <h4 className="font-bold text-lg mb-2 text-[#7a6edc]">Delegate</h4>
                  <p className="text-lg">Ask someone else for help, like a friend, security, or authority figure. "Can you help me check on that person?"</p>
                </div>
              </div>
              <div className="mt-6 p-4 bg-[#fff7f7] rounded-lg">
                <p className="text-lg font-medium">Remember: Your safety comes first. If a situation seems dangerous, call for help or contact authorities.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Communication Skills */}
        <section className="mb-16">
          <div className="bg-white/90 rounded-2xl shadow p-12 max-w-[1400px] mx-auto">
            <h2 className="text-3xl font-bold text-[#7a6edc] mb-8">Communication Skills for Consent</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold text-[#7a6edc] mb-4">Asking for Consent</h3>
                <div className="space-y-4">
                  <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                    <h4 className="font-bold text-green-800 mb-2">Good Examples:</h4>
                    <ul className="space-y-1 text-green-700">
                      <li>• "Would you like to...?"</li>
                      <li>• "Are you comfortable with...?"</li>
                      <li>• "How do you feel about...?"</li>
                      <li>• "Can I...?"</li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold text-[#7a6edc] mb-4">Setting Boundaries</h3>
                <div className="space-y-4">
                  <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                    <h4 className="font-bold text-blue-800 mb-2">Clear Communication:</h4>
                    <ul className="space-y-1 text-blue-700">
                      <li>• "I'm not comfortable with..."</li>
                      <li>• "I need to stop here."</li>
                      <li>• "That's not okay with me."</li>
                      <li>• "I'd prefer to..."</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Cultural & Social Context */}
        <section className="mb-16">
          <div className="bg-white/90 rounded-2xl shadow p-12 max-w-[1400px] mx-auto">
            <h2 className="text-3xl font-bold text-[#7a6edc] mb-8">Cultural & Social Context</h2>
            <div className="bg-[#faf8ff] rounded-xl p-8 border-2 border-[#f0e8ff]">
              <h3 className="text-2xl font-bold text-[#7a6edc] mb-4">Understanding Different Perspectives</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold text-lg mb-3 text-[#7a6edc]">Cultural Differences</h4>
                  <p className="text-lg leading-relaxed">Different cultures may have different norms around consent, communication, and relationships. It's important to:</p>
                  <ul className="mt-3 space-y-2 text-lg">
                    <li>• Learn about each other's cultural backgrounds</li>
                    <li>• Respect different communication styles</li>
                    <li>• Never assume someone's comfort level</li>
                    <li>• Ask questions and listen actively</li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-bold text-lg mb-3 text-[#7a6edc]">Social Pressures</h4>
                  <p className="text-lg leading-relaxed">Society often sends mixed messages about consent. Be aware of:</p>
                  <ul className="mt-3 space-y-2 text-lg">
                    <li>• Media portrayals of relationships</li>
                    <li>• Peer pressure and social expectations</li>
                    <li>• Gender stereotypes and assumptions</li>
                    <li>• The importance of individual choice</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Quiz Section */}
        <section className="mb-20">
          <div className="bg-white/90 rounded-2xl shadow p-12 max-w-[1400px] mx-auto mb-10">
            <h2 className="text-3xl font-bold text-[#7a6edc] mb-6">Consent Self-Check Quiz</h2>
            {!quizComplete ? (
              <div>
                <h3 className="text-xl font-bold mb-4">Q{quizStep + 1}: {QUIZ[quizStep].q}</h3>
                <div className="flex flex-col gap-4 mb-6">
                  {QUIZ[quizStep].options.map((opt, idx) => (
                    <button
                      key={opt}
                      className={`w-full text-left px-6 py-4 rounded-lg border-2 text-lg font-semibold transition shadow-sm ${quizAnswers[quizStep] === idx ? (idx === QUIZ[quizStep].answer ? 'border-green-500 bg-green-50' : 'border-red-400 bg-red-50') : 'border-gray-200 bg-white hover:bg-[#f0ebff]/40'}`}
                      onClick={() => handleQuizAnswer(idx)}
                      disabled={quizAnswers[quizStep] !== null}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {showQuizFeedback && (
                  <div className={`mb-6 flex items-center gap-3 text-lg font-semibold ${quizAnswers[quizStep] === QUIZ[quizStep].answer ? 'text-green-700' : 'text-red-700'}`}>
                    {quizAnswers[quizStep] === QUIZ[quizStep].answer ? <FaCheckCircle /> : <FaTimesCircle />} {QUIZ[quizStep].explanation}
                  </div>
                )}
                <button
                  className="bg-[#b7a4f9] text-white px-8 py-3 rounded font-bold text-lg shadow hover:bg-[#a290ee] transition"
                  onClick={nextQuiz}
                  disabled={quizAnswers[quizStep] === null}
                >
                  {quizStep < QUIZ.length - 1 ? 'Next Question' : 'See What You Learned'}
                </button>
              </div>
            ) : (
              <div className="text-center">
                <h3 className="text-2xl font-bold text-[#7a6edc] mb-4">What You Learned</h3>
                <p className="text-lg mb-6">Great job! You've learned the basics of consent. Remember: consent is ongoing, enthusiastic, and always required. Keep practicing and supporting others.</p>
                <p className="text-lg font-semibold text-[#7a6edc] mb-6">Your Score: {quizAnswers.filter((a, i) => a === QUIZ[i].answer).length} / {QUIZ.length}</p>
                <button
                  className="bg-[#b7a4f9] text-white px-8 py-3 rounded font-bold text-lg shadow hover:bg-[#a290ee] transition"
                  onClick={resetQuiz}
                >
                  Retake Quiz
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Scenario Practice Section */}
        <section className="mb-20">
          <div className="bg-white/90 rounded-2xl shadow p-12 max-w-[1400px] mx-auto mb-10">
            <h2 className="text-3xl font-bold text-[#7a6edc] mb-6">Scenario Practice</h2>
            {!scenarioComplete ? (
              <div>
                <h3 className="text-xl font-bold mb-4">Scenario {scenarioStep + 1}: {SCENARIOS[scenarioStep].scenario}</h3>
                <div className="flex flex-col gap-4 mb-6">
                  {SCENARIOS[scenarioStep].options.map((opt, idx) => (
                    <button
                      key={opt.text}
                      className={`w-full text-left px-6 py-4 rounded-lg border-2 text-lg font-semibold transition shadow-sm ${scenarioAnswers[scenarioStep] === idx ? (opt.correct ? 'border-green-500 bg-green-50' : 'border-red-400 bg-red-50') : 'border-gray-200 bg-white hover:bg-[#f0ebff]/40'}`}
                      onClick={() => handleScenarioAnswer(idx)}
                      disabled={scenarioAnswers[scenarioStep] !== null}
                    >
                      {opt.text}
                    </button>
                  ))}
                </div>
                {showScenarioFeedback && (
                  <div className={`mb-6 flex items-center gap-3 text-lg font-semibold ${SCENARIOS[scenarioStep].options[scenarioAnswers[scenarioStep] || 0].correct ? 'text-green-700' : 'text-red-700'}`}>
                    {SCENARIOS[scenarioStep].options[scenarioAnswers[scenarioStep] || 0].correct ? <FaCheckCircle /> : <FaTimesCircle />} {SCENARIOS[scenarioStep].options[scenarioAnswers[scenarioStep] || 0].feedback}
                  </div>
                )}
                <button
                  className="bg-[#b7a4f9] text-white px-8 py-3 rounded font-bold text-lg shadow hover:bg-[#a290ee] transition"
                  onClick={nextScenario}
                  disabled={scenarioAnswers[scenarioStep] === null}
                >
                  {scenarioStep < SCENARIOS.length - 1 ? 'Next Scenario' : 'Finish Practice'}
                </button>
              </div>
            ) : (
              <div className="text-center">
                <h3 className="text-2xl font-bold text-[#7a6edc] mb-4">You Did It!</h3>
                <p className="text-lg mb-6">You've practiced real-life consent scenarios. Keep using these skills to support yourself and others.</p>
                <p className="text-lg font-semibold text-[#7a6edc] mb-6">Your Score: {scenarioAnswers.filter((a, i) => a !== null && SCENARIOS[i].options[a].correct).length} / {SCENARIOS.length}</p>
                <button
                  className="bg-[#b7a4f9] text-white px-8 py-3 rounded font-bold text-lg shadow hover:bg-[#a290ee] transition"
                  onClick={resetScenario}
                >
                  Try Again
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Tips for Talking About Consent */}
        <section className="mb-20">
          <div className="bg-white/90 rounded-2xl shadow p-12 max-w-[1400px] mx-auto mb-10">
            <h2 className="text-3xl font-bold text-[#7a6edc] mb-6">Tips for Talking About Consent</h2>
            <ul className="list-disc pl-8 text-lg mb-6">
              {TIPS.map((tip, i) => (
                <li key={i} className="mb-2">{tip}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Downloadable Guides */}
        <section className="mb-20">
          <div className="bg-white/90 rounded-2xl shadow p-12 max-w-[1400px] mx-auto mb-10 text-center">
            <h2 className="text-3xl font-bold text-[#7a6edc] mb-6">Downloadable Guides & Resources</h2>
            <a href="https://www.rainn.org/articles/consent" target="_blank" rel="noopener noreferrer" className="bg-[#b7a4f9] text-white px-10 py-6 rounded-xl font-bold text-xl shadow hover:bg-[#a290ee] transition inline-block mb-4">RAINN: Consent Education</a>
            <a href="https://www.plannedparenthood.org/learn/relationships/consent" target="_blank" rel="noopener noreferrer" className="bg-[#b7a4f9] text-white px-10 py-6 rounded-xl font-bold text-xl shadow hover:bg-[#a290ee] transition inline-block ml-4">Planned Parenthood: Consent</a>
          </div>
        </section>
      </main>
    </div>
  );
} 