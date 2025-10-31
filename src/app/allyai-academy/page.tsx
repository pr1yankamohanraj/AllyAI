'use client';

import React from 'react';
import Link from 'next/link';

const tracks = [
  {
    title: 'Trauma-Aware Communication',
    description: 'Learn to speak and respond in ways that avoid harm, promote safety, and support survivors.',
    route: '/allyai-academy/trauma-communication',
  },
  {
    title: 'Medical & Legal Navigation 101',
    description: 'Break down intimidating legal and medical systems into understandable, step-by-step knowledge.',
    route: '/allyai-academy/medical-legal-navigation',
  },
  {
    title: 'Digital Safety for Sexual Assault Survivors',
    description: 'Protect your privacy, autonomy, and mental health online—especially as a survivor. Learn about tech-facilitated abuse, harassment, and digital consent.',
    route: '/allyai-academy/digital-safety',
  },
  {
    title: 'Peer Support & Active Listening Bootcamp',
    description: 'Learn how to really listen, validate, and support someone in crisis.',
    route: '/allyai-academy/peer-support',
  },
  {
    title: 'Ethical AI for Survivor Support',
    description: 'Build trauma-informed, survivor-centered tools that respect privacy, autonomy, and healing.',
    route: '/allyai-academy/ethical-ai',
  },
];

export default function AllyAIAcademy() {
  return (
    <div className="min-h-screen bg-[#f9f7ff] font-serif text-[#3a3a3a] px-8 py-12">
      <div className="max-w-[1600px] mx-auto">
        <h1 className="text-5xl font-bold text-[#8f81d6] mb-6 text-center">AllyAI Academy</h1>
        <p className="text-xl text-center mb-10">Interactive Empowerment Hub: Grow as an advocate, ally, or ethical technologist through immersive, trauma-informed learning.</p>
        <div className="flex justify-center mb-8">
          <Link
            href="/allyai-academy/progress"
            className="bg-[#b7a4f9] text-white px-6 py-3 rounded-md shadow-md hover:bg-[#f0ebff] hover:text-[#5c4db0] transition font-semibold"
            aria-label="View your progress and badges"
          >
            View Progress & Achievements
          </Link>
        </div>
        <div className="grid gap-8 grid-cols-1 md:grid-cols-2">
          {tracks.map((track) => (
            <Link key={track.title} href={track.route} className="block bg-white rounded-lg shadow-md p-8 hover:shadow-xl transition border border-[#e5e3f7] min-h-[250px]">
              <h2 className="text-2xl font-bold text-[#5c4db0] mb-2">{track.title}</h2>
              <p className="text-base text-gray-700">{track.description}</p>
            </Link>
          ))}
        </div>

      </div>
    </div>
  );
} 