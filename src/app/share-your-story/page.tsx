'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FiMenu, FiX } from 'react-icons/fi';

export default function ThankYouForSharingPage() {
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const bgColor = '#f9f7ff';
  const pastelPurpleLight = '#c6b8ff';
  const primaryPurple = '#7a6edc';
  const buttonPurple = '#b7a4f9';
  const buttonHoverPurple = '#a290ee';

  return (
    <div
      className="min-h-screen relative font-serif flex flex-col"
      style={{ backgroundColor: bgColor }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background: `radial-gradient(circle at top left, #ffffff 15%, transparent 40%), radial-gradient(circle at bottom right, ${pastelPurpleLight} 15%, transparent 40%)`,
          mixBlendMode: 'soft-light',
          opacity: 0.35,
        }}
      />

      <header
        className="w-full sticky top-0 z-50 backdrop-blur-md shadow-sm flex items-center justify-between px-12 py-6 bg-white/90"
      >
        <button
          className="md:hidden text-3xl"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-label="Toggle Sidebar"
          style={{ color: primaryPurple }}
        >
          {sidebarOpen ? <FiX /> : <FiMenu />}
        </button>
        <h1 className="text-4xl font-bold" style={{ color: primaryPurple }}>
          AllyAI
        </h1>
        <div />
      </header>

      <main className="flex flex-col items-center justify-center max-w-[1000px] w-full mx-auto px-8 py-32 text-center space-y-12">
        <div>
          <h2 className="text-6xl font-extrabold mb-6" style={{ color: primaryPurple }}>
            Thank You for Sharing
          </h2>
          <p className="text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Your bravery brings hope to others. By sharing your experience, you help create a supportive and empowered community.
          </p>
        </div>

        <button
          onClick={() => router.push('/stories')}
          className="bg-[#8f81d6] hover:bg-[#6f61c0] text-white font-semibold rounded-lg px-16 py-6 shadow-md transition text-2xl"
        >
          Return to Stories
        </button>
      </main>
    </div>
  );
}
