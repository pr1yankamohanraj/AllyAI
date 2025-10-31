'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import UserProfileHeader from '../components/UserProfileHeader';

export default function LegalRightsAndReportingPage() {
  const router = useRouter();
  const bgColor = '#ffffff';
  const pastelPurpleLight = '#c6b8ff';
  const headerBgColor = '#f9f7ff';

  const sections = [
    {
      title: 'Understanding Your Legal Rights',
      titleStyle: 'uppercase text-4xl font-extrabold tracking-wide',
      overview:
        'It is your right to seek justice, safety, and protection after experiencing sexual assault or harassment. Know what the law says about your rights and the resources available to you.',
      details: [
        'You have the right to report or not report; it is always your choice.',
        'You have the right to be treated with respect, dignity, and sensitivity by law enforcement and medical staff.',
        'You have the right to ask for an advocate during interviews or examinations.',
        'You are entitled to receive a copy of any statements you make to law enforcement.',
        'You may qualify for victim compensation to help cover medical costs, counseling, lost wages, or relocation.',
      ],
      moreDetailsLink: 'https://www.justice.gov/ovw',
      buttonLink: 'https://plea.org/victims/victims-of-sexual-assault/rights-of-sexual-assault-victims',
      buttonLabel: 'View DOJ Victims Rights',
    },
    {
      title: 'Options for Reporting Sexual Assault',
      titleStyle: 'italic text-5xl font-semibold',
      overview:
        'There are several ways you can report, depending on your needs and level of comfort. Reporting is your decision and you can stop or pause the process at any time.',
      details: [
        'Emergency 911: For immediate danger or injuries.',
        'Local law enforcement: File a police report in the jurisdiction where the assault occurred.',
        'Campus or school Title IX office: For incidents involving students or staff at educational institutions.',
        'Anonymous or third-party reports through some advocacy organizations or hotlines.',
        'Delayed reporting: You can report days, weeks, or even years later depending on your local statute of limitations.',
      ],
      moreDetailsLink: 'https://ffr.cnic.navy.mil/Family-Readiness/Fleet-And-Family-Support-Program/Sexual-Assault-Prevention-and-Response-SAPR/Reporting-Options/',
      buttonLink: 'https://ffr.cnic.navy.mil/Family-Readiness/Fleet-And-Family-Support-Program/Sexual-Assault-Prevention-and-Response-SAPR/Report-a-Sexual-Assault/',
      buttonLabel: 'See Reporting Options',
    },
    {
      title: 'Interacting with Law Enforcement',
      titleStyle: 'underline text-5xl font-bold',
      overview:
        'If you decide to report to the police, knowing what to expect can help you feel more prepared and in control of the process.',
      details: [
        'You can request a support person or advocate to be present during interviews.',
        'Law enforcement may ask for a detailed account of what happened. It is okay to pause, take breaks, or ask questions.',
        'You can request to speak with an officer of a specific gender if it helps you feel more comfortable.',
        'Police may collect physical evidence; you have the right to understand and consent to each step.',
        'You can request updates on the status of your case or investigation progress.',
      ],
      moreDetailsLink: 'https://www.sakitta.org/toolkit/docs/Engaging-with-Law-Enforcement-Guidance-for-Cold-Case-Sexual-Assault-Survivors.pdf',
      buttonLink: 'https://ovc.ojp.gov/sites/g/files/xyckuh226/files/media/document/Pocket%20Guide%20for%20Police%20Response%20to%20Sexual%20Assault.pdf',
      buttonLabel: 'Learn More About Police Process',
    },
    {
      title: 'Medical Forensic Exams and Evidence Collection',
      titleStyle: 'underline text-5xl font-bold',
      overview:
        'A Sexual Assault Forensic Exam (SAFE) can preserve important evidence, but you do not have to decide whether to report immediately in order to get an exam.',
      details: [
        'You can get an exam at many hospitals and sexual assault nurse examiner (SANE) programs.',
        'Exams are often free or covered by victim compensation programs.',
        'Evidence can be stored anonymously while you decide whether to report.',
        'You can decline any part of the exam at any time.',
        'Exams can provide important medical care including STI prevention, emergency contraception, and injury treatment.',
      ],
      moreDetailsLink: 'https://www.rainn.org/articles/rape-kit',
      buttonLink: 'https://www.safeta.org/',
      buttonLabel: 'How Exams Work',
    },
    {
      title: 'Rights at Work and School',
      titleStyle: 'text-5xl font-bold uppercase',
      overview:
        'If harassment or assault happened at your school or workplace, there are laws to protect you and processes you can follow.',
      details: [
        'Title IX requires schools to respond promptly to sexual violence, offer supportive measures, and conduct fair investigations.',
        'You can request accommodations like schedule changes, counseling, or academic support.',
        'Employers are required by law to prevent and address sexual harassment in the workplace.',
        'You may file complaints with the EEOC if your employer does not act.',
        'Retaliation by a school or employer for reporting is illegal.',
      ],
      moreDetailsLink: 'https://www.eeoc.gov/sexual-harassment#:~:text=It%20is%20unlawful%20to%20harass,harassment%20of%20a%20sexual%20nature.',
      buttonLink: 'https://www.ed.gov/laws-and-policy/civil-rights-laws/title-ix-and-sex-discrimination',
      buttonLabel: 'Learn About Title IX',
    },
  ];

  return (
    <div
      className="min-h-screen relative font-serif overflow-y-auto"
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

      <main className="flex flex-col items-center justify-center px-12 py-28 max-w-[1600px] mx-auto text-center space-y-16">
      <h1
        className="text-7xl font-bold leading-tight max-w-5xl mb-5" 
        style={{ color: '#8f81d6' }}
      >
        Legal Rights & Reporting
      </h1>

      <p className="text-3xl text-[#3a3a3a] max-w-4xl leading-relaxed mt-0">
        Learn your legal rights, options for reporting, and how to protect yourself after experiencing sexual assault or harassment.
      </p>

        <div className="w-full max-w-[1400px] flex flex-col gap-8">
          {sections.map(
            (
              { title, titleStyle, overview, details, moreDetailsLink, buttonLink, buttonLabel },
              i
            ) => (
              <section
                key={i}
                className="bg-white rounded-xl shadow-lg p-12 text-left space-y-6"
                style={{ color: '#3a3a3a' }}
              >
                <h2 className={`${titleStyle} text-[#3a3a3a]`}>{title}</h2>
                <p className="text-2xl text-[#3a3a3a]">{overview}</p>
                <ul className="list-disc list-inside text-xl text-[#3a3a3a] space-y-3">
                  {details.map((point, idx) => (
                    <li key={idx} className="text-[#3a3a3a]">{point}</li>
                  ))}
                </ul>
                <div className="flex items-center gap-6 pt-4">
                  <button
                    onClick={() => window.open(moreDetailsLink, '_blank')}
                    className="bg-[#8f81d6] hover:bg-[#6f61c0] text-white font-bold rounded-lg px-8 py-4 shadow-md text-xl transition"
                  >
                    More Details
                  </button>
                  <button
                    onClick={() => window.open(buttonLink, '_blank')}
                    className="bg-[#8f81d6] hover:bg-[#6f61c0] text-white font-bold rounded-lg px-8 py-4 shadow-md text-xl transition"
                  >
                    {buttonLabel}
                  </button>
                </div>
              </section>
            )
          )}
        </div>
      </main>
    </div>
  );
}
