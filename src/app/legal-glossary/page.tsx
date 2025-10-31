'use client';

import React, { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import UserProfileHeader from '../components/UserProfileHeader';

// Placeholder categories and terms (expandable to 5000+)
const CATEGORIES = [
  'General',
  'Court Procedures',
  'Evidence',
  'Victim Rights',
  'Protection Orders',
  'Reporting',
  'Medical',
  'Support Services',
  'Legal Representation',
  'Sentencing',
];

// Replace TERMS with sexual assault/harassment-specific legal terms
const TERMS = [
  // General
  { term: 'Sexual Assault', definition: 'Any unwanted sexual contact or behavior that occurs without explicit consent of the recipient.', category: 'General' },
  { term: 'Sexual Violence', definition: 'A broad term encompassing sexual assault, abuse, and harassment.', category: 'General' },
  { term: 'Survivor', definition: 'A person who has experienced sexual violence and is moving forward in their healing journey.', category: 'General' },
  { term: 'Perpetrator', definition: 'A person accused or found responsible for committing sexual violence.', category: 'General' },
  { term: 'Grooming', definition: 'A process by which a perpetrator builds trust with a victim to facilitate abuse.', category: 'General' },
  { term: 'Incest', definition: 'Sexual activity between family members who are not permitted to marry.', category: 'General' },
  { term: 'Intimate Partner Violence', definition: 'Abuse or violence by a current or former partner or spouse.', category: 'General' },
  { term: 'Stalking', definition: 'Repeated unwanted attention or contact that causes fear or distress.', category: 'General' },
  { term: 'Sexual Abuse', definition: 'Any sexual activity forced upon a person without their consent.', category: 'General' },
  { term: 'Sexual Battery', definition: 'Unwanted and offensive touching of another person’s intimate parts.', category: 'General' },
  { term: 'Sexual Exploitation', definition: 'Taking advantage of another person sexually for one’s own benefit.', category: 'General' },
  { term: 'Sexual Misconduct', definition: 'A broad term for behavior that is sexual in nature and violates laws or policies.', category: 'General' },
  { term: 'Victim', definition: 'A person harmed by a crime or wrongful act.', category: 'General' },
  // Court Procedures
  { term: 'Rape Shield Law', definition: 'A law that limits the ability to introduce evidence or cross-examine rape complainants about their past sexual behavior.', category: 'Court Procedures' },
  { term: 'Civil Lawsuit', definition: 'A legal action taken by a survivor against a perpetrator or institution for damages.', category: 'Court Procedures' },
  { term: 'Criminal Prosecution', definition: 'A legal process in which the state brings charges against the accused perpetrator.', category: 'Court Procedures' },
  { term: 'Preponderance of the Evidence', definition: 'The standard of proof in most civil cases, including Title IX cases; means more likely than not.', category: 'Court Procedures' },
  { term: 'Clear and Convincing Evidence', definition: 'A higher standard of proof than preponderance, but lower than beyond a reasonable doubt.', category: 'Court Procedures' },
  { term: 'Beyond a Reasonable Doubt', definition: 'The standard of proof required in criminal cases.', category: 'Court Procedures' },
  { term: 'Credibility Assessment', definition: 'The process of evaluating the believability of a survivor or witness.', category: 'Court Procedures' },
  { term: 'Delayed Disclosure', definition: 'When a survivor waits days, months, or years before reporting an assault.', category: 'Court Procedures' },
  { term: 'Jane Doe Order', definition: 'A court order allowing a survivor to proceed anonymously in legal filings.', category: 'Court Procedures' },
  { term: 'No Drop Policy', definition: 'A policy where prosecutors pursue charges even if the survivor does not want to proceed.', category: 'Court Procedures' },
  { term: 'Sanction', definition: 'A penalty imposed for violating a law or policy.', category: 'Court Procedures' },
  { term: 'Investigation', definition: 'The process of gathering facts and evidence after a report of sexual assault.', category: 'Court Procedures' },
  { term: 'Testimony', definition: 'A formal written or spoken statement given in a court of law.', category: 'Court Procedures' },
  { term: 'Subpoena', definition: 'A document ordering a person to attend court.', category: 'Court Procedures' },
  { term: 'Trial', definition: 'A formal examination of evidence in court by a judge and often a jury, to decide guilt in a case of criminal or civil proceedings.', category: 'Court Procedures' },
  { term: 'Verdict', definition: 'The decision of a jury or judge.', category: 'Court Procedures' },
  // Evidence
  { term: 'Forensic Exam (Rape Kit)', definition: 'A medical examination to collect evidence after a sexual assault, often called a rape kit.', category: 'Evidence' },
  { term: 'Corroborating Evidence', definition: 'Evidence that supports or confirms the survivor’s account.', category: 'Evidence' },
  { term: 'Pretext Call', definition: 'A recorded phone call between a survivor and perpetrator, monitored by law enforcement, to gather evidence.', category: 'Evidence' },
  { term: 'SAFE Kit', definition: 'Sexual Assault Forensic Evidence kit, used to collect evidence after an assault.', category: 'Evidence' },
  { term: 'Physical Evidence', definition: 'Tangible items collected during an investigation, such as clothing, DNA, or photographs.', category: 'Evidence' },
  { term: 'Chain of Custody', definition: 'The documented process that records the control, transfer, analysis, and disposition of evidence.', category: 'Evidence' },
  { term: 'Expert Witness', definition: 'A person with specialized knowledge who may testify in court about evidence.', category: 'Evidence' },
  { term: 'Testimonial Evidence', definition: 'Statements made by witnesses under oath.', category: 'Evidence' },
  { term: 'Documentary Evidence', definition: 'Written or recorded evidence, such as emails, texts, or medical records.', category: 'Evidence' },
  { term: 'Direct Evidence', definition: 'Evidence that directly proves a fact, such as eyewitness testimony.', category: 'Evidence' },
  { term: 'Circumstantial Evidence', definition: 'Evidence that implies a fact but does not directly prove it.', category: 'Evidence' },
  // Victim Rights
  { term: 'Victim Impact Statement', definition: 'A written or oral statement given to the court by the survivor about how the crime has affected them.', category: 'Victim Rights' },
  { term: 'Victim Compensation', definition: 'Financial assistance for survivors to cover expenses related to the crime.', category: 'Victim Rights' },
  { term: 'Privacy Rights', definition: 'Legal rights that protect survivors’ personal information.', category: 'Victim Rights' },
  { term: 'Restitution', definition: 'Compensation ordered by the court to be paid to a victim by the offender.', category: 'Victim Rights' },
  { term: 'Victim Rights', definition: 'Legal rights afforded to survivors of crime.', category: 'Victim Rights' },
  { term: 'Confidentiality', definition: 'The legal and ethical duty to keep information shared by a survivor private, with some exceptions.', category: 'Victim Rights' },
  { term: 'Retaliation', definition: 'Punishing someone for reporting sexual assault or participating in an investigation.', category: 'Victim Rights' },
  { term: 'Right to Be Heard', definition: 'The right of survivors to make statements during legal proceedings.', category: 'Victim Rights' },
  { term: 'Right to Notification', definition: 'The right to be informed about court dates, release of the accused, and other case developments.', category: 'Victim Rights' },
  { term: 'Right to Protection', definition: 'The right to be protected from intimidation, harassment, or harm during the legal process.', category: 'Victim Rights' },
  // Protection Orders
  { term: 'Protection Order', definition: 'A court order to protect a survivor from further harm or contact by the perpetrator.', category: 'Protection Orders' },
  { term: 'No-Contact Order', definition: 'A legal order prohibiting the accused from contacting the survivor.', category: 'Protection Orders' },
  { term: 'Restraining Order', definition: 'A court order to prevent the perpetrator from contacting or approaching the survivor.', category: 'Protection Orders' },
  { term: 'Order of Protection', definition: 'A court order to protect a survivor from further harm.', category: 'Protection Orders' },
  { term: 'Emergency Protective Order', definition: 'A short-term order issued quickly to protect a survivor in immediate danger.', category: 'Protection Orders' },
  { term: 'Temporary Restraining Order (TRO)', definition: 'A short-term order to protect a survivor until a full hearing can be held.', category: 'Protection Orders' },
  { term: 'Permanent Protective Order', definition: 'A long-term order issued after a court hearing.', category: 'Protection Orders' },
  { term: 'Mutual Restraining Order', definition: 'An order that restricts both parties from contacting each other.', category: 'Protection Orders' },
  { term: 'Stay Away Order', definition: 'A court order requiring the perpetrator to stay a certain distance from the survivor.', category: 'Protection Orders' },
  { term: 'Enforcement of Orders', definition: 'Legal actions taken to ensure compliance with protection orders.', category: 'Protection Orders' },
  // Reporting
  { term: 'Anonymous Reporting', definition: 'A process that allows survivors to report sexual assault without revealing their identity.', category: 'Reporting' },
  { term: 'Mandatory Reporting', definition: 'The legal requirement for certain professionals to report suspected sexual abuse or assault to authorities.', category: 'Reporting' },
  { term: 'Delayed Disclosure', definition: 'When a survivor waits days, months, or years before reporting an assault.', category: 'Reporting' },
  { term: 'False Report', definition: 'A report of sexual assault that is proven to be untrue. False reports are rare.', category: 'Reporting' },
  { term: 'Reporting Options', definition: 'The different ways a survivor can report sexual assault (e.g., to police, campus, anonymously).', category: 'Reporting' },
  { term: 'Campus Security Authority (CSA)', definition: 'An official at a college or university who is required to report certain crimes, including sexual assault.', category: 'Reporting' },
  { term: 'Clery Act', definition: 'A federal law requiring colleges to report campus crime statistics and security information.', category: 'Reporting' },
  { term: 'Statute of Limitations', definition: 'The maximum time after an event within which legal proceedings may be initiated. For sexual assault, this varies by state and case.', category: 'Reporting' },
  { term: 'Police Report', definition: 'A formal record made by law enforcement documenting a crime.', category: 'Reporting' },
  { term: 'Victim Confidentiality', definition: 'The right of survivors to keep their identity and information private when reporting.', category: 'Reporting' },
  // Medical
  { term: 'SANE (Sexual Assault Nurse Examiner)', definition: 'A registered nurse specially trained to provide comprehensive care to sexual assault survivors and collect forensic evidence.', category: 'Medical' },
  { term: 'Forensic Exam (Rape Kit)', definition: 'A medical examination to collect evidence after a sexual assault, often called a rape kit.', category: 'Medical' },
  { term: 'SAFE Exam', definition: 'Sexual Assault Forensic Exam, another term for a rape kit.', category: 'Medical' },
  { term: 'Medical Advocate', definition: 'A person who supports survivors during medical exams and treatment.', category: 'Medical' },
  { term: 'HIV Prophylaxis', definition: 'Medication given after possible exposure to HIV to prevent infection.', category: 'Medical' },
  { term: 'STI Testing', definition: 'Testing for sexually transmitted infections after an assault.', category: 'Medical' },
  { term: 'Pregnancy Prevention', definition: 'Medical care to prevent pregnancy after an assault, such as emergency contraception.', category: 'Medical' },
  { term: 'Trauma-Informed Care', definition: 'An approach that recognizes and responds to the effects of trauma.', category: 'Medical' },
  { term: 'Evidence Collection', definition: 'The process of gathering physical evidence during a medical exam.', category: 'Medical' },
  { term: 'Follow-Up Care', definition: 'Medical care provided after the initial exam to address ongoing health needs.', category: 'Medical' },
  // Support Services
  { term: 'Victim Advocate', definition: 'A professional who provides support, information, and resources to survivors of sexual violence.', category: 'Support Services' },
  { term: 'Support Person', definition: 'An individual chosen by the survivor to provide emotional or practical support during legal or medical processes.', category: 'Support Services' },
  { term: 'Support Group', definition: 'A group of people who meet to provide mutual support for survivors.', category: 'Support Services' },
  { term: 'SART (Sexual Assault Response Team)', definition: 'A multidisciplinary team that coordinates response to sexual assault.', category: 'Support Services' },
  { term: 'Trauma-Informed Interview', definition: 'An interview approach that recognizes the impact of trauma and seeks to avoid re-traumatization.', category: 'Support Services' },
  { term: 'Medical Advocate', definition: 'A person who supports survivors during medical exams and treatment.', category: 'Support Services' },
  { term: 'Crisis Hotline', definition: 'A phone line that provides immediate support and resources to survivors.', category: 'Support Services' },
  { term: 'Shelter', definition: 'A safe place for survivors to stay if they are in danger or need housing.', category: 'Support Services' },
  { term: 'Case Manager', definition: 'A professional who helps survivors navigate services and resources.', category: 'Support Services' },
  { term: 'Survivor-Centered', definition: 'An approach that prioritizes the needs, wishes, and well-being of the survivor.', category: 'Support Services' },
  // Legal Representation
  { term: 'Attorney', definition: 'A person appointed to act for another in business or legal matters.', category: 'Legal Representation' },
  { term: 'Defense Attorney', definition: 'A lawyer who represents the accused person in a legal proceeding.', category: 'Legal Representation' },
  { term: 'Prosecutor', definition: 'A legal representative who brings charges against a person accused of breaking the law.', category: 'Legal Representation' },
  { term: 'Public Defender', definition: 'A lawyer employed at public expense to represent a defendant who cannot afford legal assistance.', category: 'Legal Representation' },
  { term: 'Pro bono', definition: 'Legal work done for free.', category: 'Legal Representation' },
  { term: 'Pro se', definition: 'Representing oneself in court without a lawyer.', category: 'Legal Representation' },
  { term: 'Legal Aid', definition: 'Free or low-cost legal services for those who cannot afford an attorney.', category: 'Legal Representation' },
  { term: 'Guardian ad Litem', definition: 'A person appointed by the court to represent the best interests of a child or incapacitated person.', category: 'Legal Representation' },
  { term: 'Advocate', definition: 'A person who supports or recommends a particular cause or policy, often in legal or support contexts.', category: 'Legal Representation' },
  { term: 'Legal Representation', definition: 'The act of having a lawyer or advocate represent you in legal matters.', category: 'Legal Representation' },
  // Sentencing
  { term: 'Sentencing', definition: 'The declaration of the punishment decided for an offender by a court of law.', category: 'Sentencing' },
  { term: 'Restitution', definition: 'Compensation ordered by the court to be paid to a victim by the offender.', category: 'Sentencing' },
  { term: 'Probation', definition: 'A court-imposed criminal sentence that, subject to stated conditions, releases a convicted person into the community instead of sending them to jail or prison.', category: 'Sentencing' },
  { term: 'Parole', definition: 'The release of a prisoner before the end of their sentence, subject to certain conditions.', category: 'Sentencing' },
  { term: 'Sanction', definition: 'A penalty imposed for violating a law or policy.', category: 'Sentencing' },
  { term: 'Victim Impact Statement', definition: 'A statement made by the survivor describing the impact of the crime.', category: 'Sentencing' },
  { term: 'Community Service', definition: 'Unpaid work performed by an offender as part of their sentence.', category: 'Sentencing' },
  { term: 'Incarceration', definition: 'Imprisonment; being confined in jail or prison as punishment.', category: 'Sentencing' },
  { term: 'Diversion Program', definition: 'A program that allows offenders to avoid criminal conviction by completing certain requirements.', category: 'Sentencing' },
  { term: 'Sex Offender Registry', definition: 'A system for tracking individuals convicted of sex crimes.', category: 'Sentencing' },
];

export default function LegalGlossaryPage() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const filteredTerms = useMemo(() => {
    return TERMS.filter(term => {
      const matchesCategory = category === 'All' || term.category === category;
      const matchesSearch =
        term.term.toLowerCase().includes(search.toLowerCase()) ||
        term.definition.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [search, category]);

  const bgColor = '#ffffff';
  const pastelPurpleLight = '#c6b8ff';
  const headerBgColor = '#f9f7ff';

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
      <main className="py-20 px-4 max-w-screen-2xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold text-[#8f81d6] text-center mb-8">Legal Terms Glossary</h1>
        <p className="text-xl text-center text-gray-700 mb-12 max-w-3xl mx-auto">
          Search and explore legal terms you may encounter as a survivor. Use the search bar or filter by category to find what you need.
        </p>
        <div className="flex flex-col md:flex-row gap-6 mb-12 items-center justify-center">
          <input
            type="text"
            placeholder="Search legal terms..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="border border-gray-300 rounded-lg px-6 py-4 text-lg w-full md:w-96 shadow-sm"
          />
          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
            className="border border-gray-300 rounded-lg px-6 py-4 text-lg shadow-sm"
          >
            <option value="All">All Categories</option>
            {CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTerms.length === 0 ? (
            <div className="col-span-full text-center text-gray-500 text-xl py-20">No terms found.</div>
          ) : (
            filteredTerms.map((term, idx) => (
              <div key={term.term + idx} className="bg-white rounded-2xl shadow-lg p-8 flex flex-col gap-3 border border-[#e3d7fa]">
                <div className="flex items-center gap-3">
                  <span className="text-2xl font-bold text-[#7a6edc]">{term.term}</span>
                  <span className="bg-[#f0ebff] text-[#8f81d6] text-xs font-semibold px-3 py-1 rounded-full">{term.category}</span>
                </div>
                <p className="text-lg text-gray-700">{term.definition}</p>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
} 