'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import TERMS from './terms';

export default function TermsOfUsePage() {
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
      <main className="py-20 px-4 max-w-screen-2xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold text-[#8f81d6] text-center mb-6">Terms of Use</h1>
        <p className="text-xl text-center text-gray-700 mb-12 max-w-2xl mx-auto">
          Please read these Terms of Use carefully before using AllyAI. Your use of this site means you agree to these terms.
        </p>
        <div className="bg-white/90 rounded-2xl shadow p-12 max-w-6xl mx-auto mb-20">
          {TERMS.map((section, i) => (
            <section key={i} className="mb-10">
              <h2 className="text-2xl font-bold text-[#7a6edc] mb-3">{section.title}</h2>
              <p className="text-lg text-gray-700 leading-relaxed">{section.content}</p>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
} 