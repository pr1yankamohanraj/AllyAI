'use client';

import React from 'react';
import { useRouter } from 'next/navigation';

export default function LearnAboutSexualAssault() {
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
                  : 'hover:underline px-4 py-2'
              }`}
            >
              {label}
            </button>
          ))}
        </nav>
      </div>
      <main className="px-6 py-20 max-w-screen-xl mx-auto space-y-16">
        <section className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-[#8f81d6] mb-6">
            Aid Provider Login
          </h1>
        </section>
        <section className="flex flex-col lg:flex-row justify-between gap-12">
          <div
            className="bg-white rounded-lg shadow-lg text-left text-[#3a3a3a]"
            style={{
              padding: '100px',
              flex: 1.5,
            }}
          >
            <form action="/submit-form" method="POST" className="space-y-10">
              <div>
                <label htmlFor="email" className="block text-xl font-semibold mb-2">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="w-full text-lg border border-gray-300 rounded-md px-4 py-3"
                />
              </div>
              <div>
                <label htmlFor="password" className="block text-xl font-semibold mb-2">Subject</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  className="w-full text-lg border border-gray-300 rounded-md px-4 py-3"
                />
              </div>
              <div className="text-center pt-2">
                <input
                  type="submit"
                  value="Login"
                  className="bg-[#b7a4f9] text-white hover:bg-[#f0ebff] px-120 py-3 translate-y-15 rounded-md shadow-md hover:underline transition cursor-pointer text-lg"
                />
              </div>
            </form>
            <p className="text-[#4a4a4a] -translate-y-20 translate-x-225"> Forgot Password? </p>
          </div>
        </section>
      </main>
    </div>
  );
}
