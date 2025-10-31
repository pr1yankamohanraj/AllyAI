'use client';

import React from 'react';
import UserProfileHeader from '../components/UserProfileHeader';

export default function HealingResourcesPage() {
  const bgColor = '#ffffff';
  const pastelPurpleLight = '#c6b8ff';
  const headerBgColor = '#f9f7ff';

  const resources = [
    {
      title: 'Trauma Counseling',
      description: 'Find professional counseling services specializing in trauma and recovery.',
      url: 'https://www.psychologytoday.com/us/therapists/trauma',
    },
    {
      title: 'Legal Support',
      description: 'Get help understanding your rights and legal options after trauma.',
      url: 'https://www.peaceoverviolence.org/legal-services',
    },
    {
      title: 'Crisis Hotlines',
      description: '24/7 crisis hotlines offering immediate confidential support.',
      url: 'https://rainn.org/about-national-sexual-assault-telephone-hotline',
    },
    {
      title: 'Medical Care',
      description: 'Locate healthcare providers offering trauma-informed care and exams.',
      url: 'https://centers.rainn.org/',
    },
    {
      title: 'Victim Compensation',
      description: 'Find state victim compensation programs for financial assistance and support.',
      url: 'https://nacvcb.org/state-information/',
    },
    {
      title: 'Community Groups',
      description: 'Connect with peer support groups for shared healing and resilience.',
      url: 'https://www.aftersilence.org/',
    },
    {
      title: 'Housing & Shelter',
      description: 'Find emergency and transitional housing support in your area.',
      url: 'https://safehousingpartnerships.org/',
    },
    {
      title: 'Mental Health Programs',
      description: 'Access ongoing mental health services and treatment programs.',
      url: 'https://www.nimh.nih.gov/health/find-help',
    },
    {
      title: 'Educational Workshops',
      description: 'Learn coping and empowerment skills through workshops and training.',
      url: 'https://www.ourresilience.org/programs-services/education-and-training/',
    },
  ];

  return (
    <div
      className="min-h-screen relative font-serif text-[#3a3a3a] overflow-y-auto bg-[#f9f7ff]"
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
        <nav className="w-full max-w-[1920px] mx-auto flex items-center justify-between px-32 py-8">
          <div className="flex items-center space-x-8">
            {[
              { label: 'Home', route: '/' },
              { label: 'Knowledge Hub', route: '/knowledge-hub' },
              { label: 'Support Hub', route: '/support-hub' },
              { label: 'Contact', route: '/contact' },
            ].map(({ label, route }) => (
              <button
                key={label}
                onClick={() => window.location.href = route}
                className="transition duration-300 font-semibold hover:underline px-6 py-3 text-lg text-black"
              >
                {label}
              </button>
            ))}
          </div>
          <div className="flex items-center space-x-4">
            <UserProfileHeader />
            <button
              onClick={() => window.location.href = '/provider-login'}
              className="bg-[#b7a4f9] text-white hover:bg-[#f0ebff] px-8 py-4 rounded-md shadow-md font-semibold transition"
            >
              Aid Provider Login
            </button>
          </div>
        </nav>
      </div>

      <main className="max-w-[1600px] mx-auto px-12 py-24">
        <section className="text-center mb-20">
          <h1 className="text-7xl font-bold text-[#8f81d6] mb-6">Healing Tools </h1>
          <p className="text-3xl text-gray-700 max-w-5xl mx-auto leading-relaxed">
            Explore trusted resources to support your healing and recovery journey.
          </p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
          {resources.map((resource, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-xl p-10 flex flex-col justify-between space-y-6 border border-gray-200 hover:scale-105 transition-transform duration-300"
            >
              <div>
                <h2 className="text-4xl font-bold text-[#7a6edc] mb-4">{resource.title}</h2>
                <p className="text-xl text-gray-700">{resource.description}</p>
              </div>
              <a
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#b7a4f9] hover:bg-[#a290ee] text-white text-2xl font-semibold rounded-xl px-10 py-5 shadow-md transition text-center block"
              >
                Learn More
              </a>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
