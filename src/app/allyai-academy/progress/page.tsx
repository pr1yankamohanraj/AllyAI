'use client';

import React from 'react';
import ProgressDashboard from '../components/ProgressDashboard';

export default function ProgressPage() {
  return (
    <div className="min-h-screen bg-[#f9f7ff] font-serif text-[#3a3a3a] px-4 py-12">
      <div className="max-w-[1400px] mx-auto">
        <h1 className="text-5xl font-bold text-[#8f81d6] mb-6 text-center">Your Progress & Achievements</h1>
        <p className="text-xl text-center mb-10">Track your learning journey, celebrate your achievements, and see how you're growing as an advocate and ally.</p>
        <ProgressDashboard />
      </div>
    </div>
  );
} 