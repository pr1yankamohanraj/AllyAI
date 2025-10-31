'use client';

import React from 'react';
import { useRouter } from 'next/navigation';

export default function FindSupportServicesPage() {
  const router = useRouter();

  const bgColor = '#ffffff';
  const pastelPurpleLight = '#c6b8ff';
  const headerBgColor = '#f9f7ff';

  const services = [
    {
      title: 'Emotional and Mental Health Support',
      overview:
        'Access counseling, therapy, crisis hotlines, and peer support to navigate emotional challenges and trauma.',
      details: [
        '24/7 crisis hotlines for immediate help.',
        'Individual, group, and family therapy with licensed professionals.',
        'Psychiatric evaluations and medication management.',
        'Peer support groups for shared understanding and healing.',
        'Telehealth counseling and mental health apps.',
      ],
    },
    {
      title: 'Medical and Health Services',
      overview:
        'Comprehensive care including emergency treatment, primary care, specialists, mobile clinics, and pharmacy services.',
      details: [
        'Emergency Medical Services (EMS) for urgent care.',
        'Primary care providers for routine and preventive care.',
        'Specialists for focused treatment.',
        'Mobile clinics and telemedicine for accessibility.',
        'Pharmacies for medication, vaccines, and counseling.',
      ],
    },
    {
      title: 'Financial and Legal Assistance',
      overview:
        'Programs and experts to assist with emergency funds, insurance claims, legal rights, and government benefits.',
      details: [
        'Emergency grants and loans.',
        'Legal aid for housing, employment, immigration, and insurance.',
        'Insurance claim support.',
        'Help accessing SNAP, unemployment, and other benefits.',
      ],
    },
    {
      title: 'Housing and Shelter Services',
      overview:
        'Short-term and long-term shelter options, rental assistance, and supportive housing to regain stability.',
      details: [
        'Emergency shelters for immediate refuge.',
        'Transitional housing with supportive services.',
        'Rental assistance programs.',
        'Supportive housing combining accommodation and social services.',
      ],
    },
    {
      title: 'Educational and Community Resources',
      overview:
        'Opportunities for learning, resilience-building, and community connection through workshops and support groups.',
      details: [
        'Workshops on disaster preparedness, mental health, and finances.',
        'Resource navigation assistance.',
        'Peer support and volunteer opportunities.',
        'Community centers and libraries offering events and internet access.',
      ],
    },
    {
        title: 'Legal and Advocacy Support',
        overview:
          'Access legal advice, advocacy services, and support navigating rights and protections.',
        details: [
          'Free or low-cost legal counseling.',
          'Advocates to help understand and assert your rights.',
          'Assistance with protective orders and court procedures.',
          'Support for accessing victim compensation and benefits.',
        ],
      },
  ];

  return (
    <div
      className="min-h-screen relative font-serif text-[#3a3a3a] overflow-y-auto bg-[#f9f7ff]"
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
        <nav className="w-full max-w-[1920px] mx-auto flex items-center justify-between px-32 py-8">
          {[
            { label: 'Home', route: '/' },
            { label: 'Resources', route: '/resources' },
            { label: 'Stories', route: '/stories' },
            { label: 'Contact', route: '/contact' },
            { label: 'Aid Provider Login', route: '/provider-login', isButton: true },
          ].map(({ label, route, isButton }) => (
            <button
              key={label}
              onClick={() => router.push(route)}
              className={`transition duration-300 font-semibold ${
                isButton
                  ? 'bg-[#b7a4f9] text-white hover:bg-[#f0ebff] px-8 py-4 rounded-md shadow-md'
                  : 'hover:underline px-6 py-3 text-lg'
              }`}
            >
              {label}
            </button>
          ))}
        </nav>
      </div>

      <main className="flex flex-col items-center justify-center px-12 py-28 max-w-[1600px] mx-auto text-center space-y-6">
        <h1 className="text-7xl font-bold text-[#8f81d6] leading-tight max-w-5xl">
          Find Support Services
        </h1>

        <p className="text-3xl text-gray-700 max-w-4xl leading-relaxed">
          Discover detailed information about essential services to support you during times of need. Learn how each service can help, common examples, and tips for accessing them.
        </p>

        <div className="w-full max-w-[1400px] grid grid-cols-1 md:grid-cols-2 gap-10">
          {services.map(({ title, overview, details }, i) => (
            <section
              key={i}
              className="bg-white rounded-xl shadow-lg p-10 text-left text-[#3a3a3a] flex flex-col"
            >
              <h2 className="text-4xl font-bold text-[#7a6edc] mb-4">{title}</h2>
              <p className="text-xl text-gray-700 mb-6">{overview}</p>
              <ul className="list-disc list-inside text-lg text-gray-700 space-y-2 flex-1">
                {details.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <button
          onClick={() => router.push('/resources')}
          className="bg-[#8f81d6] hover:bg-[#6f61c0] px-28 py-6 rounded-xl text-white text-4xl font-bold shadow-lg transition translate-y-5"
        >
          Explore More Resources
        </button>
      </main>
    </div>
  );
}
