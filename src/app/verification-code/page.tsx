'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function VerificationCodePage() {
  const router = useRouter();
  const [code, setCode] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you’d verify the code with backend logic
    alert(`Verification code entered: ${code}`);
    // On success, you could navigate to the reset password page:
    // router.push('/reset-password');
  };

  const bgColor = '#ffffff';
  const pastelPurpleLight = '#c6b8ff';

  return (
    <div
      className="min-h-screen relative font-serif flex flex-col"
      style={{ backgroundColor: bgColor }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background: `radial-gradient(circle at top left, ${pastelPurpleLight} 15%, transparent 40%), radial-gradient(circle at bottom right, ${pastelPurpleLight} 15%, transparent 40%)`,
          mixBlendMode: 'soft-light',
          opacity: 0.35,
        }}
      />

      <header className="w-full sticky top-0 z-50 backdrop-blur-md bg-[#ffffff]/90 shadow-sm">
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
                  : 'text-black hover:text-[#7a6edc] hover:underline px-6 py-3 text-lg'
              }`}
            >
              {label}
            </button>
          ))}
        </nav>
      </header>

      <main className="flex flex-col items-center justify-center flex-grow w-full px-8 py-32">
        <div className="bg-white rounded-2xl shadow-xl w-full max-w-[1200px] p-24 text-center space-y-12">
          <h1 className="text-7xl font-bold text-[#8f81d6]">Enter Verification Code</h1>
          <p className="text-3xl text-gray-700 max-w-3xl mx-auto">
            Please enter the verification code sent to your email to proceed with resetting your password.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col items-center space-y-8 w-full max-w-xl mx-auto">
            <input
              type="text"
              placeholder="Enter verification code"
              value={code}
              onChange={e => setCode(e.target.value)}
              className="w-full p-6 border border-gray-300 rounded-lg text-2xl focus:outline-none focus:ring-4 focus:ring-[#c6b8ff] text-black text-center tracking-widest"
              maxLength={8}
              required
              autoFocus
            />
            <button
              type="submit"
              className="bg-[#8f81d6] hover:bg-[#6f61c0] text-white font-bold text-3xl px-16 py-6 rounded-xl shadow-lg transition"
            >
              Verify Code
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
