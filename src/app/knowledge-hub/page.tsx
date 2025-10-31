'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { FaBook, FaUsers, FaGraduationCap, FaClipboardCheck, FaHandsHelping, FaRobot, FaShieldAlt, FaChartBar, FaGavel, FaDownload } from 'react-icons/fa';
import UserProfileHeader from '../components/UserProfileHeader';

const cards = [
  {
    title: 'Resources',
    description: 'Find support services, healing tools, and more.',
    icon: <FaBook className="text-4xl text-[#8f81d6] mb-2" />,
    route: '/resources',
  },
  {
    title: 'Survivor Stories',
    description: 'Read and share real stories from survivors.',
    icon: <FaUsers className="text-4xl text-[#8f81d6] mb-2" />,
    route: '/stories',
  },
  {
    title: 'Ally Academy',
    description: 'Learn how to be a trauma-informed ally.',
    icon: <FaGraduationCap className="text-4xl text-[#8f81d6] mb-2" />,
    route: '/ally-academy',
  },
  {
    title: 'Consent Education + Quiz',
    description: 'Understand consent and test your knowledge.',
    icon: <FaClipboardCheck className="text-4xl text-[#8f81d6] mb-2" />,
    route: '/consent-education',
  },
  {
    title: 'How to Respond to a Disclosure',
    description: 'Guides and tools for supporting someone who discloses.',
    icon: <FaHandsHelping className="text-4xl text-[#8f81d6] mb-2" />,
    route: '/disclosure-guides',
  },
  {
    title: 'Ethical AI in Trauma Care',
    description: 'Learn how AllyAI is built ethically and safely.',
    icon: <FaRobot className="text-4xl text-[#8f81d6] mb-2" />,
    route: '/ethical-ai',
  },
  {
    title: 'Privacy + Data Safety Hub',
    description: 'Understand how your data is protected.',
    icon: <FaShieldAlt className="text-4xl text-[#8f81d6] mb-2" />,
    route: '/privacy-policy',
  },
  {
    title: 'Metrics and Progress Dashboard',
    description: 'See AllyAI’s impact and progress.',
    icon: <FaChartBar className="text-4xl text-[#8f81d6] mb-2" />,
    route: '/dashboard',
  },

  {
    title: 'Legal Terms Glossary',
    description: 'Look up important legal terms and definitions.',
    icon: <FaGavel className="text-4xl text-[#8f81d6] mb-2" />,
    route: '/legal-glossary',
  },
];

export default function KnowledgeHubPage() {
  const router = useRouter();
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
      <main className="py-20 px-4 max-w-screen-2xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold text-[#8f81d6] text-center mb-8">Knowledge Hub</h1>
        <p className="text-xl text-center text-gray-700 mb-16 max-w-3xl mx-auto">
          Explore all the resources, guides, and learning tools AllyAI has to offer. Click a card to get started.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {cards.map(card => (
            <button
              key={card.title}
              onClick={() => router.push(card.route)}
              className="bg-white rounded-2xl shadow-lg p-10 flex flex-col items-center hover:shadow-2xl transition group border-2 border-transparent hover:border-[#b7a4f9] focus:outline-none"
            >
              {card.icon}
              <h2 className="text-2xl font-bold text-[#7a6edc] mb-2 group-hover:underline">{card.title}</h2>
              <p className="text-lg text-gray-600 text-center">{card.description}</p>
            </button>
          ))}
        </div>


        {/* End of main content */}
      </main>
    </div>
  );
} 