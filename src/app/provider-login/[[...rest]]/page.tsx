'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { SignIn } from '@clerk/nextjs';

export default function Login() {
  const router = useRouter();

  const bgColor = '#ffffff';
  const pastelPurpleLight = '#c6b8ff';
  const headerBgColor = '#f9f7ff';

  return (
    <div
      className="min-h-screen relative font-serif text-[#3a3a3a] bg-[#f9f7ff]"
      style={{ backgroundColor: headerBgColor }}
    >

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background:
            'radial-gradient(circle at top left, #ffffff 15%, transparent 40%), radial-gradient(circle at bottom right, #c6b8ff 15%, transparent 40%)',
          mixBlendMode: 'soft-light',
          opacity: 0.35,
        }}
      />

      <div className="w-full sticky top-0 z-50 backdrop-blur-md bg-[#ffffff]/90 shadow-sm">
        <nav className="w-full max-w-[1800px] mx-auto flex items-center justify-between px-28 py-6">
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
                  ? 'bg-[#b7a4f9] text-white hover:bg-[#f0ebff] px-6 py-3 rounded-md shadow-md'
                  : 'text-black hover:underline px-5 py-2'
              }`}
            >
              {label}
            </button>
          ))}
        </nav>
      </div>

      <main className="flex justify-center px-6 py-20">
        <div className="bg-white rounded-xl shadow-lg p-16 w-full max-w-[1200px]">
          <div className="flex justify-center">
            <SignIn 
              appearance={{
                elements: {
                  rootBox: "mx-auto",
                  card: "shadow-none",
                  headerTitle: "text-5xl font-bold text-[#8f81d6] text-center",
                  headerSubtitle: "text-center text-gray-600",
                  formButtonPrimary: "bg-[#b7a4f9] text-white rounded-md px-8 py-4 font-semibold text-lg shadow-md hover:bg-[#f0ebff] hover:text-[#8f81d6] transition",
                  formFieldInput: "w-full border border-gray-300 rounded-md px-6 py-5 text-lg focus:outline-none focus:ring-2 focus:ring-[#b7a4f9]",
                  formFieldLabel: "block mb-3 font-semibold text-gray-700 text-lg",
                  dividerLine: "bg-gray-300",
                  dividerText: "text-gray-500 font-semibold",
                  socialButtonsBlockButton: "flex items-center justify-center gap-4 border border-gray-300 rounded-md px-14 py-5 text-lg hover:bg-gray-50 transition",
                  footerActionLink: "text-[#8f81d6] underline hover:text-[#b7a4f9] transition text-lg",
                  formFieldAction: "text-[#8f81d6] underline hover:text-[#b7a4f9] transition text-lg"
                }
              }}
              redirectUrl="/dashboard"
            />
          </div>
        </div>
      </main>
    </div>
  );
} 