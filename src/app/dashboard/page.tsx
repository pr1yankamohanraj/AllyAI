'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  FiMenu,
  FiX,
  FiHome,
  FiMessageCircle,
  FiShield,
  FiBookOpen,
  FiPhone,
  FiSettings,
  FiLogOut,
  FiAlertTriangle,
  FiHeart,
  FiFileText,
  FiUsers,
  FiCalendar,
  FiMapPin,
  FiClock,
  FiCheckCircle,
} from 'react-icons/fi';

export default function VictimDashboard() {
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const bgColor = '#f9f7ff';
  const primaryPurple = '#8f81d6';
  const secondaryPurple = '#a290ee';
  const buttonPurple = '#b7a4f9';
  const buttonHoverPurple = '#9b8ad8';
  const darkPurple = '#6f61c0';
  const lightPurple = '#e5e3f7';
  const deepPurple = '#5c4db0';
  const softPurple = '#d4c7f7';
  const pastelPurple = '#b7a4f9';

  const urgentActions = [
    {
      title: '24/7 Crisis Hotline',
      description: 'National Sexual Assault Hotline - 800-656-HOPE (4673)',
      icon: <FiPhone className="text-3xl" />,
      route: 'tel:800-656-4673',
      priority: 'critical',
      timeWindow: '24/7 Available',
      color: 'bg-gradient-to-r from-[#8f81d6] to-[#7a6edc]',
      textColor: 'text-white',
      isExternal: true
    },
    {
      title: 'Medical Care',
      description: 'Get immediate medical attention and evidence collection',
      icon: <FiHeart className="text-3xl" />,
      route: '/healing-tools',
      priority: 'critical',
      timeWindow: 'Within 72 hours',
      color: 'bg-gradient-to-r from-[#a290ee] to-[#8f81d6]',
      textColor: 'text-white'
    },
    {
      title: 'Crisis Chat',
      description: 'Confidential online support with AllyAI',
      icon: <FiMessageCircle className="text-3xl" />,
      route: '/ai-assistant',
      priority: 'critical',
      timeWindow: '24/7 Available',
      color: 'bg-gradient-to-r from-[#b7a4f9] to-[#a290ee]',
      textColor: 'text-white'
    }
  ];

  const navigationSteps = [
    {
      step: 1,
      title: 'Immediate Safety',
      description: 'Ensure your safety and get to a safe location',
      completed: false,
      route: '/safety-planning'
    },
    {
      step: 2,
      title: 'Medical Care',
      description: 'Seek medical attention and evidence collection',
      completed: false,
      route: '/healing-tools'
    },
    {
      step: 3,
      title: 'Legal Support',
      description: 'Understand your rights and legal options',
      completed: false,
      route: '/legal-rights'
    },
    {
      step: 4,
      title: 'Support Services',
      description: 'Connect with counseling and support groups',
      completed: false,
      route: '/support-services'
    }
  ];

  const sidebarItems = [
    { label: 'Home', icon: <FiHome />, onClick: () => router.push('/') },
    { label: 'Crisis Support', icon: <FiAlertTriangle />, onClick: () => router.push('/ai-assistant') },
    { label: 'Medical Care', icon: <FiHeart />, onClick: () => router.push('/healing-tools') },
    { label: 'Legal Rights', icon: <FiFileText />, onClick: () => router.push('/legal-rights') },
    { label: 'Safety Planning', icon: <FiShield />, onClick: () => router.push('/safety-planning') },
    { label: 'Support Services', icon: <FiUsers />, onClick: () => router.push('/support-services') },
    { label: 'Resources', icon: <FiBookOpen />, onClick: () => router.push('/resources') },
  ];

  const handleActionClick = (action: any) => {
    if (action.isExternal) {
      window.location.href = action.route;
    } else {
      router.push(action.route);
    }
  };

  return (
    <div
      className="min-h-screen relative font-serif flex flex-col"
      style={{ backgroundColor: bgColor }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background: `radial-gradient(circle at top left, #ffffff 15%, transparent 40%), radial-gradient(circle at bottom right, #c6b8ff 15%, transparent 40%)`,
          mixBlendMode: 'soft-light',
          opacity: 0.35,
        }}
      />

      <div className="w-full sticky top-0 z-50 backdrop-blur-md bg-[#ffffff]/90 shadow-sm">
        <nav className="w-full max-w-[1600px] mx-auto flex items-center justify-between px-24 py-6">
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
                  ? 'bg-[#b7a4f9] text-white hover:bg-[#f0ebff] px-6 py-3 rounded-md shadow-md'
                  : 'text-black hover:underline px-4 py-2'
              }`}
            >
              {label}
            </button>
          ))}
        </nav>
      </div>

      <div className="max-w-[1400px] mx-auto px-8 py-8 w-full flex flex-col space-y-8">
        {/* Welcome Section */}
        <section className="text-center max-w-4xl mx-auto">
          <h2 className="text-5xl font-extrabold" style={{ color: primaryPurple }}>
            You Are Not Alone
          </h2>
          <p className="mt-4 text-xl text-gray-700">
            We're here to help you navigate the medical and legal process after an assault. 
            Every step you take is a step toward healing and justice.
          </p>
        </section>

        <div className="bg-white rounded-xl shadow-lg flex flex-grow min-h-[700px] overflow-hidden">
          <aside
            className={`bg-white w-72 border-r border-gray-200 flex flex-col p-8 space-y-6
              ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
              md:translate-x-0 transition-transform duration-300 ease-in-out
            `}
          >
            <h3 className="text-xl font-bold text-[#6f61c0] mb-4">Quick Navigation</h3>
            {sidebarItems.map(({ label, icon, onClick }, idx) => (
              <button
                key={label + idx}
                onClick={onClick}
                className={`flex items-center gap-4 text-lg font-semibold transition px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b7a4f9] ${
                  label === 'Legal Rights' 
                    ? 'text-black hover:text-gray-700' 
                    : 'text-[#6f61c0] hover:text-[#8f81d6]'
                }`}
                style={{ color: label === 'Legal Rights' ? '#000000' : darkPurple }}
                onMouseEnter={e => {
                  if (label === 'Legal Rights') {
                    e.currentTarget.style.color = '#374151';
                  } else {
                    e.currentTarget.style.color = secondaryPurple;
                  }
                }}
                onMouseLeave={e => {
                  if (label === 'Legal Rights') {
                    e.currentTarget.style.color = '#000000';
                  } else {
                    e.currentTarget.style.color = darkPurple;
                  }
                }}
              >
                <span className="text-2xl">{icon}</span> {label}
              </button>
            ))}
          </aside>

          <main
            className="flex-1 p-10 overflow-auto"
            aria-label="Dashboard main content"
          >
            {/* Urgent Actions */}
            <section className="mb-12">
              <h3 className="text-3xl font-bold mb-6" style={{ color: primaryPurple }}>
                Immediate Support
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {urgentActions.map((action, index) => (
                  <button
                    key={index}
                    onClick={() => handleActionClick(action)}
                    className={`${action.color} ${action.textColor} rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 text-left`}
                  >
                    <div className="flex items-center gap-4 mb-4">
                      {action.icon}
                      <div>
                        <h4 className="text-xl font-bold">{action.title}</h4>
                        <p className="text-sm opacity-90">{action.timeWindow}</p>
                      </div>
                    </div>
                    <p className="text-lg opacity-90">{action.description}</p>
                  </button>
                ))}
              </div>
            </section>

            {/* Navigation Steps */}
            <section className="mb-12">
              <h3 className="text-3xl font-bold mb-6" style={{ color: primaryPurple }}>
                Your Navigation Journey
              </h3>
              <div className="space-y-4">
                {navigationSteps.map((step, index) => (
                  <button
                    key={index}
                    onClick={() => router.push(step.route)}
                    className="w-full bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-[#b7a4f9] hover:shadow-lg transition-all duration-300 text-left"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold ${
                        step.completed 
                          ? 'bg-green-500 text-white' 
                          : 'bg-[#b7a4f9] text-white'
                      }`}>
                        {step.completed ? <FiCheckCircle /> : step.step}
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xl font-bold text-[#6f61c0] mb-2">{step.title}</h4>
                        <p className="text-gray-600">{step.description}</p>
                      </div>
                      <FiClock className="text-gray-400" />
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* Critical Resources */}
            <section className="mb-12">
              <h3 className="text-3xl font-bold mb-6" style={{ color: primaryPurple }}>
                Critical Resources
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <button
                  onClick={() => router.push('/safety-planning')}
                  className="bg-gradient-to-r from-[#8f81d6] to-[#7a6edc] text-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  <FiShield className="text-3xl mb-4" />
                  <h4 className="text-xl font-bold mb-2">Safety Planning</h4>
                  <p className="opacity-90">Create a personalized safety plan for your situation</p>
                </button>

                <button
                  onClick={() => router.push('/healing-tools')}
                  className="bg-gradient-to-r from-[#a290ee] to-[#8f81d6] text-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  <FiHeart className="text-3xl mb-4" />
                  <h4 className="text-xl font-bold mb-2">Medical Care</h4>
                  <p className="opacity-90">Find healthcare providers and medical resources</p>
                </button>

                <button
                  onClick={() => router.push('/legal-rights')}
                  className="bg-gradient-to-r from-[#b7a4f9] to-[#a290ee] text-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  <FiFileText className="text-3xl mb-4" />
                  <h4 className="text-xl font-bold mb-2">Legal Support</h4>
                  <p className="opacity-90">Understand your rights and legal options</p>
                </button>

                <button
                  onClick={() => router.push('/support-services')}
                  className="bg-gradient-to-r from-[#6f61c0] to-[#5c4db0] text-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  <FiUsers className="text-3xl mb-4" />
                  <h4 className="text-xl font-bold mb-2">Support Services</h4>
                  <p className="opacity-90">Connect with counseling and support groups</p>
                </button>

                <button
                  onClick={() => router.push('/crisis-plan')}
                  className="bg-gradient-to-r from-[#7a6edc] to-[#6f61c0] text-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  <FiAlertTriangle className="text-3xl mb-4" />
                  <h4 className="text-xl font-bold mb-2">Crisis Plan</h4>
                  <p className="opacity-90">Emergency planning and crisis resources</p>
                </button>

                <button
                  onClick={() => router.push('/resources')}
                  className="bg-gradient-to-r from-[#9b8ad8] to-[#8f81d6] text-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  <FiBookOpen className="text-3xl mb-4" />
                  <h4 className="text-xl font-bold mb-2">All Resources</h4>
                  <p className="opacity-90">Complete resource library and guides</p>
                </button>
              </div>
            </section>

            {/* Important Information */}
            <section className="bg-gradient-to-r from-[#f0ebff] to-[#e5e3f7] rounded-xl p-8 border-2 border-[#d4c7f7]">
              <h3 className="text-2xl font-bold text-[#6f61c0] mb-4 text-center">
                Important Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-lg font-bold text-[#6f61c0] mb-2">Medical Evidence Collection</h4>
                  <ul className="text-gray-700 space-y-1">
                    <li>• Evidence can be collected up to 72 hours after assault</li>
                    <li>• You don't need to report to police to get medical care</li>
                    <li>• Medical care is confidential and free in most states</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-[#6f61c0] mb-2">Your Rights</h4>
                  <ul className="text-gray-700 space-y-1">
                    <li>• You have the right to medical care</li>
                    <li>• You have the right to legal representation</li>
                    <li>• You have the right to privacy and confidentiality</li>
                  </ul>
                </div>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
