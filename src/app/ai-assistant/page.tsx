'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { FaBrain } from 'react-icons/fa';
import UserProfileHeader from '../components/UserProfileHeader';

function useTypewriter(text: string, active: boolean) {
  const [displayed, setDisplayed] = useState('');
  useEffect(() => {
    if (!active) return setDisplayed(text);
    setDisplayed('');
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed((prev) => text.slice(0, i + 1));
      i++;
      if (i >= text.length) clearInterval(interval);
    }, 18);
    return () => clearInterval(interval);
  }, [text, active]);
  return displayed;
}

export default function AIAssistantScreen() {
  const router = useRouter();
  const [messages, setMessages] = useState([
    { sender: 'ai', text: 'Hi there. How can I support you right now?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [pendingAI, setPendingAI] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { sender: 'user', text: input.trim() };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);
    setPendingAI('');

    try {
      const res = await fetch('/api/ai-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input.trim() }),
      });
      if (!res.ok) {
        throw new Error('Failed to get AI response');
      }
      const data = await res.json();
      setPendingAI(data.reply || 'Sorry, I could not process your request.');
    } catch (err) {
      setPendingAI('Sorry, there was a problem connecting to the AI. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // When pendingAI is set, animate it and then add to messages
  const typewriterText = useTypewriter(pendingAI, !!pendingAI);
  useEffect(() => {
    if (pendingAI && typewriterText === pendingAI) {
      setMessages((prev) => [...prev, { sender: 'ai', text: pendingAI }]);
      setPendingAI('');
    }
    // eslint-disable-next-line
  }, [typewriterText, pendingAI]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, pendingAI, typewriterText]);

  return (
    <div className="min-h-screen font-serif text-[#3a3a3a] bg-[#f9f7ff] flex flex-col">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background: `radial-gradient(circle at top left, #ffffff 15%, transparent 40%), radial-gradient(circle at bottom right, #c6bff 15%, transparent 40%)`,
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

      <main className="flex-grow w-full max-w-8xl mx-auto px-12 py-16 flex flex-col">
        <h1 className="text-6xl font-bold text-center text-[#8f81d6] mb-4">AI Assistant</h1>
        <p className="text-center text-lg max-w-3xl mx-auto mb-10 text-gray-700">
          Ask questions or get guidance about support options and next steps. Our AI is here to help.
        </p>

        <div
          className="flex flex-col gap-5 bg-white rounded-xl shadow-xl p-12 overflow-y-auto flex-grow max-h-[80vh] border border-gray-300"
          style={{ minHeight: '600px', maxWidth: '100%' }}
        >
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`whitespace-pre-wrap px-8 py-6 rounded-lg max-w-4xl ${
                msg.sender === 'ai'
                  ? 'bg-[#f4f0ff] text-left text-[#4a3d8f] self-start'
                  : 'bg-[#ded8fb] text-right text-[#2e2e2e] self-end'
              }`}
            >
              {msg.text}
            </div>
          ))}
          {/* Typing indicator and typewriter effect for AI */}
          {loading && (
            <div className="flex items-center gap-3 px-8 py-6 rounded-lg bg-[#f4f0ff] text-[#4a3d8f] max-w-4xl self-start animate-pulse">
              <span className="text-lg font-semibold">AllyAI is typing...</span>
              <FaBrain className="text-2xl text-[#8f81d6]" />
            </div>
          )}
          {pendingAI && (
            <div className="whitespace-pre-wrap px-8 py-6 rounded-lg max-w-4xl bg-[#f4f0ff] text-left text-[#4a3d8f] self-start">
              {typewriterText}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="mt-6 flex items-center gap-5"
          >
            <input
              type="text"
              placeholder="Type your question..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 border border-gray-400 px-8 py-6 rounded-2xl text-xl w-full"
              style={{ minHeight: '56px' }}
              disabled={loading}
            />
            <button
              type="submit"
              className="bg-[#b7a4f9] text-white hover:bg-[#a290ee] px-12 py-6 rounded-2xl text-xl font-semibold shadow-md"
              disabled={loading}
            >
              {loading ? 'Sending...' : 'Send'}
            </button>
          </form>

          <div className="mt-8 text-center">
            <button
              onClick={() => router.push('/thank-you')}
              className="bg-[#8f81d6] hover:bg-[#6f61c0] px-16 py-4 rounded-xl text-white text-2xl font-bold shadow-lg transition"
            >
              Continue
            </button>
          </div>

          <div ref={chatEndRef} />
        </div>
      </main>
    </div>
  );
}
