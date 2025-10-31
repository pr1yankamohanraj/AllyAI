'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSignIn } from '@clerk/nextjs';

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const { signIn } = useSignIn();
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    setLoading(true);
    if (!signIn) {
      setMessage('Password reset not ready. Please try again in a moment.');
      setLoading(false);
      return;
    }
    try {
      await signIn.create({ strategy: 'reset_password_email_code', identifier: email });
      setMessage('A password reset link has been sent to your email.');
    } catch (err: any) {
      setMessage(err.errors?.[0]?.message || 'Failed to send reset link.');
    } finally {
      setLoading(false);
    }
  };

  const bgColor = '#ffffff';
  const pastelPurpleLight = '#c6b8ff';

  return (
    <div
      className="min-h-screen relative font-serif text-[#3a3a3a] bg-[#f9f7ff]"
      style={{ backgroundColor: '#f9f7ff' }}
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
        <div className="bg-white rounded-xl shadow-lg p-16 w-full max-w-[1200px] space-y-10">
          <h1 className="text-5xl font-bold text-[#8f81d6] text-center">Forgot Your Password?</h1>
          <p className="text-2xl text-gray-700 max-w-3xl mx-auto text-center">
            Enter your email address and we’ll send you a link to reset your password.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col items-center space-y-6 w-full max-w-2xl mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full p-6 border border-gray-300 rounded-lg text-2xl focus:outline-none focus:ring-4 focus:ring-[#c6b8ff] text-black"
              required
            />
            <button
              type="submit"
              className="bg-[#8f81d6] hover:bg-[#6f61c0] text-white font-bold text-3xl px-16 py-6 rounded-xl shadow-lg transition"
              disabled={loading}
            >
              {loading ? 'Sending...' : 'Send Reset Link'}
            </button>
            {message && <div className="text-xl text-center mt-4 text-[#8f81d6]">{message}</div>}
          </form>
        </div>
      </main>
    </div>
  );
}
