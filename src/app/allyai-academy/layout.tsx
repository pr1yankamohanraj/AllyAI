'use client';

import React from 'react';

export default function AcademyLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen font-serif">
      <header className="w-full sticky top-0 z-50 backdrop-blur-md bg-white shadow-sm" role="banner">
        <nav className="w-full max-w-[1800px] mx-auto flex items-center justify-between px-28 py-6">
          {[
            { label: 'Home', route: '/' },
            { label: 'Knowledge Hub', route: '/knowledge-hub' },
            { label: 'Support Hub', route: '/support-hub' },
            { label: 'Progress', route: '/allyai-academy/progress' },
            { label: 'Contact', route: '/contact' },
            { label: 'Aid Provider Login', route: '/provider-login', isButton: true },
          ].map(({ label, route, isButton }) => (
            <button
              key={label}
              onClick={() => window.location.href = route}
              className={`transition duration-300 font-semibold ${
                isButton
                  ? 'bg-[#b7a4f9] text-white hover:bg-[#f0ebff] px-6 py-3 rounded-md shadow-md'
                  : 'text-[#3a3a3a] hover:underline px-5 py-2'
              }`}
            >
              {label}
            </button>
          ))}
        </nav>
      </header>
      <main role="main" aria-label="AllyAI Academy main content">{children}</main>
    </div>
  );
} 