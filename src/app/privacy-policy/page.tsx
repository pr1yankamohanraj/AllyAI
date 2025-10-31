'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FaLock, FaUserShield, FaDatabase, FaUserCheck, FaRobot, FaExclamationTriangle, FaExternalLinkAlt, FaInfoCircle, FaTimesCircle, FaCheckCircle, FaTrashAlt, FaDownload, FaEnvelope, FaChevronDown, FaChevronUp, FaUserSecret, FaShieldAlt, FaUserSlash, FaUserClock } from 'react-icons/fa';

// Import the privacy policy sections from privacy-policies/page.tsx
import PrivacyPolicyFull from '../privacy-policies/PrivacyPolicyFull';
import TERMS from '../terms-of-use/terms';

const DATA_TABLE = [
  {
    type: 'Personal info (name, email)',
    meaning: 'If you submit a form or reach out',
    collected: true,
    tooltip: 'You do not need to provide your name or email to use AllyAI. Only required if you contact us directly.'
  },
  {
    type: 'AI chat messages',
    meaning: 'Conversations with our chatbot',
    collected: true,
    tooltip: 'Chat messages are stored anonymously or only for the duration of your session.'
  },
  {
    type: 'Location',
    meaning: 'For geofenced alerts (Crisis Loop only)',
    collected: true,
    tooltip: 'Location is only collected with your explicit permission for features like local alerts.'
  },
  {
    type: 'Device data',
    meaning: 'Browser type, etc.',
    collected: true,
    tooltip: 'Used for security and performance monitoring. No personal info.'
  },
];

const NEVER_DO = [
  'Sell or share your data',
  'Use your info for ads',
  'Require real names or emails to use basic features',
  'Track you across other websites',
  'Save sensitive content without your knowledge',
];

const CONTROL_OPTIONS = [
  'Turn off AI interactions at any time',
  'Clear your chat history',
  'Use the app anonymously',
  'Opt out of all data collection',
  'Request data deletion',
  'Export a copy of your data (if stored)',
];

const SECURITY_CARDS = [
  { icon: <FaLock className="text-3xl text-[#7a6edc] mb-2" />, title: 'End-to-end encrypted chat', desc: 'Your conversations are encrypted in transit.' },
  { icon: <FaUserSecret className="text-3xl text-[#7a6edc] mb-2" />, title: 'Anonymous data storage', desc: 'We never attach your identity to your data.' },
  { icon: <FaShieldAlt className="text-3xl text-[#7a6edc] mb-2" />, title: 'Firewalled database', desc: 'All data is protected behind secure firewalls.' },
  { icon: <FaUserSlash className="text-3xl text-[#7a6edc] mb-2" />, title: 'No third-party tracking', desc: 'No ad networks or invasive analytics.' },
];

const PRIVACY_POLICY_CONTENT = {
  effectiveDate: 'June 20, 2025',
  lastUpdated: 'June 20, 2025',
  introduction: 'We understand that privacy is essential—especially in the context of sexual assault response and recovery. This app is designed to provide support without requiring personal identification. We minimize data collection, prioritize encryption, and empower users with complete control over their information.',
  sections: [
    {
      title: 'Information We Collect',
      content: 'We only collect information that is essential to the functioning of the app, and only with your consent.',
      subsections: [
        {
          title: 'a. Automatically Collected Data',
          items: [
            'App usage logs (e.g., button taps, screen visits)',
            'Crash and performance reports (non-identifiable)',
            'Device information (e.g., OS version, app version)'
          ]
        },
        {
          title: 'b. Optional User-Provided Data',
          items: [
            'Notes, journal entries, or emotional logs',
            'Emergency contact information (if you enable SOS tools)',
            'Voice recordings (only for in-app features and never uploaded without consent)'
          ]
        },
        {
          title: 'c. Location Data',
          items: [
            'Location is collected only if you explicitly enable it',
            'Used solely for geolocation-based services like finding nearby shelters or clinics',
            'You can disable location at any time in your device settings'
          ]
        }
      ]
    },
    {
      title: 'What We Never Collect',
      items: [
        'We do not collect your name, email, or phone number by default',
        'We do not access your contacts, photos, messages, or files unless you explicitly grant permission',
        'We do not use third-party advertising tools that track you',
        'We do not sell, rent, or trade your data with advertisers or third parties'
      ]
    },
    {
      title: 'How Your Data Is Used',
      content: 'We use data only to support and improve your experience. Specifically:',
      items: [
        'To enable features like SOS tools, journaling, or local resource suggestions',
        'To help you find support based on your needs and location (if allowed)',
        'To improve app performance and reliability (via anonymous analytics)'
      ]
    },
    {
      title: 'Data Storage and Security',
      content: 'We take strong security measures to protect your data:',
      items: [
        'All sensitive data is encrypted in transit and at rest',
        'Optional personal content (e.g., notes) is stored locally on your device, not in the cloud unless you enable backups',
        'If data is stored in the cloud, it is hosted on secure, HIPAA-compliant servers',
        'You can delete your data at any time'
      ]
    },
    {
      title: 'Anonymous and Offline Use',
      content: 'We designed this app so that it can be used completely anonymously. You can:',
      items: [
        'Access all major features without signing up',
        'Use offline mode to avoid any data transmission',
        'Avoid storing sensitive data unless you choose to'
      ]
    },
    {
      title: 'Your Rights and Controls',
      content: 'You have full control over your data.',
      items: [
        'You can view, edit, or delete journal entries or other content you create',
        'You can disable access to location or microphone at any time',
        'You can clear your entire app history with a single button',
        'If accounts are offered in future versions, you will be able to delete your account at any time'
      ]
    },
    {
      title: 'Data Sharing and Disclosure',
      content: 'We do not share your data with law enforcement or other entities unless:',
      items: [
        'Required by a valid court order (which will be carefully reviewed)',
        'You request it (e.g., to send an emergency message or SOS)',
        'You voluntarily opt to share your information (e.g., with a counselor)'
      ],
      additional: 'We do not work with ad networks or third-party trackers.'
    },
    {
      title: 'Third-Party Services',
      content: 'Some features (such as maps or hotlines) may rely on external services. We make every effort to use providers that respect privacy. Links to third-party resources do not imply data sharing.'
    },
    {
      title: 'Children\'s Privacy',
      content: 'This app is not intended for children under the age of 18. We do not knowingly collect data from minors. If we learn that a minor has provided information without parental consent, we will promptly delete it.'
    },
    {
      title: 'Changes to This Policy',
      content: 'We may update this Privacy Policy from time to time. When we do, we will:',
      items: [
        'Post the updated version with the new date',
        'Notify users if changes are significant (via app alert or banner)'
      ]
    }
  ]
};

export default function PrivacyDataSafetyHub() {
  const router = useRouter();
  const [openLegal, setOpenLegal] = useState<number | null>(null);
  const [feedback, setFeedback] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const bgColor = '#ffffff';
  const pastelPurpleLight = '#c6b8ff';
  const headerBgColor = '#f9f7ff';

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
          {[
            { label: 'Home', route: '/' },
            { label: 'Knowledge Hub', route: '/knowledge-hub' },
            { label: 'Support Hub', route: '/support-hub' },
            { label: 'Contact', route: '/contact' },
            { label: 'Aid Provider Login', route: '/provider-login', isButton: true },
          ].map(({ label, route, isButton }) => (
            <button
              key={label}
              onClick={() => router.push(route)}
              className={`transition duration-300 font-semibold ${
                isButton
                  ? 'bg-[#b7a4f9] text-white hover:bg-[#f0ebff] px-6 py-3 rounded-md shadow-md'
                  : 'hover:underline px-4 py-2'
              }`}
            >
              {label}
            </button>
          ))}
        </nav>
      </div>
      <main className="py-20 px-6 max-w-screen-2xl mx-auto">
        {/* Title & Subtitle */}
        <h1 className="text-5xl md:text-6xl font-bold text-[#8f81d6] text-center mb-4">Privacy & Data Safety Hub</h1>
        <p className="text-xl text-center text-gray-700 mb-10 max-w-2xl mx-auto">
          How we protect your safety, identity, and information on AllyAI.
        </p>
        {/* Intro Section */}
        <div className="bg-white/90 rounded-2xl shadow p-12 mb-24 max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-[#7a6edc] mb-2">Our Mission</h2>
          <p className="text-lg text-gray-700">
            As a student developer, I built AllyAI to help people facing sensitive, often traumatic experiences. I take privacy and safety extremely seriously. This page outlines what’s collected, how it’s protected, and what you control.
          </p>
        </div>
        {/* What Data We Collect */}
        <section className="mb-20 pb-12">
          <div className="border-b-2 border-[#e6e0ff] w-screen -mx-6 mb-12" style={{ marginLeft: 'calc(-50vw + 50%)', marginRight: 'calc(-50vw + 50%)' }}></div>
          <h2 className="text-3xl font-bold text-[#7a6edc] mb-8 text-center">What Data We Collect</h2>
          <div className="overflow-x-auto max-w-7xl mx-auto">
            <table className="min-w-full bg-white/90 rounded-xl shadow max-w-7xl mx-auto">
              <thead>
                <tr className="bg-[#f0ebff] text-[#7a6edc]">
                  <th className="px-6 py-3 text-left text-lg font-semibold">Type of Data</th>
                  <th className="px-6 py-3 text-left text-lg font-semibold">What It Means</th>
                  <th className="px-6 py-3 text-center text-lg font-semibold">Collected?</th>
                </tr>
              </thead>
              <tbody>
                {DATA_TABLE.map((row, i) => (
                  <tr key={i} className="border-b last:border-none">
                    <td className="px-6 py-4 flex items-center gap-2">
                      {row.type}
                      <span className="relative group">
                        <FaInfoCircle className="text-[#b7a4f9] cursor-pointer" />
                        <span className="absolute left-1/2 -translate-x-1/2 mt-2 w-56 bg-black text-white text-xs rounded p-2 opacity-0 group-hover:opacity-100 transition pointer-events-none z-10">
                          {row.tooltip}
                        </span>
                      </span>
                    </td>
                    <td className="px-6 py-4">{row.meaning}</td>
                    <td className="px-6 py-4 text-center">
                      {row.collected ? (
                        <FaCheckCircle className="inline text-green-500 text-xl" title="Collected" />
                      ) : (
                        <FaTimesCircle className="inline text-red-500 text-xl" title="Not Collected" />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        {/* What We NEVER Do */}
        <section className="mb-20 pb-12">
          <div className="border-b-2 border-[#e6e0ff] w-screen -mx-6 mb-12" style={{ marginLeft: 'calc(-50vw + 50%)', marginRight: 'calc(-50vw + 50%)' }}></div>
          <div className="bg-red-100/80 border-l-8 border-red-300 rounded-2xl shadow p-12 max-w-7xl mx-auto">
            <h2 className="text-2xl font-bold text-red-600 mb-4">What We <span className="underline">NEVER</span> Do</h2>
            <ul className="space-y-3">
              {NEVER_DO.map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-lg text-red-700 font-semibold">
                  <FaTimesCircle className="text-xl" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </section>
        {/* Your Control Options */}
        <section className="mb-20 pb-12">
          <div className="border-b-2 border-[#e6e0ff] w-screen -mx-6 mb-12" style={{ marginLeft: 'calc(-50vw + 50%)', marginRight: 'calc(-50vw + 50%)' }}></div>
          <div className="bg-white/90 rounded-2xl shadow p-12 max-w-7xl mx-auto">
            <h2 className="text-2xl font-bold text-[#7a6edc] mb-6 text-center">Your Control Options</h2>
            <ul className="space-y-4">
              {CONTROL_OPTIONS.map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-lg text-green-700 font-semibold">
                  <FaCheckCircle className="text-xl" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </section>
        {/* Data Security Practices */}
        <section className="mb-20 pb-12">
          <div className="border-b-2 border-[#e6e0ff] w-screen -mx-6 mb-12" style={{ marginLeft: 'calc(-50vw + 50%)', marginRight: 'calc(-50vw + 50%)' }}></div>
          <h2 className="text-3xl font-bold text-[#7a6edc] mb-8 text-center">Data Security Practices</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 max-w-7xl mx-auto">
            {SECURITY_CARDS.map((card, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center">
                {card.icon}
                <h3 className="text-lg font-bold text-[#7a6edc] mb-2 text-center">{card.title}</h3>
                <p className="text-gray-700 text-center text-sm">{card.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-500 mt-6">We use industry-standard tools with no invasive tracking.</p>
        </section>
        {/* How We Handle Emergencies */}
        <section className="mb-20 pb-12">
          <div className="border-b-2 border-[#e6e0ff] w-screen -mx-6 mb-12" style={{ marginLeft: 'calc(-50vw + 50%)', marginRight: 'calc(-50vw + 50%)' }}></div>
          <div className="bg-white/90 rounded-2xl shadow p-12 max-w-7xl mx-auto">
            <h2 className="text-2xl font-bold text-[#7a6edc] mb-4">How We Handle Emergencies</h2>
            <ul className="list-disc pl-8 text-lg space-y-3">
              <li>If AllyAI ever notices language that might signal danger (e.g., self-harm or crisis):</li>
              <li>We do <span className="font-bold">not</span> track or report users.</li>
              <li>Instead, we offer immediate hotline and human support options.</li>
              <li>Users are always in control.</li>
            </ul>
            <p className="text-gray-600 mt-4">We use clear, supportive language—never vague threats or legal-speak.</p>
          </div>
        </section>
        {/* Children’s Privacy Disclaimer */}
        <section className="mb-20 pb-12">
          <div className="border-b-2 border-[#e6e0ff] w-screen -mx-6 mb-12" style={{ marginLeft: 'calc(-50vw + 50%)', marginRight: 'calc(-50vw + 50%)' }}></div>
          <div className="bg-white/90 rounded-2xl shadow p-12 max-w-7xl mx-auto">
            <h2 className="text-2xl font-bold text-[#7a6edc] mb-4">Children's Privacy Disclaimer</h2>
            <p className="text-lg text-gray-700">AllyAI is not intended for users under 18. We don't knowingly collect information from children.</p>
          </div>
        </section>
        {/* Transparency & Legal Section */}
        <section className="mb-20 pb-12">
          <div className="border-b-2 border-[#e6e0ff] w-screen -mx-6 mb-12" style={{ marginLeft: 'calc(-50vw + 50%)', marginRight: 'calc(-50vw + 50%)' }}></div>
          <h2 className="text-3xl font-bold text-[#7a6edc] mb-8 text-center">Transparency & Legal</h2>
          <div className="max-w-7xl mx-auto">
            {/* Terms of Use Section */}
            <div className="mb-4 border rounded-lg shadow">
              <button
                className="w-full flex items-center justify-between px-6 py-4 bg-[#f0ebff] text-[#7a6edc] font-bold text-lg rounded-t-lg focus:outline-none"
                onClick={() => setOpenLegal(openLegal === 0 ? null : 0)}
              >
                Terms of Use
                {openLegal === 0 ? <FaChevronUp /> : <FaChevronDown />}
              </button>
              {openLegal === 0 && (
                <div className="bg-white px-6 py-4 rounded-b-lg text-gray-700">
                  <div className="bg-white rounded-xl shadow-xl p-8 md:p-12 border-2 border-[#b7a4f9]">
                    <h1 className="text-4xl font-bold text-center mb-6 text-[#8f81d6]">Terms of Use</h1>
                    {TERMS.map((section, i) => (
                      <section key={i} className="mb-10">
                        <h2 className="text-2xl font-bold text-[#7a6edc] mb-3">{section.title}</h2>
                        <p className="text-lg text-gray-700 leading-relaxed">{section.content}</p>
                      </section>
                    ))}
                  </div>
                </div>
              )}
            </div>
            {/* Privacy Policy Section */}
            <div className="mb-4 border rounded-lg shadow">
              <button
                className="w-full flex items-center justify-between px-6 py-4 bg-[#f0ebff] text-[#7a6edc] font-bold text-lg rounded-t-lg focus:outline-none"
                onClick={() => setOpenLegal(openLegal === 1 ? null : 1)}
              >
                Privacy Policy
                {openLegal === 1 ? <FaChevronUp /> : <FaChevronDown />}
              </button>
              {openLegal === 1 && (
                <div className="bg-white px-6 py-4 rounded-b-lg text-gray-700">
                  <div className="bg-white rounded-xl shadow-xl p-8 md:p-12 border-2 border-[#b7a4f9]">
                    <h1 className="text-4xl font-bold text-center mb-6 text-[#8f81d6]">Privacy Policy</h1>
                    <div className="text-center mb-8 text-gray-600">
                      <p><strong>Effective Date:</strong> {PRIVACY_POLICY_CONTENT.effectiveDate}</p>
                      <p><strong>Last Updated:</strong> {PRIVACY_POLICY_CONTENT.lastUpdated}</p>
                    </div>

                    <div className="bg-red-50 border-l-4 border-red-400 p-6 mb-8">
                      <div className="flex items-center gap-3 mb-3">
                        <FaExclamationTriangle className="text-2xl text-red-500" />
                        <h2 className="text-xl font-bold text-red-700">IMPORTANT: You Must Agree to Continue</h2>
                      </div>
                      <p className="text-lg text-red-700 font-semibold">
                        By reading and continuing to use this platform, you acknowledge that you have read, understood, and agree to this Privacy Policy. If you do not agree to these terms, please do not use this application.
                      </p>
                    </div>
                    
                    <div className="bg-blue-50 border-l-4 border-blue-400 p-6 mb-8">
                      <p className="text-lg text-gray-700 leading-relaxed">
                        We are committed to safeguarding your privacy and dignity. This Privacy Policy explains how we collect, use, protect, and share your information when you use our platform. This application is built for survivors, allies, and communities impacted by sexual assault, and our highest priority is protecting your safety, anonymity, and trust.
                      </p>
                    </div>

                    <div className="bg-green-50 border-l-4 border-green-400 p-6 mb-8">
                      <h2 className="text-2xl font-bold text-[#7a6edc] mb-4">Introduction</h2>
                      <p className="text-lg text-gray-700 leading-relaxed">
                        {PRIVACY_POLICY_CONTENT.introduction}
                      </p>
                    </div>

                    {PRIVACY_POLICY_CONTENT.sections.map((section, index) => (
                      <section key={index} className="mb-10">
                        <h2 className="text-2xl font-bold text-[#7a6edc] mb-4">{section.title}</h2>
                        
                        {section.content && (
                          <p className="text-lg text-gray-700 leading-relaxed mb-4">
                            {section.content}
                          </p>
                        )}

                        {section.subsections && (
                          <div className="space-y-4">
                            {section.subsections.map((subsection, subIndex) => (
                              <div key={subIndex} className="ml-4">
                                <h3 className="text-xl font-semibold text-[#7a6edc] mb-2">{subsection.title}</h3>
                                <ul className="list-disc pl-6 space-y-1">
                                  {subsection.items.map((item, itemIndex) => (
                                    <li key={itemIndex} className="text-gray-700">{item}</li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        )}

                        {section.items && (
                          <ul className="list-disc pl-6 space-y-2">
                            {section.items.map((item, itemIndex) => (
                              <li key={itemIndex} className="text-gray-700">{item}</li>
                            ))}
                          </ul>
                        )}

                        {section.additional && (
                          <p className="text-lg text-gray-700 leading-relaxed mt-4">
                            {section.additional}
                          </p>
                        )}
                      </section>
                    ))}

                    <div className="bg-purple-50 border-l-4 border-purple-400 p-6 mt-8">
                      <div className="text-center">
                        <h3 className="text-xl font-bold text-[#7a6edc] mb-2">You are in control. You are safe here.</h3>
                        <p className="text-lg text-gray-700">We're here to support—not track—you.</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
            {/* Third-party Tools Section */}
            <div className="mb-4 border rounded-lg shadow">
              <button
                className="w-full flex items-center justify-between px-6 py-4 bg-[#f0ebff] text-[#7a6edc] font-bold text-lg rounded-t-lg focus:outline-none"
                onClick={() => setOpenLegal(openLegal === 2 ? null : 2)}
              >
                Third-party Tools
                {openLegal === 2 ? <FaChevronUp /> : <FaChevronDown />}
              </button>
              {openLegal === 2 && (
                <div className="bg-white px-6 py-4 rounded-b-lg text-gray-700">
                  We use trusted tools like Firebase, Clerk, etc. (List all third-party services used for authentication, storage, etc.)
                </div>
              )}
            </div>
          </div>
        </section>
        {/* Feedback & Concerns Box */}
        <section className="mb-20 pb-12">
          <div className="border-b-2 border-[#e6e0ff] w-screen -mx-6 mb-12" style={{ marginLeft: 'calc(-50vw + 50%)', marginRight: 'calc(-50vw + 50%)' }}></div>
          <div className="bg-white/90 rounded-2xl shadow p-12 max-w-7xl mx-auto">
            <h2 className="text-2xl font-bold text-[#7a6edc] mb-4">Feedback & Concerns</h2>
            {submitted ? (
              <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
                <div className="mb-4">
                  <p className="font-semibold">Thank you for your feedback! We'll review it soon.</p>
                  <p className="text-sm mt-1">Contact: officiallyallyai@gmail.com</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFeedback('');
                    setEmail('');
                  }}
                  className="bg-[#b7a4f9] text-white hover:bg-[#f0ebff] px-4 py-2 rounded-md text-sm font-medium transition duration-300"
                >
                  Submit Another Response
                </button>
              </div>
            ) : (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  setSubmitted(true);
                  
                  try {
                    const formData = new FormData();
                    formData.append('feedback', feedback);
                    if (email) formData.append('email', email);
                    
                    const response = await fetch('/api/feedback', {
                      method: 'POST',
                      body: formData,
                    });
                    
                    if (!response.ok) {
                      throw new Error('Failed to submit feedback');
                    }
                    
                    setFeedback('');
                    setEmail('');
                  } catch (error) {
                    console.error('Error submitting feedback:', error);
                    setSubmitted(false);
                    alert('Failed to submit feedback. Please try again or contact us directly at officiallyallyai@gmail.com');
                  }
                }}
                className="space-y-4"
              >
                <textarea
                  className="w-full border rounded p-3 text-lg"
                  rows={4}
                  placeholder="Report a privacy concern, ask a question, or request data deletion..."
                  value={feedback}
                  onChange={e => setFeedback(e.target.value)}
                  required
                />
                <input
                  className="w-full border rounded p-3 text-lg"
                  type="email"
                  placeholder="Your email (optional)"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                />
                <button
                  type="submit"
                  className="bg-[#b7a4f9] text-white px-8 py-3 rounded font-bold text-lg shadow hover:bg-[#a290ee] transition"
                >
                  Submit
                </button>
              </form>
            )}
            <div className="text-gray-600 mt-4 text-sm flex items-center gap-2">
              <FaEnvelope /> Contact: <a href="mailto:officiallyallyai@gmail.com" className="underline text-[#7a6edc]">officiallyallyai@gmail.com</a>
            </div>
          </div>
        </section>
        {/* Final Reassurance (Student Note) */}
        <section className="mb-20">
          <div className="bg-white/90 rounded-2xl shadow p-12 max-w-7xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-[#7a6edc] mb-4">A Note from the Developer</h2>
            <p className="text-lg text-gray-700">
              I built AllyAI because I care. Privacy and data safety aren’t optional — they’re the foundation. If you ever feel unsure, confused, or uncomfortable, I want you to reach out. I’ll listen and improve.
            </p>
          </div>
        </section>

      </main>
    </div>
  );
}
