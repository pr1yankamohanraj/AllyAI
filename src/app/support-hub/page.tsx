'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { FaComments, FaBookOpen, FaRegListAlt, FaFileAlt, FaMapMarkedAlt, FaBalanceScale } from 'react-icons/fa';
import UserProfileHeader from '../components/UserProfileHeader';

const cards = [
  {
    title: 'AI Support Chatbot',
    description: 'Get instant, trauma-informed support from AllyAI.',
    icon: <FaComments className="text-4xl text-[#8f81d6] mb-2" />,
    route: '/ai-assistant',
  },
  {
    title: 'Trauma Journal',
    description: 'Privately reflect and track your healing journey.',
    icon: <FaBookOpen className="text-4xl text-[#8f81d6] mb-2" />,
    route: '/trauma-journal',
  },
  {
    title: 'Crisis Plan Builder',
    description: 'Create a personalized plan for safety and support.',
    icon: <FaRegListAlt className="text-4xl text-[#8f81d6] mb-2" />,
    route: '/crisis-plan',
  },
  {
    title: 'Live Document Generator',
    description: 'Generate letters, reports, or forms you may need.',
    icon: <FaFileAlt className="text-4xl text-[#8f81d6] mb-2" />,
    route: '/document-generator',
  },
  {
    title: 'Rights Navigator Tool',
    description: 'Understand your legal rights and options.',
    icon: <FaBalanceScale className="text-4xl text-[#8f81d6] mb-2" />,
    route: '/rights-navigator',
  },
  {
    title: 'Resource Map / Local Navigator',
    description: 'Find local resources and support services near you.',
    icon: <FaMapMarkedAlt className="text-4xl text-[#8f81d6] mb-2" />,
    route: '/resource-map',
  },
];

export default function SupportHubPage() {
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
        <h1 className="text-5xl md:text-6xl font-bold text-[#8f81d6] text-center mb-8">Support Hub</h1>
        <p className="text-xl text-center text-gray-700 mb-16 max-w-3xl mx-auto">
          Access powerful tools and support resources designed to help you heal, stay safe, and navigate your journey. Click a card to get started.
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
      </main>
    </div>
  );
} 