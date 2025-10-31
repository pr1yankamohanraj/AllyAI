'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import UserProfileHeader from './components/UserProfileHeader';

const phrases = [
  'You Are Not Alone.',
  'We’re Here to Help.',
  'Your Voice Matters.',
  'Together We Heal.',
];

export default function LandingPage() {
  const router = useRouter();
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [faqOpenIndex, setFaqOpenIndex] = useState<number | null>(null);

  const bgColor = '#f9f7ff';
  const pastelPurple = '#b7a4f9';
  const pastelPurpleLight = '#c6b8ff';

  const faqItems = [
    {
      question: 'Is AllyAI free to use?',
      answer:
        'Yes, AllyAI is completely free for survivors and users seeking support. Our funding comes from partner organizations and grants.',
    },
    {
      question: 'How does AllyAI protect my privacy?',
      answer:
        'We never collect identifying information without your consent. All data is encrypted, and you control what is shared.',
    },
    {
      question: 'Can I share my story anonymously?',
      answer:
        'Absolutely. You can submit stories without attaching your name or personal details, giving you full control.',
    },
    {
      question: 'How quickly can I expect a response after sharing my story?',
      answer:
        'Our AI assistant provides instant support, and if you request human advocacy, we strive to respond within 24-48 hours.',
    },
    {
      question: 'Can I update or delete my story after submission?',
      answer:
        'Yes, you can log in to your account anytime to update or permanently delete your submitted story whenever you wish.',
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPhraseIndex((i) => (i + 1) % phrases.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="min-h-screen relative font-sans text-[#3a3a3a]"
      style={{ backgroundColor: bgColor }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background:
            `radial-gradient(circle at top left, ${pastelPurpleLight} 15%, transparent 40%), ` +
            `radial-gradient(circle at bottom right, ${pastelPurpleLight} 15%, transparent 40%)`,
          mixBlendMode: 'soft-light',
          opacity: 0.25,
        }}
      />

      <header className="w-full bg-white bg-opacity-80 backdrop-blur-sm shadow sticky top-0 z-50">
        <nav className="w-full max-w-full mx-auto flex items-center justify-between px-20 py-6">
          <h1
            onClick={() => router.push('/')}
            className="text-4xl font-extrabold tracking-tight cursor-pointer select-none"
            style={{ color: pastelPurple }}
          >
            AllyAI
          </h1>
          <div className="flex items-center space-x-12 text-xl">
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
                    ? 'bg-[#b7a4f9] hover:bg-[#a290f0] text-white px-8 py-4 rounded-md shadow-lg'
                    : 'text-[#555555] hover:text-[#b7a4f9]'
                }`}
              >
                {label}
              </button>
            ))}
            <UserProfileHeader />
          </div>
        </nav>
      </header>

      <motion.section
        key={currentPhraseIndex}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="min-h-screen flex flex-col items-center justify-center px-32 py-40 text-center max-w-full mx-auto"
      >
        <h1
          className="text-8xl font-extrabold mb-10 leading-tight max-w-[1300px]"
          style={{ color: pastelPurple }}
        >
          {phrases[currentPhraseIndex]}
        </h1>
        <p className="text-3xl text-[#666666] mb-20 max-w-[1000px] leading-relaxed">
          AllyAI is your guide through trauma recovery — blending human empathy and AI to support and protect you.
        </p>
        <div className="flex flex-row gap-12 justify-center w-full max-w-[900px]">
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 16px rgba(183,164,249,0.7)' }}
            className="bg-[#b7a4f9] text-white text-2xl px-20 py-6 rounded-xl shadow-xl flex-1"
            onClick={() => router.push('/privacy-policies')}
          >
            Share Your Story
          </motion.button>
          <Link href="/learn" passHref> 
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 16px rgba(198,184,255,0.7)' }}
            className="bg-white border border-[#b7a4f9] text-[#b7a4f9] text-2xl px-20 py-6 rounded-xl shadow flex-1"
          >
              Learn About Sexual Assault
          </motion.button>
          </Link>
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full px-32 py-24 border-t border-gray-300"
      >
        <h2
          className="text-6xl font-extrabold mb-8 text-center"
          style={{ color: pastelPurple }}
        >
          Our Mission
        </h2>
        <p className="text-center max-w-[1100px] mx-auto text-gray-700 text-2xl leading-relaxed">
          AllyAI is dedicated to empowering survivors of sexual assault through a compassionate, trauma-informed platform that combines advanced AI with human support to ensure every voice is heard, protected, and validated.
        </p>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full flex flex-col md:flex-row items-center gap-20 px-32 py-32 border-t border-gray-300"
      >
        <div className="md:flex-1 max-w-[700px]">
          <motion.h2
            className="text-7xl font-extrabold mb-10"
            style={{ color: pastelPurple }}
            initial={{ opacity: 0, x: -15 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            Who We Are
          </motion.h2>
          <motion.p
            className="text-gray-700 text-2xl leading-relaxed"
            initial={{ opacity: 0, x: -15 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
          >
            AllyAI is a trauma-informed platform centered on survivors. Our hybrid of AI and compassionate care empowers you with tools to navigate your story and access real help.
          </motion.p>
        </div>
        <motion.div
          className="md:flex-1"
          initial={{ opacity: 0, x: 15 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Image
            src="/who_we_are.png"
            alt="Who We Are"
            width={900}
            height={600}
            className="rounded-xl shadow-lg"
          />
        </motion.div>
      </motion.section>

      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="w-full px-32 py-24 border-t border-gray-300"
      >
        <h2
          className="text-5xl font-extrabold mb-16 text-center"
          style={{ color: pastelPurple }}
        >
          How It Works
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-24 max-w-[1300px] mx-auto text-left">
          {[
            {
              title: '1. Share Your Story',
              description:
                'Submit your story privately using voice or text — our AI assists by summarizing and organizing your experience while safeguarding your identity.',
            },
            {
              title: '2. Get Personalized Support',
              description:
                'Chat with AllyAI’s trauma-informed assistant or connect with human advocates who can help you find medical, legal, and emotional resources tailored to your needs.',
            },
            {
              title: '3. Access Community & Resources',
              description:
                'Find trusted hospitals, hotlines, counseling centers, and legal aid in your area. AllyAI supports you at every step of your healing journey.',
            },
          ].map(({ title, description }, i) => (
            <motion.div
              key={title}
              className="space-y-5"
              initial="hidden"
              whileInView="visible"
              variants={{
                hidden: { opacity: 0, y: 15 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
            >
              <h3 className="text-3xl font-semibold mb-3" style={{ color: pastelPurple }}>
                {title}
              </h3>
              <p className="text-gray-700 leading-relaxed text-xl">{description}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>
      <motion.section
        className="w-full px-32 py-24 border-t border-gray-300"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <h2
          className="text-5xl font-extrabold mb-16 text-center"
          style={{ color: pastelPurple }}
        >
          Frequently Asked Questions
        </h2>
        <div className="space-y-12 text-gray-700 text-xl max-w-[900px] mx-auto">
          {faqItems.map(({ question, answer }, idx) => {
            const isOpen = faqOpenIndex === idx;
            return (
              <div key={idx} className="border-b border-gray-300 pb-8">
                <button
                  onClick={() => setFaqOpenIndex(isOpen ? null : idx)}
                  className="w-full flex justify-between items-center text-left text-3xl font-semibold"
                  style={{ color: pastelPurple }}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${idx}`}
                >
                  {question}
                  <span
                    className={`transition-transform duration-300 ${
                      isOpen ? 'rotate-45' : 'rotate-0'
                    }`}
                    aria-hidden="true"
                    style={{ fontSize: '2rem' }}
                  >
                    +
                  </span>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${idx}`}
                      initial="collapsed"
                      animate="open"
                      exit="collapsed"
                      variants={{
                        open: { opacity: 1, height: 'auto' },
                        collapsed: { opacity: 0, height: 0 },
                      }}
                      transition={{ duration: 0.4, ease: 'easeInOut' }}
                      className="overflow-hidden text-gray-700 mt-6 text-lg"
                    >
                      <p>{answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full px-32 py-24 border-t border-gray-300 text-center"
      >
        <h2
          className="text-5xl font-extrabold mb-10"
          style={{ color: pastelPurple }}
        >
          Our Commitment to Privacy
        </h2>
        <p className="text-gray-700 max-w-[900px] mx-auto leading-relaxed text-xl">
          AllyAI uses encryption and trauma-informed design to keep you safe. You choose what to share — we’ll protect the rest. Your identity, your timeline, your voice.
        </p>
      </motion.section>

      <footer className="bg-[#a494f7] text-white py-16">
        <div className="max-w-[1100px] mx-auto px-12 grid grid-cols-1 sm:grid-cols-3 gap-12">
          <div>
            <h3 className="text-2xl font-bold mb-6">About AllyAI</h3>
            <p className="text-gray-200 leading-relaxed max-w-sm">
              AllyAI is a trauma-informed platform supporting survivors of sexual assault with AI and human compassion. We protect your privacy and empower your voice.
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-6">Resources</h3>
            <ul className="space-y-3">
              <li>
                <a href="/resources" className="hover:underline">
                  Resources Home
                </a>
              </li>
              <li>
                <a href="/learn" className="hover:underline">
                  Learn About Sexual Assault
                </a>
              </li>
              <li>
                <a href="/stories" className="hover:underline">
                  Survivor Stories
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-6">Connect</h3>
            <ul className="space-y-3">
              <li>
                <a href="/contact" className="hover:underline">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="/privacy-policies" className="hover:underline">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/provider-login" className="hover:underline">
                  Aid Provider Login
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 text-center text-gray-300 text-sm">
          © {new Date().getFullYear()} AllyAI. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
