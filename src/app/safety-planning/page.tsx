'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import UserProfileHeader from '../components/UserProfileHeader';

export default function SafetyPlanningToolsPage() {
  const router = useRouter();
  const bgColor = '#ffffff';
  const pastelPurpleLight = '#c6b8ff';
  const headerBgColor = '#f9f7ff';

  const sections = [
    {
      title: 'Why Safety Planning Matters',
      titleStyle: 'uppercase text-4xl font-extrabold tracking-wider',
      overview:
        'A safety plan helps you prepare for situations where you feel unsafe or threatened. It can include steps for leaving quickly, securing important items, and keeping trusted contacts informed.',
      details: [
        'Safety plans help reduce fear and uncertainty by giving you a clear plan of action.',
        'They can be shared with counselors, advocates, or trusted friends to support you.',
        'Plans should be updated regularly to match changing circumstances or risks.',
      ],
      buttonLabel: 'Create Safety Plan Template',
      buttonLink: '/safety-plan-template',
    },
    {
      title: 'Technology & Privacy Safety',
      titleStyle: 'italic text-5xl font-semibold',
      overview:
        'Digital safety is an important part of planning. Consider how your devices, accounts, and apps might impact your privacy or alert someone monitoring your activity.',
      details: [
        'Use secure passwords and enable two-factor authentication on sensitive accounts.',
        'Know how to clear your browser history and search activity.',
        'Consider using secure messaging apps like Signal for private conversations.',
        'Turn off location sharing on your devices or apps when needed.',
        'Learn about spyware and how to check devices for monitoring software.',
      ],
      buttonLabel: 'See Online Safety Tips',
      buttonLink: 'https://www.techsafety.org/resources-survivors',
    },
    {
      title: 'Identifying Trusted Contacts',
      titleStyle: 'underline text-5xl font-bold',
      overview:
        'Part of safety planning is knowing who you can rely on for help. Trusted contacts can support you during emergencies or times of crisis.',
      details: [
        'Choose people who believe and support you unconditionally.',
        'Discuss your safety plan with them so they understand how to help.',
        'Agree on safe words or phrases you can use to signal distress.',
        'Keep copies of emergency numbers and your plan with them if possible.',
        'Review boundaries with your contacts, including what information you are comfortable sharing.',
      ],
      buttonLabel: 'Learn About Trusted Contacts',
      buttonLink: 'https://www.eriecounty.oh.gov/DevelopingYourSupportSystem.aspx',
    },
    {
      title: 'Emergency Resources & Hotlines',
      titleStyle: 'text-4xl font-bold text-[#7a6edc]',
      overview:
        'Knowing where to turn in an emergency is essential. Keep a list of hotlines, shelters, and legal resources accessible and up-to-date.',
      details: [
        'National Sexual Assault Hotline: 1-800-656-4673 (RAINN)',
        'National Domestic Violence Hotline: 1-800-799-7233',
        'Local emergency services: 911 for immediate danger.',
        'Nearby shelters and advocacy organizations for safe refuge.',
        'Legal aid organizations to help with protective orders or other legal needs.',
      ],
      buttonLabel: 'View Emergency Resources',
      buttonLink: 'https://www.rainn.org/resources',
    },
    {
      title: 'Creating a Personalized Plan',
      titleStyle: 'text-5xl font-bold uppercase',
      overview:
        'A safety plan should reflect your unique needs, circumstances, and risks. Tailoring it ensures it’s practical and realistic for your life.',
      details: [
        'Consider transportation options for leaving quickly.',
        'Pack a “go bag” with essentials: ID, medications, keys, money, phone charger.',
        'Identify safe places you can stay short-term and long-term.',
        'Create a plan for children, pets, or dependents if applicable.',
        'Practice your plan when you feel safe so you’re ready if needed.',
      ],
      buttonLabel: 'Create Your Safety Plan',
      buttonLink: 'https://www.thehotline.org/plan-for-safety/create-your-personal-safety-plan/',
    },
  ];

  return (
    <div
      className="min-h-screen relative font-serif overflow-y-auto"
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

      <main className="flex flex-col items-center justify-center px-12 py-28 max-w-[1600px] mx-auto text-center space-y-16">
        <h1
          className="text-7xl font-bold leading-tight max-w-5xl"
          style={{ color: '#8f81d6' }}
        >
          Safety Planning Tools
        </h1>

        <p className="text-3xl text-gray-700 max-w-4xl leading-relaxed">
          Build a personalized safety plan, protect your privacy, and stay prepared with these essential tools and resources.
        </p>

        <div className="w-full max-w-[1400px] flex flex-col gap-14">
          {sections.map(({ title, titleStyle, overview, details, buttonLabel, buttonLink }, i) => (
            <section
              key={i}
              className="bg-white rounded-xl shadow-lg p-12 text-left space-y-6"
              style={{ color: '#3a3a3a' }}
            >
              <h2 className={titleStyle}>{title}</h2>
              <p className="text-2xl text-gray-700">{overview}</p>
              <ul className="list-disc list-inside text-xl text-gray-700 space-y-3">
                {details.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
              <button
                onClick={() => window.open(buttonLink, '_blank')}
                className="bg-[#8f81d6] hover:bg-[#6f61c0] text-white font-bold rounded-lg px-8 py-4 shadow-md text-xl transition"
              >
                {buttonLabel}
              </button>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
