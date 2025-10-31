'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import UserProfileHeader from '../components/UserProfileHeader';

export default function DisclosureGuidesPage() {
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
      <main className="py-20 px-4 max-w-screen-2xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold text-[#8f81d6] text-center mb-8">How to Respond to a Disclosure</h1>
        <p className="text-xl text-center text-gray-700 mb-12 max-w-3xl mx-auto">
          If someone trusts you enough to disclose an experience of sexual assault or harassment, your response can make a profound difference. This guide will help you respond with empathy, safety, and practical support.
        </p>

        {/* Before a Disclosure Section */}
        <section className="mb-16">
          <div className="bg-white rounded-2xl shadow-lg p-10 mb-8">
            <h2 className="text-3xl font-bold text-[#8f81d6] mb-4">Before a Disclosure: Preparation & Mindset</h2>
            <ul className="list-disc pl-8 text-lg space-y-3">
              <li>Understand that disclosures can happen unexpectedly. Be open, nonjudgmental, and ready to listen.</li>
              <li>Know your own limits and biases. If you feel unprepared, have resources ready to share.</li>
              <li>Familiarize yourself with local resources, hotlines, and reporting options.</li>
              <li>Remember: Your role is to support, not to investigate or judge.</li>
            </ul>
          </div>
        </section>

        {/* Immediate Response Section */}
        <section className="mb-16">
          <div className="bg-white rounded-2xl shadow-lg p-10 mb-8">
            <h2 className="text-3xl font-bold text-[#8f81d6] mb-4">Step-by-Step: Immediate Response</h2>
            <ol className="list-decimal pl-8 text-lg space-y-3">
              <li><span className="font-semibold">Pause and give your full attention.</span> Put away distractions and focus on the person.</li>
              <li><span className="font-semibold">Listen without judgment.</span> Let them share as much or as little as they want. Avoid interrupting or pressing for details.</li>
              <li><span className="font-semibold">Believe them.</span> Disclosures are rarely false. Your belief is powerful and healing.</li>
              <li><span className="font-semibold">Thank them for trusting you.</span> Acknowledge their courage in sharing.</li>
              <li><span className="font-semibold">Prioritize safety.</span> If they are in immediate danger, help them get to a safe place or call emergency services (911).</li>
              <li><span className="font-semibold">Respect their choices.</span> Let them decide what to do next. Offer options, not pressure.</li>
              <li><span className="font-semibold">Ask how you can help.</span> "Is there anything you need right now?"</li>
              <li><span className="font-semibold">Offer resources.</span> "Would you like help finding support or information?"</li>
              <li><span className="font-semibold">Avoid making promises you can’t keep.</span> (e.g., confidentiality if you are a mandatory reporter.)</li>
            </ol>
          </div>
        </section>

        {/* What to Say Section */}
        <section className="mb-16">
          <div className="bg-white rounded-2xl shadow-lg p-10 mb-8">
            <h2 className="text-3xl font-bold text-[#8f81d6] mb-4">What to Say: Supportive Phrases</h2>
            <ul className="list-disc pl-8 text-lg space-y-3">
              <li>"Thank you for telling me. I’m so sorry this happened to you."</li>
              <li>"I believe you."</li>
              <li>"You are not alone. I’m here for you."</li>
              <li>"It’s not your fault."</li>
              <li>"You get to decide what happens next."</li>
              <li>"Is there anything you need right now?"</li>
              <li>"Would you like help finding support or resources?"</li>
              <li>"I’m here to listen whenever you’re ready."</li>
              <li>"Your feelings are valid."</li>
              <li>"You did nothing to deserve this."</li>
            </ul>
          </div>
        </section>

        {/* What NOT to Say Section */}
        <section className="mb-16">
          <div className="bg-white rounded-2xl shadow-lg p-10 mb-8">
            <h2 className="text-3xl font-bold text-[#8f81d6] mb-4">What <span className="text-red-500">NOT</span> to Say or Do</h2>
            <ul className="list-disc pl-8 text-lg space-y-3">
              <li>"Are you sure that’s what happened?"</li>
              <li>"Why didn’t you fight back or leave?"</li>
              <li>"What were you wearing?"</li>
              <li>"Did you say no clearly enough?"</li>
              <li>"You should go to the police right now." (Offer options, not pressure.)</li>
              <li>"I know how you feel." (Instead, focus on listening.)</li>
              <li>"Try to forget about it."</li>
              <li>Don’t ask for explicit details or question their memory.</li>
              <li>Don’t blame, judge, or minimize their experience.</li>
              <li>Don’t share their story without permission.</li>
            </ul>
          </div>
        </section>

        {/* After the Disclosure Section */}
        <section className="mb-16">
          <div className="bg-white rounded-2xl shadow-lg p-10 mb-8">
            <h2 className="text-3xl font-bold text-[#8f81d6] mb-4">After the Disclosure: Ongoing Support</h2>
            <ul className="list-disc pl-8 text-lg space-y-3">
              <li>Check in with the survivor in the days and weeks after the disclosure.</li>
              <li>Respect their privacy and choices about what to do next.</li>
              <li>Offer to help with practical needs (transportation, appointments, meals, etc.).</li>
              <li>Encourage them to seek professional support if they want it.</li>
              <li>Be patient—healing is not linear and may take time.</li>
              <li>Document the disclosure (if you are a professional or required to do so) in a factual, nonjudgmental way.</li>
              <li>Remind them of available resources and that you are there for them.</li>
            </ul>
          </div>
        </section>

        {/* Legal, Medical, and Reporting Options Section */}
        <section className="mb-16">
          <div className="bg-white rounded-2xl shadow-lg p-10 mb-8">
            <h2 className="text-3xl font-bold text-[#8f81d6] mb-4">Legal, Medical, and Reporting Options</h2>
            <ul className="list-disc pl-8 text-lg space-y-3">
              <li>Explain the difference between criminal and civil reporting, and that reporting is always the survivor’s choice (except for mandatory reporters).</li>
              <li>Let them know about <a href="/legal-glossary" className="underline text-[#7a6edc]">legal terms</a> and <a href="/support-hub" className="underline text-[#7a6edc]">support tools</a>.</li>
              <li>Share info about <a href="https://centers.rainn.org/" target="_blank" rel="noopener noreferrer" className="underline text-[#7a6edc]">local rape crisis centers</a> and <a href="https://www.rainn.org/articles/rape-kit" target="_blank" rel="noopener noreferrer" className="underline text-[#7a6edc]">forensic exams</a>.</li>
              <li>Let them know they can bring a support person or advocate to appointments and interviews.</li>
              <li>Explain that evidence can be collected even if they are unsure about reporting.</li>
              <li>Provide links to <a href="https://www.rainn.org/articles/rape-kit" target="_blank" rel="noopener noreferrer" className="underline text-[#7a6edc]">rape kit info</a> and <a href="https://www.womenslaw.org/" target="_blank" rel="noopener noreferrer" className="underline text-[#7a6edc]">legal help</a>.</li>
              <li>Remind them that they can change their mind about reporting at any time.</li>
              <li>For campus cases, share info about <a href="https://www.knowyourix.org/" target="_blank" rel="noopener noreferrer" className="underline text-[#7a6edc]">Title IX rights</a>.</li>
              <li>For workplace cases, share info about <a href="https://www.eeoc.gov/sexual-harassment" target="_blank" rel="noopener noreferrer" className="underline text-[#7a6edc]">EEOC sexual harassment</a>.</li>
            </ul>
            <div className="flex flex-wrap gap-6 mt-8">
              <a href="/legal-glossary" className="bg-[#f0ebff] text-[#7a6edc] px-8 py-4 rounded-xl font-semibold shadow hover:bg-[#e3d7fa] transition">Legal Terms Glossary</a>
              <a href="/support-hub" className="bg-[#f0ebff] text-[#7a6edc] px-8 py-4 rounded-xl font-semibold shadow hover:bg-[#e3d7fa] transition">Support Hub</a>
              <a href="https://www.rainn.org/articles/rape-kit" target="_blank" rel="noopener noreferrer" className="bg-[#f0ebff] text-[#7a6edc] px-8 py-4 rounded-xl font-semibold shadow hover:bg-[#e3d7fa] transition">Rape Kit Info</a>
              <a href="https://www.knowyourix.org/" target="_blank" rel="noopener noreferrer" className="bg-[#f0ebff] text-[#7a6edc] px-8 py-4 rounded-xl font-semibold shadow hover:bg-[#e3d7fa] transition">Know Your IX</a>
              <a href="https://www.eeoc.gov/sexual-harassment" target="_blank" rel="noopener noreferrer" className="bg-[#f0ebff] text-[#7a6edc] px-8 py-4 rounded-xl font-semibold shadow hover:bg-[#e3d7fa] transition">EEOC: Sexual Harassment</a>
              <a href="https://www.womenslaw.org/" target="_blank" rel="noopener noreferrer" className="bg-[#f0ebff] text-[#7a6edc] px-8 py-4 rounded-xl font-semibold shadow hover:bg-[#e3d7fa] transition">WomensLaw.org</a>
            </div>
          </div>
        </section>

        {/* Special Situations Section */}
        <section className="mb-16">
          <div className="bg-white rounded-2xl shadow-lg p-10 mb-8">
            <h2 className="text-2xl font-bold text-[#8f81d6] mb-4">Special Situations</h2>
            <ul className="list-disc pl-8 text-lg space-y-3">
              <li><span className="font-semibold">If the survivor is a minor:</span> You may be a mandatory reporter. Be honest about your obligations and support the child or teen with extra care.</li>
              <li><span className="font-semibold">If the disclosure happens at work:</span> Know your company’s reporting policies and offer to help the survivor connect with HR or an advocate.</li>
              <li><span className="font-semibold">If the disclosure happens on campus:</span> Share information about Title IX, campus resources, and the right to an advocate.</li>
              <li><span className="font-semibold">If the survivor is in crisis:</span> Encourage them to reach out to a crisis hotline or emergency services. Stay with them if possible.</li>
            </ul>
          </div>
        </section>

        {/* Downloadable Guides Section */}
        <section className="mb-16">
          <div className="bg-white rounded-2xl shadow-lg p-10 mb-8 text-center">
            <h2 className="text-2xl font-bold text-[#8f81d6] mb-4">Downloadable Guides</h2>
            <div className="flex flex-col md:flex-row justify-center items-center gap-8">
              <a href="https://www.rainn.org/sites/default/files/rape-kit-faqs.pdf" target="_blank" rel="noopener noreferrer" className="bg-[#b7a4f9] text-white px-10 py-6 rounded-xl font-bold text-xl shadow hover:bg-[#a290ee] transition inline-block">RAINN: Rape Kit FAQs (PDF)</a>
              <a href="https://www.nsvrc.org/sites/default/files/2019-03/Public-Disclosure-Guide.pdf" target="_blank" rel="noopener noreferrer" className="bg-[#b7a4f9] text-white px-10 py-6 rounded-xl font-bold text-xl shadow hover:bg-[#a290ee] transition inline-block">NSVRC: Public Disclosure Guide (PDF)</a>
            </div>
          </div>
        </section>

        {/* Action Buttons Section */}
        {/* Removed all buttons from this section as requested */}

        {/* More Resources Section */}
        <section className="mb-16">
          <div className="bg-white rounded-2xl shadow-lg p-10 mb-8">
            <h2 className="text-2xl font-bold text-[#8f81d6] mb-4">More Resources</h2>
            <ul className="list-disc pl-8 text-lg space-y-3">
              <li><a href="https://www.rainn.org/" target="_blank" rel="noopener noreferrer" className="underline text-[#7a6edc]">RAINN (Rape, Abuse & Incest National Network)</a></li>
              <li><a href="https://www.nsvrc.org/" target="_blank" rel="noopener noreferrer" className="underline text-[#7a6edc]">NSVRC (National Sexual Violence Resource Center)</a></li>
              <li><a href="https://www.safehorizon.org/" target="_blank" rel="noopener noreferrer" className="underline text-[#7a6edc]">Safe Horizon</a></li>
              <li><a href="https://www.womenslaw.org/" target="_blank" rel="noopener noreferrer" className="underline text-[#7a6edc]">WomensLaw.org</a></li>
              <li><a href="https://www.justice.gov/ovw/local-resources" target="_blank" rel="noopener noreferrer" className="underline text-[#7a6edc]">OVW Local Resources</a></li>
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
} 