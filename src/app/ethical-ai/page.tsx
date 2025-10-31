'use client';

import React from 'react';
import Link from 'next/link';
import { FiShield, FiAlertTriangle, FiCheckCircle, FiUserCheck, FiBookOpen, FiMessageCircle, FiUsers } from 'react-icons/fi';
import { useRouter } from 'next/navigation';
import UserProfileHeader from '../components/UserProfileHeader';

const corePrinciples = [
  { icon: <FiShield className="text-3xl text-[#7a6edc] mb-2" />, title: 'Safety First', desc: 'All features are designed to protect your privacy, dignity, and well-being.' },
  { icon: <FiUserCheck className="text-3xl text-[#7a6edc] mb-2" />, title: 'Survivor-Centered', desc: 'You are always in control. No action is required unless you choose it.' },
  { icon: <FiCheckCircle className="text-3xl text-[#7a6edc] mb-2" />, title: 'Transparency', desc: 'We explain how the AI works and what it can/can’t do.' },
  { icon: <FiBookOpen className="text-3xl text-[#7a6edc] mb-2" />, title: 'Evidence-Based', desc: 'AI is trained on trauma-informed, expert-reviewed resources.' },
  { icon: <FiUsers className="text-3xl text-[#7a6edc] mb-2" />, title: 'Human Support', desc: 'AI is a tool, not a replacement for human care. Human help is always available.' },
];

export default function EthicalAIPage() {
  const router = useRouter();
  return (
    <div className="min-h-screen relative font-sans text-[#3a3a3a]" style={{ backgroundColor: '#f9f7ff' }}>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10" style={{ background: 'radial-gradient(circle at top left, #c6b8ff 15%, transparent 40%), radial-gradient(circle at bottom right, #c6b8ff 15%, transparent 40%)', mixBlendMode: 'soft-light', opacity: 0.25 }} />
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
      <main className="max-w-7xl w-full mx-auto py-16 px-4 flex flex-col items-center gap-0">
        <div className="w-full max-w-7xl text-center mb-12 animate-fade-in pt-8">
          <h1 className="text-5xl md:text-6xl font-bold text-[#8f81d6] text-center mb-8">Our Ethical Commitment</h1>
          <p className="text-xl text-center text-gray-700 mb-12 max-w-3xl mx-auto">
            AI that supports, never replaces, human care. Built for safety, transparency, and survivor empowerment.
          </p>
        </div>
        <section className="w-full max-w-7xl mb-16 bg-white/90 rounded-2xl shadow p-20 animate-fade-in">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-2 h-10 bg-[#b7a4f9] rounded-full" />
            <h3 className="text-2xl font-bold text-[#7a6edc]">Core Principles</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {corePrinciples.map((p) => (
              <div key={p.title} className="bg-[#f9f7ff] rounded-2xl shadow p-10 flex flex-col items-center text-center hover:shadow-lg transition animate-fade-in">
                <div className="bg-[#f0ebff] rounded-full p-4 mb-2">{p.icon}</div>
                <div className="font-bold text-lg mb-2 text-[#7a6edc]">{p.title}</div>
                <div className="text-gray-700">{p.desc}</div>
              </div>
            ))}
          </div>
        </section>
        <section className="w-full max-w-7xl mb-16 bg-[#fff6f6] rounded-2xl shadow p-20 animate-fade-in">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-2 h-10 bg-red-300 rounded-full" />
            <h3 className="text-2xl font-bold text-red-600 flex items-center gap-2"><FiAlertTriangle /> What AllyAI Will <span className="underline">Never</span> Do</h3>
          </div>
          <ul className="list-disc pl-8 text-lg text-red-700 font-semibold space-y-2">
            <li>Never share or sell your data</li>
            <li>Never make decisions for you</li>
            <li>Never replace human support</li>
            <li>Never pressure you to act</li>
            <li>Never use your story to train AI without consent</li>
          </ul>
        </section>
        <section className="w-full max-w-7xl mb-16 bg-white/90 rounded-2xl shadow p-20 animate-fade-in">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-2 h-10 bg-[#b7a4f9] rounded-full" />
            <h3 className="text-2xl font-bold text-[#7a6edc]">Built for Safety: How We Train the AI</h3>
          </div>
          <ul className="list-disc pl-8 text-lg text-gray-700 space-y-2">
            <li>Trained on trauma-informed, expert-reviewed resources</li>
            <li>Regularly audited for bias, safety, and accuracy</li>
            <li>Never trained on user stories without explicit permission</li>
            <li>Human experts review and update AI guidance</li>
          </ul>
        </section>
        <section className="w-full max-w-7xl mb-16 bg-white/90 rounded-2xl shadow p-20 animate-fade-in">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-2 h-10 bg-[#b7a4f9] rounded-full" />
            <h3 className="text-2xl font-bold text-[#7a6edc]">You’re Always in Control</h3>
          </div>
          <ul className="list-disc pl-8 text-lg text-gray-700 space-y-2">
            <li>Use AllyAI anonymously or with an account</li>
            <li>Opt out of data collection at any time</li>
            <li>Clear your chat and story history</li>
            <li>Choose when and how to connect with human support</li>
          </ul>
        </section>
        <section className="w-full max-w-7xl mb-16 bg-[#f0ebff] rounded-2xl shadow p-20 animate-fade-in">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-2 h-10 bg-[#b7a4f9] rounded-full" />
            <h3 className="text-2xl font-bold text-[#7a6edc] flex items-center gap-2"><FiMessageCircle /> Report an Issue / Feedback</h3>
          </div>
          <form className="bg-white/90 rounded-2xl shadow p-12 flex flex-col gap-4 max-w-4xl mx-auto">
            <textarea className="w-full border rounded p-4 text-lg" rows={4} placeholder="Share feedback, report a concern, or suggest an improvement..." />
            <input className="w-full border rounded p-3 text-lg" type="email" placeholder="Your email (optional)" />
            <button type="submit" className="bg-[#b7a4f9] text-white px-8 py-3 rounded font-bold text-lg shadow hover:bg-[#a290ee] transition">Submit</button>
          </form>
        </section>
        <section className="w-full max-w-7xl mb-16 bg-white/90 rounded-2xl shadow p-20 animate-fade-in">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-2 h-10 bg-[#b7a4f9] rounded-full" />
            <h3 className="text-2xl font-bold text-[#7a6edc] flex items-center gap-2"><FiBookOpen /> Ethical References</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
            <a href="https://www.rainn.org/about-rainn" className="bg-[#f0ebff] rounded-xl p-8 flex items-center gap-4 shadow hover:bg-[#e6d7fa] transition" target="_blank">
              <FiBookOpen className="text-2xl text-[#7a6edc]" /> RAINN: National Sexual Assault Hotline
            </a>
            <a href="https://www.apa.org/ethics/code" className="bg-[#f0ebff] rounded-xl p-8 flex items-center gap-4 shadow hover:bg-[#e6d7fa] transition" target="_blank">
              <FiBookOpen className="text-2xl text-[#7a6edc]" /> APA: Ethical Principles & Code of Conduct
            </a>
            <a href="https://www.justice.gov/ovw/sexual-assault" className="bg-[#f0ebff] rounded-xl p-8 flex items-center gap-4 shadow hover:bg-[#e6d7fa] transition" target="_blank">
              <FiBookOpen className="text-2xl text-[#7a6edc]" /> DOJ: Sexual Assault Resources
            </a>
            <a href="/privacy-policy" className="bg-[#f0ebff] rounded-xl p-8 flex items-center gap-4 shadow hover:bg-[#e6d7fa] transition">
              <FiBookOpen className="text-2xl text-[#7a6edc]" /> AllyAI Privacy & Data Protection
            </a>
          </div>
        </section>
        <section className="w-full max-w-7xl mb-8 bg-[#f9f7ff] rounded-2xl shadow p-20 animate-fade-in">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-2 h-10 bg-[#b7a4f9] rounded-full" />
            <h3 className="text-2xl font-bold text-[#7a6edc] flex items-center gap-2"><FiUsers /> Human Support Links</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
            <a href="/ai-assistant" className="bg-[#f0ebff] rounded-xl p-8 flex items-center gap-4 shadow hover:bg-[#e6d7fa] transition">
              <FiUsers className="text-2xl text-[#7a6edc]" /> AI Support Chatbot
            </a>
            <a href="/support-hub" className="bg-[#f0ebff] rounded-xl p-8 flex items-center gap-4 shadow hover:bg-[#e6d7fa] transition">
              <FiUsers className="text-2xl text-[#7a6edc]" /> Support Hub
            </a>
            <a href="https://www.nsvrc.org/get-help" className="bg-[#f0ebff] rounded-xl p-8 flex items-center gap-4 shadow hover:bg-[#e6d7fa] transition" target="_blank">
              <FiUsers className="text-2xl text-[#7a6edc]" /> NSVRC Get Help
            </a>
            <a href="/resources" className="bg-[#f0ebff] rounded-xl p-8 flex items-center gap-4 shadow hover:bg-[#e6d7fa] transition">
              <FiUsers className="text-2xl text-[#7a6edc]" /> Resource Directory
            </a>
          </div>
        </section>
      </main>
    </div>
  );
} 