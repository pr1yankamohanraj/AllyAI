'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import PrivacyPolicyFull from './PrivacyPolicyFull';

export default function Privacy_Policies() {
  const router = useRouter();

  const bgColor = '#ffffff';
  const pastelPurpleLight = '#c6b8ff';
  const headerBgColor = '#f9f7ff';
  const accentPurple = '#b7a4f9';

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
      <main className="px-6 py-20 max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-xl p-12 border-2" style={{ borderColor: accentPurple }}>
          <PrivacyPolicyFull />
        </div>
        <div className="flex justify-center mt-12">
          <button
            onClick={() => router.push('/victim-intake-form')}
            className="bg-[#b7a4f9] hover:bg-[#a290ee] text-white text-2xl font-bold px-12 py-6 rounded-xl shadow-lg transition focus:outline-none focus:ring-4 focus:ring-[#b7a4f9]"
          >
            Continue
          </button>
        </div>
      </main>
    </div>
  );
}
