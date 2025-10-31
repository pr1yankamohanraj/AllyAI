'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import UserProfileHeader from '../components/UserProfileHeader';

export default function LearnAboutSexualAssault() {
  const router = useRouter();

  // External URLs for articles
  const articles = [
    {
      title: 'Understanding Sexual Assault',
      description:
        'Learn the definitions, forms, and societal context of sexual assault, and how communities can work toward prevention.',
      url: 'https://www.rainn.org/articles/sexual-assault',
      photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    },
    {
      title: 'What is Consent?',
      description:
        'Understand the importance of freely-given, informed, and ongoing consent. Learn how communication, respect, and boundaries form its foundation.',
      url: 'https://www.rainn.org/articles/what-is-consent',
      photo: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    },
    {
      title: 'After Sexual Assault',
      description:
        'Discover the steps survivors can take after an assault, including seeking medical attention, support resources, and emotional care.',
      url: 'https://www.rainn.org/articles/after-sexual-assault',
      photo: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    },
    {
      title: 'Your Rights and Legal Options',
      description:
        'Know your rights and how to seek legal help after facing an assault.',
      url: 'https://svsh.berkeley.edu/your-rights-survivor-sexual-assault',
      photo: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    },
    {
      title: 'Healing and Recovery',
      description:
        'Explore emotional support and recovery pathways.',
      url: 'https://rainn.org/recovering-sexual-violence',
      photo: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    },
  ];

  const hotlineNumber = '800-656-4673';

  const sidebarResources = [
    {
      name: 'RAINN (Rape, Abuse & Incest National Network)',
      url: 'https://www.rainn.org',
    },
    {
      name: 'NSVRC (National Sexual Violence Resource Center)',
      url: 'https://www.nsvrc.org',
    },
    {
      name: 'End Rape on Campus',
      url: 'https://endrapeoncampus.org',
    },
  ];

  return (
    <div className="min-h-screen relative font-serif text-[#3a3a3a] bg-white">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background: `radial-gradient(circle at top left, #c6b4ff 15%, transparent 40%), radial-gradient(circle at bottom right, #c6b4ff 15%, transparent 40%)`,
          mixBlendMode: 'soft-light',
          opacity: 0.25,
        }}
      />

      <header className="w-full shadow sticky top-0 z-50 bg-[#f9f7ff]">
        <nav className="w-full max-w-[1600px] mx-auto flex items-center justify-between px-24 py-8">
          <div className="flex items-center space-x-8">
            {[
              { label: 'Home', route: '/' },
              { label: 'Resources', route: '/resources' },
              { label: 'Stories', route: '/stories' },
              { label: 'Contact', route: '/contact' },
            ].map(({ label, route }) => (
              <button
                key={label}
                onClick={() => router.push(route)}
                className="transition duration-300 font-semibold hover:underline"
              >
                {label}
              </button>
            ))}
          </div>
          <div className="flex items-center space-x-4">
            <UserProfileHeader />
            <button
              onClick={() => router.push('/provider-login')}
              className="bg-[#b7a4f9] text-white hover:bg-[#f0ebff] px-8 py-4 rounded-md shadow-md font-semibold transition"
            >
              Aid Provider Login
            </button>
          </div>
        </nav>

        <h1 className="text-6xl font-bold mb-10 text-center text-[#8f81d6]">
          Learn About Sexual Assault
        </h1>
        <p className="text-2xl text-center text-gray-700 leading-relaxed max-w-5xl mx-auto px-10 pb-16">
          Understand trauma, your rights, and your options.
        </p>
      </header>

      <main className="max-w-screen-2xl mx-auto px-10 py-16 flex gap-16 min-h-[calc(100vh-160px)]">
        <div className="flex-grow max-w-[70%] space-y-16">
          <h2 className="font-bold text-3xl border-b-2 border-[#b7a4f9] pb-2">
            Educational Articles
          </h2>

          {articles.map(({ title, description, url, photo }) => (
            <article
              key={title}
              className="bg-white rounded-lg shadow-lg p-10 flex flex-col md:flex-row gap-8"
            >
              <div className="flex-1">
                <h3 className="font-bold text-3xl mb-4">{title}</h3>
                <p className="text-lg leading-relaxed text-[#3a3a3a] mb-6">{description}</p>
                <button
                  onClick={() => window.open(url, '_blank', 'noopener,noreferrer')}
                  className="bg-[#8f81d6] text-white px-8 py-3 rounded-md shadow-md hover:bg-[#6f61c0] font-semibold transition"
                >
                  Read Article
                </button>
              </div>
              <div className="w-full md:w-72 h-44 rounded-md flex-shrink-0 overflow-hidden">
                <img 
                  src={photo} 
                  alt={`${title} illustration`}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80';
                  }}
                />
              </div>
            </article>
          ))}

          {[
            {
              title: 'What Is Sexual Assault?',
              content: (
                <>
                  <p className="mb-4">
                    Sexual assault is any form of unwanted sexual contact or behavior that occurs without clear, voluntary, and informed consent. It can happen to anyone, regardless of age, gender, sexuality, or background — and is never the fault of the person who experiences it.
                  </p>

                  <p className="mb-4">
                    While many people associate sexual assault only with rape, it can take many forms — some of which may not be immediately recognized. Sexual assault exists on a spectrum and includes both physical acts and non-physical violations.
                  </p>

                  <ul className="list-disc list-inside space-y-2 mb-4 text-lg text-gray-700">
                    <li><strong>Rape or attempted rape:</strong> Non-consensual vaginal, oral, or anal penetration — including with objects.</li>
                    <li><strong>Unwanted sexual touching:</strong> Any non-consensual touching of intimate areas, such as breasts, buttocks, or genitals.</li>
                    <li><strong>Sexual coercion:</strong> Pressuring, manipulating, or threatening someone into sexual activity they do not want to engage in.</li>
                    <li><strong>Sexual harassment:</strong> Unwelcome sexual comments, jokes, advances, or gestures — often in workplaces, schools, or public settings.</li>
                    <li><strong>Exposure and voyeurism:</strong> Forcing someone to watch sexual acts or exposing oneself without consent.</li>
                    <li><strong>Digital sexual abuse:</strong> Non-consensual sharing of intimate photos or videos (including "revenge porn"), or online sexual coercion.</li>
                    <li><strong>Sexual violence in relationships:</strong> Being assaulted by a partner, spouse, or ex — also known as intimate partner sexual violence.</li>
                    <li><strong>Sexual abuse of children or teens:</strong> Any sexual behavior imposed on a minor, including grooming and exploitation.</li>
                  </ul>

                  <p className="mb-4">
                    Sexual assault is not about desire — it’s about power, control, and entitlement. It can happen in isolated incidents or as part of ongoing abuse. It may be perpetrated by strangers, acquaintances, friends, partners, family members, or authority figures.
                  </p>

                  <p>
                    Understanding the many forms sexual assault can take is essential to supporting survivors, challenging harmful myths, and building a culture of respect and consent.
                  </p>
                </>
              ),
            },
            {
              title: 'Symptoms and Effects',
              content: (
                <>
                  <p className="mb-4">
                    Survivors of sexual assault may experience a wide range of emotional, psychological, and physical effects — immediately after the incident or even years later. Everyone’s response is unique, and there is no “correct” way to react to trauma.
                  </p>

                  <ul className="list-disc list-inside space-y-2 mb-4 text-lg text-gray-700">
                    <li><strong>Emotional Symptoms:</strong> Feelings of fear, anxiety, guilt, shame, numbness, hopelessness, or emotional detachment.</li>
                    <li><strong>Psychological Effects:</strong> Depression, Post-Traumatic Stress Disorder (PTSD), flashbacks, nightmares, or difficulty concentrating.</li>
                    <li><strong>Physical Symptoms:</strong> Fatigue, insomnia, chronic pain, changes in appetite, nausea, STIs, or injuries resulting from the assault.</li>
                    <li><strong>Behavioral Changes:</strong> Withdrawal from others, avoidance of reminders, substance use, self-harm, or changes in sexual behavior.</li>
                    <li><strong>Cognitive Impacts:</strong> Memory gaps, intrusive thoughts, confusion, or difficulty trusting others.</li>
                    <li><strong>Social Consequences:</strong> Isolation, changes in relationships, mistrust, difficulty in school or work environments.</li>
                  </ul>

                  <p className="mb-2">
                    Some survivors may feel overwhelmed and unable to function, while others may appear outwardly “fine” but struggle internally. Healing is not linear. Reactions can ebb and flow over time.
                  </p>

                  <p>
                    If you or someone you know is experiencing any of these symptoms, it's important to know that support is available — through therapy, hotlines, peer support, and trauma-informed care.
                  </p>
                </>
              ),
            },
            {
              title: 'What Is Consent?',
              content: (
                <>
                  <p className="mb-4">
                    Consent is a mutual agreement between participants to engage in specific sexual activity. It must be freely given, enthusiastic, informed, reversible, and specific. Without clear consent, any sexual activity is considered assault.
                  </p>

                  <ul className="list-disc list-inside mb-4 text-lg text-gray-700 space-y-2">
                    <li><strong>Freely given:</strong> Consent cannot be obtained through pressure, manipulation, coercion, or while someone is incapacitated.</li>
                    <li><strong>Reversible:</strong> Anyone can change their mind and withdraw consent at any time, even during a sexual act.</li>
                    <li><strong>Informed:</strong> All parties should know exactly what they’re consenting to. For example, agreeing to one act does not imply consent to others.</li>
                    <li><strong>Enthusiastic:</strong> Consent should be clear and positive — not reluctant or passive.</li>
                    <li><strong>Specific:</strong> Consent to one activity (e.g., kissing) does not equal consent to another (e.g., intercourse).</li>
                  </ul>

                  <p>
                    True consent is built on open communication, mutual respect, and care. Silence or lack of resistance is not consent. A “yes” under fear or pressure is not a real “yes.” Healthy relationships prioritize checking in, asking questions, and listening to boundaries.
                  </p>
                </>
              ),
            },
            {
              title: 'Support for Survivors',
              content: (
                <>
                  <p className="mb-4">
                    If you’re a survivor of sexual assault, know that what happened to you is not your fault. You are not alone — and you deserve support, healing, and justice on your own terms.
                  </p>

                  <ul className="list-disc list-inside mb-4 text-lg text-gray-700 space-y-2">
                    <li><strong>Reach out for help:</strong> Hotlines, support groups, crisis centers, and trained advocates can provide emotional and practical support.</li>
                    <li><strong>Consider medical care:</strong> A Sexual Assault Forensic Exam (SAFE) may be available if the assault was recent — and is free in many regions.</li>
                    <li><strong>Therapy and counseling:</strong> Trauma-informed mental health professionals can help you process what happened and begin healing.</li>
                    <li><strong>Legal options:</strong> You may choose to report the assault to law enforcement or seek civil action, but it is always your decision.</li>
                    <li><strong>Online resources:</strong> Many survivors find support through online communities, resource libraries, or educational platforms.</li>
                  </ul>

                  <p>
                    Healing looks different for every survivor. You may feel anger, sadness, confusion, numbness — or all of the above. That’s okay. There is no timeline or “correct” way to recover. Give yourself space, and lean on safe people or services when you’re ready.
                  </p>
                </>
              ),
            },
            {
              title: 'For Friends & Family',
              content: (
                <>
                  <p className="mb-4">
                    Supporting a loved one after they’ve experienced sexual assault can be emotional and overwhelming. The most important thing you can do is listen without judgment and remind them: “I believe you. It wasn’t your fault. I’m here for you.”
                  </p>

                  <ul className="list-disc list-inside mb-4 text-lg text-gray-700 space-y-2">
                    <li><strong>Let them guide the process:</strong> Don’t push them to report or take specific actions unless they want to.</li>
                    <li><strong>Be patient:</strong> Survivors may have trouble trusting, talking about their experience, or expressing emotions.</li>
                    <li><strong>Respect boundaries:</strong> Physical contact or certain questions may be triggering — always ask and respect their space.</li>
                    <li><strong>Educate yourself:</strong> Learning about trauma and consent helps you show up in informed, sensitive ways.</li>
                    <li><strong>Take care of yourself too:</strong> Supporting someone in crisis can be heavy. Seek support if you need it.</li>
                  </ul>

                  <p>
                    Your support can make a powerful difference in a survivor’s healing. Let them know they are not alone — and that there is hope.
                  </p>
                </>
              ),
            },
            {
              title: 'For Educators & Advocates',
              content: (
                <>
                  <p className="mb-4">
                    If you work in schools, colleges, youth programs, healthcare, or advocacy, you have a unique opportunity to empower survivors and help prevent sexual violence through education and support.
                  </p>

                  <ul className="list-disc list-inside mb-4 text-lg text-gray-700 space-y-2">
                    <li><strong>Teach consent clearly and early:</strong> Consent education should begin before adolescence and continue across age groups.</li>
                    <li><strong>Create safe spaces:</strong> Cultivate environments where survivors feel supported and where reporting is encouraged without fear of retaliation.</li>
                    <li><strong>Implement trauma-informed policies:</strong> Be sensitive to survivors’ needs in academic, healthcare, or legal settings.</li>
                    <li><strong>Engage in prevention programs:</strong> Promote healthy relationships, bystander intervention, and respect for boundaries.</li>
                    <li><strong>Stay informed:</strong> Keep updated with current laws, resources, and best practices.</li>
                  </ul>

                  <p>
                    Your efforts can help shift culture toward safety, dignity, and respect for all.
                  </p>
                </>
              ),
            },
          ].map(({ title, content }) => (
            <section key={title} className="bg-[#f9f7ff] rounded-lg p-10 shadow-lg">
              <h2 className="font-bold text-4xl mb-6 text-[#8f81d6]">{title}</h2>
              <div className="prose max-w-none text-[#3a3a3a]">{content}</div>
            </section>
          ))}
        </div>

        <aside className="max-w-[30%] h-[calc(100vh-4rem)] overflow-y-auto sticky top-16 flex flex-col justify-start space-y-16">
        <div className="bg-[#f9f7ff] rounded-lg shadow-lg p-8 text-center text-[#3a3a3a] sticky top-0">
          <h3 className="font-bold text-3xl mb-4">Hotlines</h3>
          <div className="bg-white rounded-lg shadow p-6">
            <h4 className="font-bold text-2xl whitespace-normal">
              National Sexual Assault Hotline
            </h4>
            <a
              href={`tel:${hotlineNumber.replace(/-/g, '')}`}
              className="text-lg mt-3 text-[#8f81d6] hover:underline block"
            >
              {hotlineNumber}
            </a>
          </div>
        </div>

          <div className="bg-[#f9f7ff] rounded-lg shadow-lg p-8 text-[#3a3a3a]">
            <h3 className="font-bold text-2xl mb-6 text-center">Resources</h3>
            <div className="bg-white rounded-lg shadow p-6 space-y-6 text-left">
              {sidebarResources.map(({ name, url }) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block font-bold text-2xl text-[#8f81d6] hover:underline break-words"
                >
                  {name}
                </a>
              ))}
            </div>
          </div>

          <div className="bg-[#f9f7ff] rounded-lg shadow-lg p-8 text-center text-[#3a3a3a] sticky top-32">
            <h3 className="font-bold text-2xl mb-6">Downloadable Guides</h3>
            <a
              href="/downloads/sexual-assault-survivor-guide.pdf"
              download
              className="text-[#8f81d6] hover:underline font-semibold"
            >
              Sexual Assault Survivor Guide (PDF)
            </a>
            <br />
            <a
              href="/downloads/sexual-assault-friends-family-guide.pdf"
              download
              className="text-[#8f81d6] hover:underline font-semibold"
            >
              Guide for Friends & Family (PDF)
            </a>
          </div>
        </aside>
      </main>
    </div>
  );
}
