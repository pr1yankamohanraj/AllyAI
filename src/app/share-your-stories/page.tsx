'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FiMenu, FiX } from 'react-icons/fi';

export default function ShareYourStoryInputPage() {
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [story, setStory] = useState('');
  const [hashtags, setHashtags] = useState('');
  const [pseudonym, setPseudonym] = useState('');
  const [title, setTitle] = useState('');

  const bgColor = '#f9f7ff';
  const pastelPurpleLight = '#c6b8ff';
  const primaryPurple = '#7a6edc';

  return (
    <div
      className="min-h-screen relative font-serif flex flex-col"
      style={{ backgroundColor: bgColor }}
    >
      {/* Consistent header/nav from stories page */}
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

      <main className="flex flex-col items-center justify-center max-w-[1000px] w-full mx-auto px-8 py-20 text-center space-y-12">
        <div>
          <h2 className="text-5xl font-extrabold mb-4" style={{ color: primaryPurple }}>
            Share Your Story
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-6">
            Use this space to share your experience. Your words have the power to inspire, heal, and remind others they are not alone.
          </p>
          
          <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-6 max-w-3xl mx-auto">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-blue-700">
                  <strong>Privacy Notice:</strong> By submitting your story, you acknowledge that you have read and agree to our{' '}
                  <button 
                    onClick={() => router.push('/privacy-policy')}
                    className="underline font-semibold hover:text-blue-900"
                  >
                    Privacy Policy
                  </button>
                  . Your story will be shared publicly on our platform to support and inspire others in the community.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full flex flex-col gap-4 items-start">
          <label className="text-lg font-semibold mb-1 text-black" htmlFor="title">
            Title <span className="text-red-500">*</span>
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Enter a title for your story"
            className="w-full p-3 border border-[#b7a4f9] rounded-xl text-lg shadow focus:outline-none focus:ring-4 focus:ring-[#b7a4f9] bg-white text-black"
          />

          <label className="text-lg font-semibold mb-1 mt-4 text-black" htmlFor="story">
            Your Story <span className="text-red-500">*</span>
          </label>
          <textarea
            id="story"
            value={story}
            onChange={e => setStory(e.target.value)}
            placeholder="Write your story here..."
            className="w-full h-80 p-6 border border-[#b7a4f9] rounded-xl text-lg shadow focus:outline-none focus:ring-4 focus:ring-[#b7a4f9] resize-none bg-white text-black"
          />

          <label className="text-lg font-semibold mb-1 mt-4 text-black" htmlFor="pseudonym">
            Pseudonym (optional)
          </label>
          <input
            id="pseudonym"
            type="text"
            value={pseudonym}
            onChange={e => setPseudonym(e.target.value)}
            placeholder="Enter a pseudonym (optional)"
            className="w-full p-3 border border-[#b7a4f9] rounded-xl text-lg shadow focus:outline-none focus:ring-4 focus:ring-[#b7a4f9] bg-white text-black"
          />

          <label className="text-lg font-semibold mb-1 mt-4 text-black" htmlFor="hashtags">
            Hashtags (optional)
          </label>
          <input
            id="hashtags"
            type="text"
            value={hashtags}
            onChange={e => setHashtags(e.target.value)}
            placeholder="Add hashtags, separated by commas (e.g. healing,support)"
            className="w-full p-3 border border-[#b7a4f9] rounded-xl text-lg shadow focus:outline-none focus:ring-4 focus:ring-[#b7a4f9] bg-white text-black"
          />
        </div>

        <button
          onClick={async () => {
            if (story.trim() && title.trim()) {
              // Post story to API
              const res = await fetch('/api/stories', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  title: title.trim(),
                  content: story,
                  hashtags: hashtags.split(',').map(h => h.trim()).filter(Boolean),
                  pseudonym: pseudonym.trim() || 'Anonymous',
                }),
              });
              if (res.ok) {
                router.push('/stories');
              } else {
                const data = await res.json();
                alert(data.error || 'Failed to submit story.');
              }
            } else {
              alert('Please enter your story and a title before continuing.');
            }
          }}
          className="bg-[#8f81d6] hover:bg-[#6f61c0] text-white font-bold rounded-lg px-16 py-6 shadow-md transition text-2xl"
        >
          Continue
        </button>
      </main>
    </div>
  );
}
