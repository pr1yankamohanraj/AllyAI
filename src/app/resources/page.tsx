'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import {
  HeartHandshake,
  Users,
  ShieldCheck,
  AlertTriangle
} from 'lucide-react';
import UserProfileHeader from '../components/UserProfileHeader';

export default function LearnAboutSexualAssault() {
  const router = useRouter();

  const bgColor = '#ffffff';
  const pastelPurpleLight = '#c6b8ff';
  const headerBgColor = '#f9f7ff';

  const tiles = [
    {
      title: 'Healing Tools',
      route: '/healing-tools',
      icon: HeartHandshake,
    },
    {
      title: 'Find Support Services',
      route: '/support-services',
      icon: Users,
    },
    {
      title: 'Legal Rights and Reporting',
      route: '/legal-rights',
      icon: ShieldCheck,
    },
    {
      title: 'Safety Planning Tools',
      route: '/safety-planning',
      icon: AlertTriangle,
    },
  ];

  return (
    <div
      className="min-h-screen relative font-serif text-[#3a3a3a]"
      style={{ backgroundColor: headerBgColor }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background: `radial-gradient(circle at top left, ${pastelPurpleLight} 15%, transparent 40%), radial-gradient(circle at bottom right, ${pastelPurpleLight} 15%, transparent 40%)`,
          mixBlendMode: 'soft-light',
          opacity: 0.25,
        }}
      />

      <header className="w-full shadow sticky top-0 z-50" style={{ backgroundColor: bgColor }}>
        <nav className="w-full max-w-[1600px] mx-auto flex items-center justify-between px-24 py-8">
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
                className="transition duration-300 font-semibold hover:underline"
              >
                {label}
              </button>
            ))}
          </div>
          <div className="flex items-center space-x-4">
            <UserProfileHeader />
            <button
              onClick={() => router.push('/provider-login')}
              className="bg-[#b7a4f9] text-white hover:bg-[#f0ebff] px-8 py-4 rounded-md shadow-md font-semibold transition"
            >
              Aid Provider Login
            </button>
          </div>
        </nav>
      </header>

      <main className="px-6 py-20 max-w-screen-xl mx-auto space-y-16">
        <section className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-[#8f81d6] mb-6">Resources</h1>
          <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Our resource library is full of guides and tools to help answer your questions.
          </p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {tiles.map(({ title, route, icon: Icon }) => (
            <button
              key={title}
              onClick={() => router.push(route)}
              className="bg-white rounded-2xl shadow-lg p-12 min-h-[300px] flex flex-col items-center justify-center gap-6 hover:shadow-xl transition"
            >
              <Icon size={68} color="#b7a4f9" />
              <span className="text-2xl font-semibold text-[#555555] text-center">{title}</span>
            </button>
          ))}
        </section>
      </main>
    </div>
  );
}
