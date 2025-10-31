'use client';

import React, { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import UserProfileHeader from '../components/UserProfileHeader';

export default function LearnAboutSexualAssault() {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const bgColor = '#ffffff';
  const pastelPurpleLight = '#c6b8ff';
  const headerBgColor = '#f9f7ff';

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    const formData = new FormData(e.currentTarget);
    
    try {
      console.log('Submitting form to /api/submit-form...');
      const response = await fetch('/api/submit-form', {
        method: 'POST',
        body: formData,
      });

      console.log('Response status:', response.status);
      console.log('Response ok:', response.ok);

      const result = await response.json();
      console.log('Response result:', result);

      if (response.ok) {
        setSubmitStatus('success');
        // Reset the form safely using ref
        if (formRef.current) {
          formRef.current.reset();
        }
      } else {
        setSubmitStatus('error');
        setErrorMessage(result.error || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      console.error('Fetch error:', error);
      setSubmitStatus('error');
      setErrorMessage('Something went wrong. Please try again or contact us directly at officiallyallyai@gmail.com');
    } finally {
      setIsSubmitting(false);
    }
  };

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
      <main className="px-6 py-20 max-w-screen-xl mx-auto space-y-16">
        <section className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-[#8f81d6] mb-6">
            Contact Us
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Reach out with any questions or concerns you might have. We are here to support you.
          </p>
        </section>
        <section className="flex flex-col lg:flex-row justify-between gap-12">
          <div
            className="bg-white rounded-lg shadow-lg text-left text-[#3a3a3a]"
            style={{
              padding: '100px',
              flex: 1.5,
            }}
          >
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-10">
              <div>
                <label htmlFor="name" className="block text-xl font-semibold mb-2">Name <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full text-lg border border-gray-300 rounded-md px-4 py-3"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-xl font-semibold mb-2">Email <span className="text-red-500">*</span></label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full text-lg border border-gray-300 rounded-md px-4 py-3"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-xl font-semibold mb-2">Subject <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  className="w-full text-lg border border-gray-300 rounded-md px-4 py-3"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xl font-semibold mb-2">Message <span className="text-red-500">*</span></label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  className="w-full text-lg border border-gray-300 rounded-md px-4 py-3 resize-none"
                ></textarea>
              </div>

              {/* Status Messages */}
              {submitStatus === 'success' && (
                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
                  <div className="mb-4">
                    <p className="font-semibold">Thank you for your feedback! We'll review it soon.</p>
                    <p className="text-sm mt-1">Contact: officiallyallyai@gmail.com</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitStatus('idle');
                      if (formRef.current) {
                        formRef.current.reset();
                      }
                    }}
                    className="bg-[#b7a4f9] text-white hover:bg-[#f0ebff] px-4 py-2 rounded-md text-sm font-medium transition duration-300"
                  >
                    Submit Another Response
                  </button>
                </div>
              )}
              
              {submitStatus === 'error' && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                  {errorMessage}
                </div>
              )}

              <div className="text-center pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`px-8 py-3 rounded-md shadow-md transition text-lg ${
                    isSubmitting 
                      ? 'bg-gray-400 cursor-not-allowed' 
                      : 'bg-[#b7a4f9] text-white hover:bg-[#f0ebff] hover:underline cursor-pointer'
                  }`}
                >
                  {isSubmitting ? 'Sending...' : 'Submit Message'}
                </button>
              </div>
            </form>
          </div>
          <div className="bg-white rounded-lg shadow-md p-8 w-full max-w-sm text-[#3a3a3a] flex flex-col space-y-4">
            <h2 className="text-2xl font-bold text-[#8f81d6] mb-2">Contact Info</h2>
            <p className="text-lg">You can reach us at:</p>
            <p className="text-lg font-medium text-[#5c4db0] break-words">officiallyallyai@gmail.com</p>
            <hr className="my-4 border-[#ddd]" />
            <p className="text-base text-gray-600">
              Our support team typically responds within 24–48 hours.
              We’re here to listen, help, and guide you through anything you’re facing.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
