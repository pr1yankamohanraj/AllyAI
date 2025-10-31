'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import jsPDF from 'jspdf';
import { useRouter } from 'next/navigation';
import { FiAlertCircle, FiUserCheck, FiHelpCircle, FiActivity, FiEdit, FiShield, FiBriefcase, FiPlusSquare, FiGlobe, FiBookOpen, FiFileText, FiDownload, FiCopy, FiTrash2, FiArrowLeft, FiNavigation, FiPlay, FiPause, FiX, FiVolume2, FiInfo, FiHeart } from 'react-icons/fi';
import UserProfileHeader from '../components/UserProfileHeader';
import { MdSelfImprovement } from 'react-icons/md';
import { useUser } from '@clerk/nextjs';

const situations = [
  { label: 'Reporting to Police', icon: <FiAlertCircle className="text-5xl mb-2" /> },
  { label: 'Talking to a School/Workplace', icon: <FiBriefcase className="text-5xl mb-2" /> },
  { label: 'Visiting a Hospital or Clinic', icon: <FiPlusSquare className="text-5xl mb-2" /> },
  { label: 'Immigration Concerns', icon: <FiGlobe className="text-5xl mb-2" /> },
  { label: 'Campus Title IX', icon: <FiBookOpen className="text-5xl mb-2" /> },
  { label: 'I’m not sure yet (general rights)', icon: <FiHelpCircle className="text-5xl mb-2" /> },
];

const rightsFlows: Record<string, Array<{ title: string; content: string; }>> = {
  'Reporting to Police': [
    { title: 'Step 1: Prepare Yourself', content: 'Bring a support person or advocate. You can request a specific gender of officer. You control the pace - take breaks when needed. Ask questions before making any statements.' },
    { title: 'Step 2: Make Your Statement', content: 'You can take breaks whenever you need them. You don\'t have to answer every question immediately. Ask for clarification on any question. You have the right to have your statement read back to you before signing.' },
    { title: 'Step 3: Evidence Matters', content: 'Physical evidence is most valuable within 72 hours. You can have a forensic exam without reporting to police. Save clothing, messages, or other evidence in paper bags (not plastic).' },
    { title: 'Step 4: What Happens Next', content: 'You\'ll receive a case number and can request updates. You can withdraw your report at any time. Get a copy of your statement. You may be eligible for victim compensation programs.' },
  ],
  'Talking to a School/Workplace': [
    { title: 'What You Need to Know', content: 'You can file formal complaints, request accommodations, or seek confidential counseling. You\'re protected from retaliation under Title VII (work) or Title IX (school). You can have a support person present at meetings.' },
    { title: 'Types of Complaints', content: 'Formal complaints trigger investigations and potential disciplinary action. Informal complaints may lead to mediation or policy changes. Confidential resources won\'t trigger investigations unless there\'s an immediate safety threat.' },
    { title: 'Available Accommodations', content: 'Schools: class schedule changes, housing reassignment, no-contact orders. Workplaces: schedule adjustments, department transfers, security measures. You can request these even without filing a formal complaint.' },
    { title: 'Your Legal Protections', content: 'It\'s illegal for schools/employers to punish you for reporting. Document any negative changes after reporting. You can file retaliation complaints with EEOC (work) or OCR (school). Keep records of all communications.' },
  ],
  'Visiting a Hospital or Clinic': [
    { title: 'Emergency Care Rights', content: 'You have the right to immediate medical attention regardless of ability to pay. Emergency rooms cannot turn you away. You can request a sexual assault nurse examiner (SANE) if available. You don\'t need insurance or ID to receive care.' },
    { title: 'Forensic Exam Details', content: 'Also called a "rape kit" - collects physical evidence for potential prosecution. You can have this exam without reporting to police. Evidence can be stored anonymously while you decide. The exam is free in most states.' },
    { title: 'Medical Treatments Available', content: 'STI testing and prevention medication. Emergency contraception (Plan B). Pregnancy testing. Treatment for any injuries. Mental health crisis support. You can accept or decline any part of treatment.' },
    { title: 'During Your Care', content: 'You can have a support person or advocate present. You can request a specific gender of medical provider. You can take breaks during the exam. Ask questions about any procedure before it happens.' },
  ],
  'Immigration Concerns': [
    { title: 'Your Safety Comes First', content: 'You have the right to safety regardless of immigration status. You can access emergency medical care and crisis support without fear of deportation. Many organizations provide services regardless of documentation status. Your safety is the priority.' },
    { title: 'Visa Options for Survivors', content: 'U-Visa: For victims of certain crimes who cooperate with law enforcement. T-Visa: For victims of human trafficking. VAWA: For spouses/children of abusive U.S. citizens/permanent residents. These visas can lead to permanent residency.' },
    { title: 'Legal Rights & Protections', content: 'You cannot be deported for reporting a crime. You have the right to an attorney in immigration proceedings. Many legal aid organizations provide free services to survivors. You can apply for work authorization while your case is pending.' },
    { title: 'Getting Legal Help', content: 'Look for organizations with experience in both immigration and survivor support. Many offer free consultations. Ask about their experience with U-Visas and T-Visas specifically. Get everything in writing and keep copies of all documents.' },
  ],
  'Campus Title IX': [
    { title: 'Understanding Title IX', content: 'Title IX protects students from sex discrimination, including sexual harassment and assault. It applies to all schools receiving federal funding. You have the right to file a complaint regardless of your gender, sexual orientation, or immigration status.' },
    { title: 'How to File a Complaint', content: 'You can file formal complaints (triggering investigation) or informal complaints (seeking resolution). You have the right to an advisor of your choice throughout the process. The school must provide written notice of your rights and the investigation process.' },
    { title: 'Timelines', content: 'Campuses may have deadlines for reporting. Check your school’s Title IX office.' },
    { title: 'Investigation Process', content: 'The school must complete investigations within 60-90 days (varies by state). You have the right to review evidence and respond to the other party\'s statements. You can appeal the outcome. The school must protect you from retaliation.' },
  ],
  'I’m not sure yet (general rights)': [
    { title: 'Your Basic Human Rights', content: 'You have the right to be safe and free from harm. You have the right to make decisions about your own body and medical care. You have the right to seek support and information without being pressured into any specific action. You have the right to change your mind.' },
    { title: 'There\'s No Rush', content: 'There\'s no "right" timeline for healing or decision-making. Some options have deadlines (like evidence collection), but support is always available. You can start with small steps - just talking to someone, or learning more about your options.' },
    { title: 'Finding Your Support Network', content: 'Consider who in your life you trust and feel safe with. You might want to talk to a counselor, advocate, or trusted friend first. Many organizations offer confidential support without requiring you to take any action. You don\'t have to go through this alone.' },
    { title: 'Taking Care of Yourself', content: 'Prioritize your physical and emotional safety. This might mean avoiding certain places or people, or creating a safety plan. Practice self-care in whatever way feels right for you. Remember: healing looks different for everyone.' },
  ],
};

const definitions: Record<string, { definition: string; }> = {
  'Title IX': {
    definition: 'A U.S. law that protects people from discrimination based on sex in education programs or activities that receive federal funding. It covers sexual harassment and assault on campus.'
  },
  'Mandated Reporter': {
    definition: 'A person (like a teacher or doctor) who is legally required to report suspected abuse or neglect to authorities.'
  },
};

const pastelPurple = '#b7a4f9';
const pastelPurpleLight = '#c6b8ff';
const bgColor = '#f9f7ff';

export default function RightsNavigatorTool() {
  const router = useRouter();
  const { user, isSignedIn } = useUser();
  const [selectedSituation, setSelectedSituation] = useState<string | null>(null);
  const [note, setNote] = useState('');
  const [definitionTerm, setDefinitionTerm] = useState<string | null>(null);
  const [rightsSummary, setRightsSummary] = useState<string | null>(null);
  const [courageProgress, setCourageProgress] = useState<{ completedSituations: Set<string>; totalSteps: number; completedSteps: number }>({ completedSituations: new Set(), totalSteps: 0, completedSteps: 0 });
  const [region, setRegion] = useState<string>('Default');
  const [savedFlows, setSavedFlows] = useState<Array<{ situation: string; summary: string }>>([]);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [currentAudioText, setCurrentAudioText] = useState('');
  const [audioRate, setAudioRate] = useState(1.0);
  const [isPaused, setIsPaused] = useState(false);
  const [currentUtterance, setCurrentUtterance] = useState<SpeechSynthesisUtterance | null>(null);
  const [audioStartTime, setAudioStartTime] = useState<number>(0);
  const [pausedAt, setPausedAt] = useState<number>(0);
  const [currentText, setCurrentText] = useState<string>('');
  const [pausedText, setPausedText] = useState<string>('');
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');
  const isLoggedIn = false; // Placeholder for auth integration

  // Function to render different sections based on selected situation
  const renderSituationSpecificSections = () => {
    if (!selectedSituation) {
      // Default sections when no situation is selected
      return (
        <>
          {/* Quick Definitions */}
          <div className="bg-white/90 rounded-2xl shadow p-10 max-w-[95%] mx-auto mb-10 relative">
            <div className="bg-[#f0ebff] rounded-xl p-6 text-[#7a6edc] text-lg shadow flex items-center gap-4">
              <span className="font-bold">Quick Definitions:</span>
              <span className="underline cursor-pointer" onClick={() => setDefinitionTerm('Title IX')}>Title IX</span>
              <span className="underline cursor-pointer" onClick={() => setDefinitionTerm('Mandated Reporter')}>Mandated Reporter</span>
            </div>
            {definitionTerm && (
              <div className="absolute left-1/2 top-24 -translate-x-1/2 z-50 bg-white border-2 border-[#b7a4f9] rounded-2xl shadow-xl p-8 w-full max-w-lg flex flex-col items-center animate-fade-in">
                <div className="w-full flex justify-between items-start mb-4">
                  <h4 className="text-2xl font-bold text-[#7a6edc]">{definitionTerm}</h4>
                  <button 
                    className="text-gray-500 hover:text-gray-700 transition p-1"
                    onClick={() => setDefinitionTerm(null)}
                  >
                    <FiX className="w-6 h-6" />
                  </button>
                </div>
                <p className="text-lg text-gray-700 mb-6 text-center">{definitions[definitionTerm]?.definition}</p>
              </div>
            )}
          </div>

          {/* Anonymous Notes */}
          <div className="bg-white/90 rounded-2xl shadow p-10 max-w-[95%] mx-auto mb-10">
            <div className="bg-white/90 rounded-xl shadow p-8 flex flex-col gap-4">
              <h3 className="text-2xl font-bold text-[#7a6edc] mb-4 flex items-center gap-2"><FiEdit /> Anonymous Notes</h3>
              <textarea
                className="w-full min-h-[100px] border border-[#b7a4f9] rounded-xl p-4 text-lg"
                placeholder="Jot down thoughts, plans, or questions... (Not saved unless you export)"
                value={note}
                onChange={e => setNote(e.target.value)}
              />
              <div className="flex gap-4">
                <button
                  className="bg-[#e6f9f0] text-[#7a6edc] px-6 py-2 rounded font-bold shadow hover:bg-[#d1f5e0] transition flex items-center gap-2"
                  onClick={() => {
                    const blob = new Blob([note], { type: 'text/plain' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = 'anonymous-notes.txt';
                    a.click();
                    URL.revokeObjectURL(url);
                  }}
                  disabled={!note.trim()}
                >
                  <FiDownload className="w-4 h-4" />
                  Download Notes
                </button>
                <button
                  className="bg-[#e6f9f0] text-[#7a6edc] px-6 py-2 rounded font-bold shadow hover:bg-[#d1f5e0] transition flex items-center gap-2"
                  onClick={() => navigator.clipboard.writeText(note)}
                  disabled={!note.trim()}
                >
                  <FiCopy className="w-4 h-4" />
                  Copy to Clipboard
                </button>
                <button
                  className="bg-[#f0ebff] text-[#7a6edc] px-6 py-2 rounded font-bold shadow flex items-center gap-2"
                  onClick={() => setNote('')}
                  disabled={!note.trim()}
                >
                  <FiTrash2 className="w-4 h-4" />
                  Clear
                </button>
              </div>
            </div>
          </div>
        </>
      );
    }

    switch(selectedSituation) {
      case 'Reporting to Police':
        return (
          <>
            {/* Police-Specific Resources */}
            <div className="bg-gradient-to-r from-[#f0ebff] to-[#e6f9f0] rounded-2xl shadow p-10 max-w-[95%] mx-auto mb-10">
              <div className="bg-white/90 rounded-xl shadow p-8">
                <h3 className="text-2xl font-bold text-[#7a6edc] mb-4 flex items-center gap-2">
                  <FiShield className="w-6 h-6" />
                  Police Reporting Resources
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-[#f0ebff] rounded-xl p-6">
                    <h4 className="font-bold text-[#7a6edc] mb-3">Emergency Contacts</h4>
                    <ul className="space-y-2 text-gray-700">
                      <li>• 911 for immediate danger</li>
                      <li>• Local police non-emergency</li>
                      <li>• Victim advocate hotline</li>
                    </ul>
                  </div>
                  <div className="bg-[#e6f9f0] rounded-xl p-6">
                    <h4 className="font-bold text-[#7a6edc] mb-3">What to Bring</h4>
                    <ul className="space-y-2 text-gray-700">
                      <li>• ID (if comfortable)</li>
                      <li>• Support person</li>
                      <li>• Any evidence</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Evidence Collection Guide */}
            <div className="bg-white/90 rounded-2xl shadow p-10 max-w-[95%] mx-auto mb-10">
              <div className="bg-white/90 rounded-xl shadow p-8">
                <h3 className="text-2xl font-bold text-[#7a6edc] mb-4 flex items-center gap-2">
                  <FiFileText className="w-6 h-6" />
                  Evidence Collection Guide
                </h3>
                <textarea
                  className="w-full min-h-[120px] border border-[#b7a4f9] rounded-xl p-4 text-lg mb-4"
                  placeholder="Document what happened, when, where, who was involved... (This will help with your report)"
                  value={note}
                  onChange={e => setNote(e.target.value)}
                />
                <div className="flex gap-4">
                  <button
                    className="bg-[#e6f9f0] text-[#7a6edc] px-6 py-2 rounded font-bold shadow hover:bg-[#d1f5e0] transition flex items-center gap-2"
                    onClick={() => {
                      const blob = new Blob([note], { type: 'text/plain' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = 'police-report-notes.txt';
                      a.click();
                      URL.revokeObjectURL(url);
                    }}
                    disabled={!note.trim()}
                  >
                    <FiDownload className="w-4 h-4" />
                    Save Report Notes
                  </button>
                  <button
                    className="bg-[#f0ebff] text-[#7a6edc] px-6 py-2 rounded font-bold shadow flex items-center gap-2"
                    onClick={() => setNote('')}
                    disabled={!note.trim()}
                  >
                    <FiTrash2 className="w-4 h-4" />
                    Clear
                  </button>
                </div>
              </div>
            </div>
          </>
        );

      case 'Talking to a School/Workplace':
        return (
          <>
            {/* School/Workplace Resources */}
            <div className="bg-white/90 rounded-2xl shadow p-10 max-w-[95%] mx-auto mb-10">
              <div className="bg-white/90 rounded-xl shadow p-8">
                <h3 className="text-2xl font-bold text-[#7a6edc] mb-4 flex items-center gap-2">
                  <FiBriefcase className="w-6 h-6" />
                  Institution Resources
                </h3>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-[#f0ebff] rounded-xl p-6 text-center">
                    <FiBookOpen className="w-8 h-8 text-[#7a6edc] mx-auto mb-3" />
                    <h4 className="font-bold text-[#7a6edc] mb-2">Title IX Office</h4>
                    <p className="text-sm text-gray-600">For educational institutions</p>
                  </div>
                  <div className="bg-[#e6f9f0] rounded-xl p-6 text-center">
                    <FiShield className="w-8 h-8 text-[#7a6edc] mx-auto mb-3" />
                    <h4 className="font-bold text-[#7a6edc] mb-2">HR Department</h4>
                    <p className="text-sm text-gray-600">For workplace issues</p>
                  </div>
                  <div className="bg-[#f0ebff] rounded-xl p-6 text-center">
                    <FiUserCheck className="w-8 h-8 text-[#7a6edc] mx-auto mb-3" />
                    <h4 className="font-bold text-[#7a6edc] mb-2">Advocates</h4>
                    <p className="text-sm text-gray-600">Support throughout process</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Definitions */}
            <div className="bg-white/90 rounded-2xl shadow p-10 max-w-[95%] mx-auto mb-10 relative">
              <div className="bg-[#f0ebff] rounded-xl p-6 text-[#7a6edc] text-lg shadow flex items-center gap-4">
                <span className="font-bold">Legal Terms:</span>
                <span className="underline cursor-pointer" onClick={() => setDefinitionTerm('Title IX')}>Title IX</span>
                <span className="underline cursor-pointer" onClick={() => setDefinitionTerm('Mandated Reporter')}>Mandated Reporter</span>
              </div>
              {definitionTerm && (
                <div className="absolute left-1/2 top-24 -translate-x-1/2 z-50 bg-white border-2 border-[#b7a4f9] rounded-2xl shadow-xl p-8 w-full max-w-lg flex flex-col items-center animate-fade-in">
                  <div className="w-full flex justify-between items-start mb-4">
                    <h4 className="text-2xl font-bold text-[#7a6edc]">{definitionTerm}</h4>
                    <button 
                      className="text-gray-500 hover:text-gray-700 transition p-1"
                      onClick={() => setDefinitionTerm(null)}
                    >
                      <FiX className="w-6 h-6" />
                    </button>
                  </div>
                  <p className="text-lg text-gray-700 mb-6 text-center">{definitions[definitionTerm]?.definition}</p>
                </div>
              )}
            </div>
          </>
        );

      case 'Visiting a Hospital or Clinic':
        return (
          <>
            {/* Medical Resources */}
            <div className="bg-gradient-to-br from-[#f0ebff] to-[#e6f9f0] rounded-2xl shadow p-10 max-w-[95%] mx-auto mb-10">
              <div className="bg-white/90 rounded-xl shadow p-8">
                <h3 className="text-2xl font-bold text-[#7a6edc] mb-4 flex items-center gap-2">
                  <FiPlusSquare className="w-6 h-6" />
                  Medical Care Resources
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-[#f0ebff] rounded-xl p-6">
                    <h4 className="font-bold text-[#7a6edc] mb-3">Emergency Care</h4>
                    <ul className="space-y-2 text-gray-700">
                      <li>• 24/7 Emergency Rooms</li>
                      <li>• Sexual Assault Nurse Examiners</li>
                      <li>• Crisis Counseling</li>
                    </ul>
                  </div>
                  <div className="bg-[#e6f9f0] rounded-xl p-6">
                    <h4 className="font-bold text-[#7a6edc] mb-3">Your Rights</h4>
                    <ul className="space-y-2 text-gray-700">
                      <li>• No insurance required</li>
                      <li>• Support person allowed</li>
                      <li>• Right to refuse any procedure</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Medical Notes */}
            <div className="bg-white/90 rounded-2xl shadow p-10 max-w-[95%] mx-auto mb-10">
              <div className="bg-white/90 rounded-xl shadow p-8">
                <h3 className="text-2xl font-bold text-[#7a6edc] mb-4 flex items-center gap-2">
                  <FiEdit className="w-6 h-6" />
                  Medical Visit Notes
                </h3>
                <textarea
                  className="w-full min-h-[120px] border border-[#b7a4f9] rounded-xl p-4 text-lg mb-4"
                  placeholder="Document symptoms, questions for doctors, medications prescribed..."
                  value={note}
                  onChange={e => setNote(e.target.value)}
                />
                <div className="flex gap-4">
                  <button
                    className="bg-[#e6f9f0] text-[#7a6edc] px-6 py-2 rounded font-bold shadow hover:bg-[#d1f5e0] transition flex items-center gap-2"
                    onClick={() => {
                      const blob = new Blob([note], { type: 'text/plain' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = 'medical-notes.txt';
                      a.click();
                      URL.revokeObjectURL(url);
                    }}
                    disabled={!note.trim()}
                  >
                    <FiDownload className="w-4 h-4" />
                    Save Medical Notes
                  </button>
                  <button
                    className="bg-[#f0ebff] text-[#7a6edc] px-6 py-2 rounded font-bold shadow flex items-center gap-2"
                    onClick={() => setNote('')}
                    disabled={!note.trim()}
                  >
                    <FiTrash2 className="w-4 h-4" />
                    Clear
                  </button>
                </div>
              </div>
            </div>
          </>
        );

      case 'Immigration Concerns':
        return (
          <>
            {/* Immigration Resources */}
            <div className="bg-white/90 rounded-2xl shadow p-10 max-w-[95%] mx-auto mb-10">
              <div className="bg-white/90 rounded-xl shadow p-8">
                <h3 className="text-2xl font-bold text-[#7a6edc] mb-4 flex items-center gap-2">
                  <FiGlobe className="w-6 h-6" />
                  Immigration Legal Resources
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-[#f0ebff] rounded-xl p-6">
                    <h4 className="font-bold text-[#7a6edc] mb-3">Visa Options</h4>
                    <ul className="space-y-2 text-gray-700">
                      <li>• U-Visa for crime victims</li>
                      <li>• T-Visa for trafficking</li>
                      <li>• VAWA for domestic violence</li>
                    </ul>
                  </div>
                  <div className="bg-[#e6f9f0] rounded-xl p-6">
                    <h4 className="font-bold text-[#7a6edc] mb-3">Legal Help</h4>
                    <ul className="space-y-2 text-gray-700">
                      <li>• Free legal consultations</li>
                      <li>• Immigration attorneys</li>
                      <li>• Victim advocate services</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Document Tracker */}
            <div className="bg-gradient-to-r from-[#e6f9f0] to-[#f0ebff] rounded-2xl shadow p-10 max-w-[95%] mx-auto mb-10">
              <div className="bg-white/90 rounded-xl shadow p-8">
                <h3 className="text-2xl font-bold text-[#7a6edc] mb-4 flex items-center gap-2">
                  <FiFileText className="w-6 h-6" />
                  Document Tracker
                </h3>
                <textarea
                  className="w-full min-h-[120px] border border-[#b7a4f9] rounded-xl p-4 text-lg mb-4"
                  placeholder="Track important documents, deadlines, attorney contacts, case numbers..."
                  value={note}
                  onChange={e => setNote(e.target.value)}
                />
                <div className="flex gap-4">
                  <button
                    className="bg-[#e6f9f0] text-[#7a6edc] px-6 py-2 rounded font-bold shadow hover:bg-[#d1f5e0] transition flex items-center gap-2"
                    onClick={() => {
                      const blob = new Blob([note], { type: 'text/plain' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = 'immigration-documents.txt';
                      a.click();
                      URL.revokeObjectURL(url);
                    }}
                    disabled={!note.trim()}
                  >
                    <FiDownload className="w-4 h-4" />
                    Save Document List
                  </button>
                  <button
                    className="bg-[#f0ebff] text-[#7a6edc] px-6 py-2 rounded font-bold shadow flex items-center gap-2"
                    onClick={() => setNote('')}
                    disabled={!note.trim()}
                  >
                    <FiTrash2 className="w-4 h-4" />
                    Clear
                  </button>
                </div>
              </div>
            </div>
          </>
        );

      case 'Campus Title IX':
        return (
          <>
            {/* Campus Resources */}
            <div className="bg-gradient-to-r from-[#e6f9f0] to-[#f0ebff] rounded-2xl shadow p-10 max-w-[95%] mx-auto mb-10">
              <div className="bg-white/90 rounded-xl shadow p-8">
                <h3 className="text-2xl font-bold text-[#7a6edc] mb-4 flex items-center gap-2">
                  <FiBookOpen className="w-6 h-6" />
                  Campus Resources
                </h3>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-[#f0ebff] rounded-xl p-6 text-center">
                    <FiShield className="w-8 h-8 text-[#7a6edc] mx-auto mb-3" />
                    <h4 className="font-bold text-[#7a6edc] mb-2">Title IX Office</h4>
                    <p className="text-sm text-gray-600">File complaints</p>
                  </div>
                  <div className="bg-[#e6f9f0] rounded-xl p-6 text-center">
                    <FiUserCheck className="w-8 h-8 text-[#7a6edc] mx-auto mb-3" />
                    <h4 className="font-bold text-[#7a6edc] mb-2">Student Services</h4>
                    <p className="text-sm text-gray-600">Support & accommodations</p>
                  </div>
                  <div className="bg-[#f0ebff] rounded-xl p-6 text-center">
                    <FiActivity className="w-8 h-8 text-[#7a6edc] mx-auto mb-3" />
                    <h4 className="font-bold text-[#7a6edc] mb-2">Campus Security</h4>
                    <p className="text-sm text-gray-600">Safety measures</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Definitions */}
            <div className="bg-white/90 rounded-2xl shadow p-10 max-w-[95%] mx-auto mb-10 relative">
              <div className="bg-[#f0ebff] rounded-xl p-6 text-[#7a6edc] text-lg shadow flex items-center gap-4">
                <span className="font-bold">Campus Terms:</span>
                <span className="underline cursor-pointer" onClick={() => setDefinitionTerm('Title IX')}>Title IX</span>
                <span className="underline cursor-pointer" onClick={() => setDefinitionTerm('Mandated Reporter')}>Mandated Reporter</span>
              </div>
              {definitionTerm && (
                <div className="absolute left-1/2 top-24 -translate-x-1/2 z-50 bg-white border-2 border-[#b7a4f9] rounded-2xl shadow-xl p-8 w-full max-w-lg flex flex-col items-center animate-fade-in">
                  <div className="w-full flex justify-between items-start mb-4">
                    <h4 className="text-2xl font-bold text-[#7a6edc]">{definitionTerm}</h4>
                    <button 
                      className="text-gray-500 hover:text-gray-700 transition p-1"
                      onClick={() => setDefinitionTerm(null)}
                    >
                      <FiX className="w-6 h-6" />
                    </button>
                  </div>
                  <p className="text-lg text-gray-700 mb-6 text-center">{definitions[definitionTerm]?.definition}</p>
                </div>
              )}
            </div>
          </>
        );

      case "I'm not sure yet (general rights)":
        return (
          <>
            {/* Support Resources */}
            <div className="bg-white/90 rounded-2xl shadow p-10 max-w-[95%] mx-auto mb-10">
              <div className="bg-white/90 rounded-xl shadow p-8">
                <h3 className="text-2xl font-bold text-[#7a6edc] mb-4 flex items-center gap-2">
                  <FiHeart className="w-6 h-6" />
                  Support & Resources
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-[#f0ebff] rounded-xl p-6">
                    <h4 className="font-bold text-[#7a6edc] mb-3">Crisis Support</h4>
                    <ul className="space-y-2 text-gray-700">
                      <li>• 24/7 Crisis Hotlines</li>
                      <li>• Online Chat Support</li>
                      <li>• Emergency Services</li>
                    </ul>
                  </div>
                  <div className="bg-[#e6f9f0] rounded-xl p-6">
                    <h4 className="font-bold text-[#7a6edc] mb-3">Take Your Time</h4>
                    <ul className="space-y-2 text-gray-700">
                      <li>• No pressure to decide</li>
                      <li>• Support available anytime</li>
                      <li>• Your pace, your choice</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Personal Reflection */}
            <div className="bg-gradient-to-r from-[#f0ebff] to-[#e6f9f0] rounded-2xl shadow p-10 max-w-[95%] mx-auto mb-10">
              <div className="bg-white/90 rounded-xl shadow p-8">
                <h3 className="text-2xl font-bold text-[#7a6edc] mb-4 flex items-center gap-2">
                  <FiEdit className="w-6 h-6" />
                  Personal Reflection Space
                </h3>
                <textarea
                  className="w-full min-h-[120px] border border-[#b7a4f9] rounded-xl p-4 text-lg mb-4"
                  placeholder="Write your thoughts, feelings, questions... This is just for you."
                  value={note}
                  onChange={e => setNote(e.target.value)}
                />
                <div className="flex gap-4">
                  <button
                    className="bg-[#e6f9f0] text-[#7a6edc] px-6 py-2 rounded font-bold shadow hover:bg-[#d1f5e0] transition flex items-center gap-2"
                    onClick={() => {
                      const blob = new Blob([note], { type: 'text/plain' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = 'personal-reflection.txt';
                      a.click();
                      URL.revokeObjectURL(url);
                    }}
                    disabled={!note.trim()}
                  >
                    <FiDownload className="w-4 h-4" />
                    Save Reflection
                  </button>
                  <button
                    className="bg-[#f0ebff] text-[#7a6edc] px-6 py-2 rounded font-bold shadow flex items-center gap-2"
                    onClick={() => setNote('')}
                    disabled={!note.trim()}
                  >
                    <FiTrash2 className="w-4 h-4" />
                    Clear
                  </button>
                </div>
              </div>
            </div>
          </>
        );

      default:
        return null;
    }
  };

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Handle browser back button and history management
  useEffect(() => {
    const handlePopState = () => {
      // If we're in a situation, go back to situation selection
      if (selectedSituation) {
        setSelectedSituation(null);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [selectedSituation]);

  // Add browser history when situation changes
  useEffect(() => {
    if (selectedSituation) {
      // Push a new state when entering a situation
      window.history.pushState({ situation: selectedSituation }, '', `/rights-navigator?${selectedSituation}`);
    }
  }, [selectedSituation]);

  // Load saved flows from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('rightsNavigatorSavedFlows');
    if (saved) {
      setSavedFlows(JSON.parse(saved));
    }
  }, []);

  // Save a flow to localStorage
  const handleSaveFlow = () => {
    if (!rightsSummary || !selectedSituation) return;
    
    // Check if already bookmarked
    const alreadyBookmarked = savedFlows.some(flow => flow.situation === selectedSituation);
    if (alreadyBookmarked) {
      setNotificationMessage(`"${selectedSituation}" is already bookmarked!`);
      setShowNotification(true);
      setTimeout(() => setShowNotification(false), 3000);
      return;
    }
    
    const newFlow = { situation: selectedSituation, summary: rightsSummary };
    const updated = [...savedFlows, newFlow];
    setSavedFlows(updated);
    localStorage.setItem('rightsNavigatorSavedFlows', JSON.stringify(updated));
    
    // Show notification
    setNotificationMessage(`"${selectedSituation}" rights flow bookmarked!`);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  // Remove a saved flow
  const handleRemoveFlow = (idx: number) => {
    const updated = savedFlows.filter((_, i) => i !== idx);
    setSavedFlows(updated);
    localStorage.setItem('rightsNavigatorSavedFlows', JSON.stringify(updated));
  };

  // Audio functionality
  const speakText = (text: string, startFromIndex: number = 0) => {
    // Stop any currently playing audio
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }

    if ('speechSynthesis' in window) {
      // If we're resuming from a pause, use the remaining text
      const textToSpeak = startFromIndex > 0 ? text.substring(startFromIndex) : text;
      
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      
      // Configure speech settings
      utterance.rate = audioRate;
      utterance.pitch = 1.0;
      utterance.volume = 1.0;
      
      // Try to find a good voice
      const voices = window.speechSynthesis.getVoices();
      const preferredVoice = voices.find(voice => 
        voice.lang.includes('en') && voice.name.includes('Female')
      ) || voices.find(voice => voice.lang.includes('en')) || voices[0];
      
      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }

      // Event handlers
      utterance.onstart = () => {
        console.log('Audio started playing from position:', startFromIndex);
        setIsPlayingAudio(true);
        setIsPaused(false);
        setCurrentAudioText(text);
        setCurrentUtterance(utterance);
        setAudioStartTime(Date.now());
        setPausedAt(0);
        setCurrentText(text);
        setPausedText('');
      };

      utterance.onend = () => {
        console.log('Audio finished playing');
        setIsPlayingAudio(false);
        setIsPaused(false);
        setCurrentAudioText('');
        setCurrentUtterance(null);
        setAudioStartTime(0);
        setPausedAt(0);
        setCurrentText('');
        setPausedText('');
      };

      utterance.onerror = () => {
        setIsPlayingAudio(false);
        setIsPaused(false);
        setCurrentAudioText('');
        setCurrentUtterance(null);
        setAudioStartTime(0);
        setPausedAt(0);
        setCurrentText('');
        setPausedText('');
      };

      // Speak the text
      window.speechSynthesis.speak(utterance);
    } else {
      alert('Text-to-speech is not supported in your browser. Please try a different browser.');
    }
  };

  const pauseAudio = () => {
    if (window.speechSynthesis && isPlayingAudio) {
      // Calculate how much time has passed since audio started
      const elapsedTime = Date.now() - audioStartTime;
      const estimatedWordsPerMinute = 150; // Average speaking rate
      const estimatedWordsPerSecond = estimatedWordsPerMinute / 60;
      const estimatedWordsSpoken = Math.floor(elapsedTime / 1000 * estimatedWordsPerSecond);
      
      // Estimate the character position based on words spoken
      const words = currentText.split(' ');
      const estimatedCharPosition = words.slice(0, estimatedWordsSpoken).join(' ').length + estimatedWordsSpoken;
      
      console.log('Pausing at estimated position:', estimatedCharPosition, 'of', currentText.length);
      
      // Stop the current audio
      stopAudio();
      
      // Store the paused position and text
      setPausedAt(estimatedCharPosition);
      setPausedText(currentText);
      setIsPaused(true);
    }
  };

  const resumeAudio = () => {
    if (isPaused && pausedText && pausedAt > 0) {
      console.log('Resuming from position:', pausedAt);
      setIsPaused(false);
      speakText(pausedText, pausedAt);
    }
  };

  const stopAudio = () => {
    if (window.speechSynthesis) {
      console.log('Audio stopped');
      window.speechSynthesis.cancel();
      setIsPlayingAudio(false);
      setIsPaused(false);
      setCurrentAudioText('');
      setCurrentUtterance(null);
      setAudioStartTime(0);
      setPausedAt(0);
      setCurrentText('');
      setPausedText('');
    }
  };

  const changeSpeed = (newRate: number) => {
    setAudioRate(newRate);
    if (isPlayingAudio && currentUtterance) {
      // Stop current and restart with new rate
      stopAudio();
      setTimeout(() => speakText(currentAudioText), 100);
    }
  };

  return (
    <div
      className="min-h-screen relative font-serif text-[#3a3a3a] overflow-y-auto"
      style={{ backgroundColor: "#f9f7ff" }}
    >
      {/* Header */}
      <div className="w-full sticky top-0 z-50 backdrop-blur-md bg-[#ffffff]/90 shadow-sm">
        <nav className="w-full max-w-[1600px] mx-auto flex items-center justify-between px-24 py-6">
          <div className="flex items-center space-x-8">
            {[
              { label: "Home", route: "/" },
              { label: "Knowledge Hub", route: "/knowledge-hub" },
              { label: "Support Hub", route: "/support-hub" },
              { label: "Contact", route: "/contact" },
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

      <main className="py-20 px-6 max-w-screen-2xl mx-auto">
        {/* Title & Subtitle */}
        <section className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-[#8f81d6] mb-6">
            Rights Navigator Tool
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Explore your rights in different situations with step-by-step guidance. You are not alone, and you are not obligated to take action unless you're ready.
          </p>
        </section>

        {/* Disclaimer Banner */}
        <div className="bg-red-50 border border-red-200 rounded-2xl shadow p-8 max-w-4xl mx-auto mb-12 flex flex-col items-center text-center">
          <FiShield className="text-4xl text-red-500 mb-4" />
          <h2 className="text-2xl font-bold text-red-700 mb-2">Important Disclaimer</h2>
          <p className="text-lg text-red-600 font-semibold">
            This tool provides general information only. It is not legal advice and should not replace consultation with qualified legal professionals.
          </p>
        </div>

        

        {/* Situation Selector */}
        {!selectedSituation && (
          <div className="bg-white/90 rounded-2xl shadow p-10 max-w-[95%] mx-auto mb-10">
            <h2 className="text-3xl font-bold text-[#7a6edc] mb-8 text-center flex items-center gap-2">
              <FiNavigation className="text-3xl" />
              What situation are you navigating?
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
              {situations.map((s) => (
                <div key={s.label} className="relative group">
                  <button
                    className="bg-white/70 rounded-xl p-10 flex flex-col items-center gap-4 border border-[#e6e6f7] hover:border-[#b7a4f9] hover:shadow-lg transition text-xl font-semibold text-[#7a6edc] focus:outline-none hover:bg-[#f9f7ff] hover:scale-[1.03] w-full"
                    onClick={() => {
                      setSelectedSituation(s.label);
                      // Replace the current history state when selecting a situation
                      window.history.replaceState({ situation: s.label }, '', `/rights-navigator?${s.label}`);
                    }}
                    style={{ minHeight: 170 }}
                  >
                    {s.icon}
                    <span className="text-lg font-semibold text-[#7a6edc]">{s.label}</span>
                  </button>
                  
                  {/* Bookmark button that appears on hover */}
                  <button
                    className="absolute -top-3 -right-3 bg-[#b7a4f9] text-white p-2 rounded-full shadow-lg hover:bg-[#a290ee] transition opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100"
                    onClick={(e) => {
                      e.stopPropagation();
                      
                      // Check if already bookmarked
                      const alreadyBookmarked = savedFlows.some(flow => flow.situation === s.label);
                      if (alreadyBookmarked) {
                        setNotificationMessage(`"${s.label}" is already bookmarked!`);
                        setShowNotification(true);
                        setTimeout(() => setShowNotification(false), 3000);
                        return;
                      }
                      
                      const newFlow = { situation: s.label, summary: `Bookmarked: ${s.label}` };
                      const updated = [...savedFlows, newFlow];
                      setSavedFlows(updated);
                      localStorage.setItem('rightsNavigatorSavedFlows', JSON.stringify(updated));
                      
                      // Show notification
                      setNotificationMessage(`"${s.label}" bookmarked!`);
                      setShowNotification(true);
                      setTimeout(() => setShowNotification(false), 3000);
                      
                      // Show success feedback - just change icon
                      const button = e.currentTarget;
                      const originalIcon = button.innerHTML;
                      button.innerHTML = '<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path></svg>';
                      button.classList.remove('bg-[#b7a4f9]', 'hover:bg-[#a290ee]');
                      button.classList.add('bg-green-500', 'hover:bg-green-600');
                      
                      // Reset after 2 seconds
                      setTimeout(() => {
                        button.innerHTML = originalIcon;
                        button.classList.remove('bg-green-500', 'hover:bg-green-600');
                        button.classList.add('bg-[#b7a4f9]', 'hover:bg-[#a290ee]');
                      }, 2000);
                    }}
                    title="Bookmark this situation"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"></path>
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
        <div className="w-full border-b border-[#e6e6f7] mb-12"></div>



        {/* Render different sections based on selected situation */}
        {renderSituationSpecificSections()}

        {/* Printable Rights Summary */}
        {rightsSummary && (
          <div className="bg-white/90 rounded-2xl shadow p-10 max-w-[95%] mx-auto mb-10">
            <div className="bg-white/90 rounded-xl shadow p-8 flex flex-col md:flex-row gap-8 items-center justify-between">
              <div className="w-full">
                <h3 className="text-2xl font-bold text-[#7a6edc] mb-2">Printable Rights Summary</h3>
                <p className="text-gray-700 mb-2">Export your personalized rights summary as a PDF or copy to clipboard.</p>
                <pre className="bg-[#f0ebff] rounded-xl p-4 text-[#7a6edc] text-lg whitespace-pre-wrap mb-4 w-full">{rightsSummary}</pre>
                <div className="flex gap-4 mb-2">
                  <button
                    className="bg-[#b7a4f9] text-white px-6 py-2 rounded font-bold shadow hover:bg-[#a290ee] transition flex items-center gap-2"
                    onClick={() => {
                      const doc = new jsPDF();
                      doc.setFontSize(14);
                      doc.text(rightsSummary, 10, 20, { maxWidth: 180 });
                      doc.save('rights-summary.pdf');
                    }}
                  >
                    <FiDownload className="w-4 h-4" />
                    Download PDF
                  </button>
                  <button
                    className="bg-[#e6f9f0] text-[#7a6edc] px-6 py-2 rounded font-bold shadow hover:bg-[#d1f5e0] transition flex items-center gap-2"
                    onClick={() => {
                      navigator.clipboard.writeText(rightsSummary);
                    }}
                  >
                    <FiCopy className="w-4 h-4" />
                    Copy
                  </button>
                  <button
                    className={`px-6 py-2 rounded font-bold shadow transition flex items-center gap-2 ${
                      isPlayingAudio && currentAudioText === rightsSummary
                        ? 'bg-[#7a6edc] text-white hover:bg-[#6f61c0]'
                        : 'bg-[#e6f9f0] text-[#7a6edc] hover:bg-[#d1f5e0]'
                    }`}
                    onClick={() => {
                      console.log('Rights summary audio button clicked:', { isPlayingAudio, isPaused, currentAudioText });
                      if (isPlayingAudio && currentAudioText === rightsSummary) {
                        if (isPaused) {
                          console.log('Resuming rights summary audio');
                          resumeAudio();
                        } else {
                          console.log('Pausing rights summary audio');
                          pauseAudio();
                        }
                      } else {
                        console.log('Starting rights summary audio');
                        speakText(rightsSummary);
                      }
                    }}
                  >
                    {isPlayingAudio && currentAudioText === rightsSummary ? (
                      isPaused ? (
                        <>
                          <FiPlay className="w-4 h-4" />
                          Resume
                        </>
                      ) : (
                        <>
                          <FiPause className="w-4 h-4" />
                          Pause
                        </>
                      )
                    ) : (
                      <>
                        <FiPlay className="w-4 h-4" />
                        Listen
                      </>
                    )}
                  </button>
                </div>
                <div className="flex gap-4 mt-2">
                  <button className="bg-[#f0ebff] text-[#7a6edc] px-4 py-2 rounded font-bold shadow flex items-center gap-2">
                    <FiUserCheck className="w-4 h-4" />
                    Just for Me
                  </button>
                  <button className="bg-[#f0ebff] text-[#7a6edc] px-4 py-2 rounded font-bold shadow flex items-center gap-2">
                    <FiShield className="w-4 h-4" />
                    To Share with Advocate
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Anonymous Note-Taking */}
        {/* This section is now rendered inside renderSituationSpecificSections */}





        {/* Localization Panel */}
        <div className="bg-white/90 rounded-2xl shadow p-10 max-w-[95%] mx-auto mb-10">
          <div className="bg-white/90 rounded-xl shadow p-8 flex flex-col gap-4">
            <h3 className="text-2xl font-bold text-[#7a6edc] mb-4 flex items-center gap-2"><FiHelpCircle /> Localization</h3>
                            <label htmlFor="region-select" className="text-lg font-semibold mb-2">Select your state or region for specific legal information:</label>
                                      <select
                            id="region-select"
                            className="border border-[#b7a4f9] rounded-xl p-3 text-lg max-w-xs"
                            value={region}
                            onChange={e => setRegion(e.target.value)}
                          >
                            <option value="Default">Default (U.S. General)</option>
                            <option value="Alabama">Alabama</option>
                            <option value="Alaska">Alaska</option>
                            <option value="Arizona">Arizona</option>
                            <option value="Arkansas">Arkansas</option>
                            <option value="California">California</option>
                            <option value="Colorado">Colorado</option>
                            <option value="Connecticut">Connecticut</option>
                            <option value="Delaware">Delaware</option>
                            <option value="Florida">Florida</option>
                            <option value="Georgia">Georgia</option>
                            <option value="Hawaii">Hawaii</option>
                            <option value="Idaho">Idaho</option>
                            <option value="Illinois">Illinois</option>
                            <option value="Indiana">Indiana</option>
                            <option value="Iowa">Iowa</option>
                            <option value="Kansas">Kansas</option>
                            <option value="Kentucky">Kentucky</option>
                            <option value="Louisiana">Louisiana</option>
                            <option value="Maine">Maine</option>
                            <option value="Maryland">Maryland</option>
                            <option value="Massachusetts">Massachusetts</option>
                            <option value="Michigan">Michigan</option>
                            <option value="Minnesota">Minnesota</option>
                            <option value="Mississippi">Mississippi</option>
                            <option value="Missouri">Missouri</option>
                            <option value="Montana">Montana</option>
                            <option value="Nebraska">Nebraska</option>
                            <option value="Nevada">Nevada</option>
                            <option value="New Hampshire">New Hampshire</option>
                            <option value="New Jersey">New Jersey</option>
                            <option value="New Mexico">New Mexico</option>
                            <option value="New York">New York</option>
                            <option value="North Carolina">North Carolina</option>
                            <option value="North Dakota">North Dakota</option>
                            <option value="Ohio">Ohio</option>
                            <option value="Oklahoma">Oklahoma</option>
                            <option value="Oregon">Oregon</option>
                            <option value="Pennsylvania">Pennsylvania</option>
                            <option value="Rhode Island">Rhode Island</option>
                            <option value="South Carolina">South Carolina</option>
                            <option value="South Dakota">South Dakota</option>
                            <option value="Tennessee">Tennessee</option>
                            <option value="Texas">Texas</option>
                            <option value="Utah">Utah</option>
                            <option value="Vermont">Vermont</option>
                            <option value="Virginia">Virginia</option>
                            <option value="Washington">Washington</option>
                            <option value="West Virginia">West Virginia</option>
                            <option value="Wisconsin">Wisconsin</option>
                            <option value="Wyoming">Wyoming</option>
                            <option value="Other">Other/International</option>
                            <option value="Campus">My Campus</option>
                          </select>
            <div className="bg-[#f0ebff] rounded-xl p-6 text-[#7a6edc] text-lg shadow mt-2">
              <span className="font-bold text-xl mb-3 block">Current Region: {region}</span>
              
              {region === 'Default' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Federal Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        The United States provides comprehensive legal protections for survivors of sexual assault and harassment through multiple federal laws and regulations. These protections are designed to ensure your safety, dignity, and access to justice regardless of where you live in the country.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        Federal laws establish minimum standards that all states must follow, while many states provide additional protections beyond these federal requirements. Understanding your federal rights is crucial as they form the foundation of your legal protections and can be enforced through federal agencies and courts.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Title IX - Educational Rights</h4>
                    <p className="text-sm leading-relaxed">
                      Title IX of the Education Amendments of 1972 is a comprehensive federal law that prohibits sex discrimination in any educational program or activity receiving federal funding. This includes virtually all public schools, colleges, and universities, as well as many private institutions.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under Title IX, you have the right to an educational environment free from sexual harassment and assault. Schools must take immediate action to address reports of sexual misconduct, provide supportive measures (like schedule changes, counseling, or academic accommodations), and conduct thorough investigations. Schools cannot retaliate against you for reporting, and you have the right to appeal decisions.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Title IX also requires schools to have a designated Title IX coordinator, publish their policies, and provide training to students and staff. If a school fails to respond appropriately, you can file a complaint with the U.S. Department of Education's Office for Civil Rights.
                    </p>
                    <a href="https://www2.ed.gov/about/offices/list/ocr/docs/tix_dis.html" target="_blank" className="text-blue-600 underline hover:text-blue-800 text-sm">→ Official Title IX Information & Filing Complaints</a>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Title VII - Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Title VII of the Civil Rights Act of 1964 prohibits employment discrimination based on sex, including sexual harassment and assault in the workplace. This law applies to employers with 15 or more employees, including private companies, state and local governments, and educational institutions.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under Title VII, you have the right to work in an environment free from sexual harassment. This includes protection from unwanted sexual advances, requests for sexual favors, and other verbal or physical conduct of a sexual nature that creates a hostile work environment or affects employment decisions.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to prevent and address sexual harassment. They must have clear policies, provide training, investigate complaints promptly, and take appropriate corrective action. You cannot be fired, demoted, or otherwise retaliated against for reporting harassment or participating in an investigation.
                    </p>
                    <a href="https://www.eeoc.gov/statutes/title-vii-civil-rights-act-1964" target="_blank" className="text-blue-600 underline hover:text-blue-800 text-sm">→ EEOC Title VII Information & Filing Charges</a>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Clery Act - Campus Safety & Transparency</h4>
                    <p className="text-sm leading-relaxed">
                      The Jeanne Clery Disclosure of Campus Security Policy and Campus Crime Statistics Act (Clery Act) requires colleges and universities to disclose information about campus crime and security policies. This law ensures transparency and helps students make informed decisions about their safety.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the Clery Act, schools must publish annual security reports with crime statistics, maintain a public crime log, provide timely warnings about threats to campus safety, and establish emergency notification systems. They must also have policies for handling reports of sexual assault, domestic violence, dating violence, and stalking.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Clery Act also establishes specific rights for survivors, including the right to be informed of available counseling and support services, the right to have a support person present during disciplinary proceedings, and the right to be notified of the outcome of disciplinary proceedings.
                    </p>
                    <a href="https://www.clerycenter.org/policy-resources/the-clery-act/" target="_blank" className="text-blue-600 underline hover:text-blue-800 text-sm">→ Clery Center Resources & Compliance Information</a>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">VAWA - Violence Against Women Act</h4>
                    <p className="text-sm leading-relaxed">
                      The Violence Against Women Act (VAWA) is a comprehensive federal law that provides funding and resources to address domestic violence, sexual assault, dating violence, and stalking. VAWA has been reauthorized multiple times, most recently in 2022, to expand protections and services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      VAWA funds victim services programs, law enforcement training, prevention programs, and legal assistance. It also includes specific provisions for campus safety, requiring schools to have policies addressing sexual assault, domestic violence, dating violence, and stalking, and to provide prevention and awareness programs.
                    </p>
                    <p className="text-sm leading-relaxed">
                      VAWA also includes provisions for immigrant survivors, allowing them to self-petition for legal status and access services regardless of their immigration status. The law also provides funding for tribal governments to address violence against Native American women.
                    </p>
                    <a href="https://www.justice.gov/ovw/violence-against-women-act" target="_blank" className="text-blue-600 underline hover:text-blue-800 text-sm">→ Department of Justice VAWA Information & Resources</a>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional Federal Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Beyond these major laws, federal protections also include the Family and Medical Leave Act (FMLA), which may provide job protection for time off related to medical care or counseling after an assault. The Americans with Disabilities Act (ADA) may provide accommodations if you experience ongoing physical or mental health effects.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Federal laws also protect your privacy rights. The Health Insurance Portability and Accountability Act (HIPAA) protects your medical information, while the Family Educational Rights and Privacy Act (FERPA) protects your educational records. These laws ensure that your personal information remains confidential unless you choose to share it.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that these federal protections are minimum standards. Many states provide additional rights and protections beyond what federal law requires. It's important to understand both your federal and state rights to ensure you have the fullest protection available under the law.
                    </p>
                  </div>
                </div>
              )}
              
              {region === 'California' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">California Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        California is recognized as having some of the most comprehensive and progressive protections for survivors of sexual assault and harassment in the United States. The state has enacted numerous laws that go beyond federal requirements to provide enhanced rights, stronger enforcement mechanisms, and more extensive victim services.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        California's legal framework includes constitutional protections, comprehensive anti-discrimination laws, enhanced campus safety requirements, and extensive victim rights statutes. These protections are designed to ensure that survivors have access to justice, support services, and legal remedies regardless of their background or circumstances.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">FEHA - Fair Employment and Housing Act</h4>
                    <p className="text-sm leading-relaxed">
                      The California Fair Employment and Housing Act (FEHA) provides some of the strongest workplace protections in the nation. Unlike federal Title VII, which only applies to employers with 15 or more employees, FEHA applies to employers with 5 or more employees, covering significantly more workers.
                    </p>
                    <p className="text-sm leading-relaxed">
                      FEHA prohibits sexual harassment in all forms, including quid pro quo harassment (where employment benefits are conditioned on sexual favors) and hostile work environment harassment. The law also protects against retaliation for reporting harassment, participating in investigations, or opposing discriminatory practices.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under FEHA, employers have a mandatory duty to take reasonable steps to prevent and correct harassment. This includes providing mandatory sexual harassment prevention training to all employees and supervisors. Employers can be held liable for harassment by supervisors, co-workers, or even non-employees if they fail to take appropriate action.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Department of Fair Employment and Housing (DFEH) enforces FEHA and provides free investigation services. You can file a complaint with DFEH within one year of the harassment, and they will investigate at no cost to you. DFEH can also file lawsuits on your behalf and seek damages, including emotional distress damages.
                    </p>
                    <a href="https://www.dfeh.ca.gov/" target="_blank" className="text-blue-600 underline hover:text-blue-800 text-sm">→ California Department of Fair Employment and Housing</a>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Campus Safety Laws - SB 493 & Beyond</h4>
                    <p className="text-sm leading-relaxed">
                      California has enacted comprehensive campus safety laws that go far beyond federal requirements. Senate Bill 493, along with other legislation, establishes detailed requirements for how colleges and universities must address sexual assault and harassment on campus.
                    </p>
                    <p className="text-sm leading-relaxed">
                      SB 493 requires all California colleges and universities to adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include detailed procedures for reporting, investigating, and adjudicating complaints, as well as providing support services to survivors.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The law also requires schools to provide mandatory prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      California also requires schools to enter into memoranda of understanding with local law enforcement agencies to ensure coordinated responses to campus sexual assault. Schools must also provide survivors with information about their right to report to law enforcement and their right to decline to report.
                    </p>
                    <a href="https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=201920200SB493" target="_blank" className="text-blue-600 underline hover:text-blue-800 text-sm">→ Senate Bill 493 Full Text & Legislative History</a>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">California Constitution - Victim Rights</h4>
                    <p className="text-sm leading-relaxed">
                      The California Constitution includes specific provisions guaranteeing rights for crime victims, including survivors of sexual assault. Article I, Section 28, known as "Marsy's Law," establishes comprehensive victim rights that are constitutionally protected.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the California Constitution, you have the right to be treated with fairness and respect for your privacy and dignity throughout the criminal justice process. You have the right to be reasonably protected from the defendant and persons acting on behalf of the defendant, and to be notified of all court proceedings.
                    </p>
                    <p className="text-sm leading-relaxed">
                      You also have the right to be present at all court proceedings, to be heard at sentencing and parole hearings, to receive restitution from the defendant, and to be informed of your rights. The constitution also guarantees your right to privacy, including protection from having your address or telephone number disclosed without your consent.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The California Attorney General's Office provides extensive victim services to help you understand and exercise these rights. They offer assistance with victim compensation, help with navigating the criminal justice system, and provide information about available resources and support services.
                    </p>
                    <a href="https://oag.ca.gov/victimservices" target="_blank" className="text-blue-600 underline hover:text-blue-800 text-sm">→ California Attorney General Victim Services</a>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Rape Shield Laws & Evidence Protections</h4>
                    <p className="text-sm leading-relaxed">
                      California has strong rape shield laws that protect survivors from having their sexual history used against them in court. These laws are designed to prevent the defense from using irrelevant information about your past to discredit your testimony or character.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under California Evidence Code Section 1103, evidence of your sexual conduct with persons other than the defendant is generally inadmissible in sexual assault cases. This includes evidence about your sexual history, reputation, or character that might be used to suggest you consented to the assault or are not credible.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The law also protects your privacy by limiting when and how evidence about your sexual history can be introduced. Any such evidence must be relevant to the case and cannot be used simply to attack your character or credibility. The court must hold a hearing outside the presence of the jury to determine if such evidence is admissible.
                    </p>
                    <p className="text-sm leading-relaxed">
                      California also has laws protecting your medical and counseling records. These records are generally confidential and cannot be disclosed without your consent, except in very limited circumstances. This helps ensure that you can seek medical care and counseling without fear that your private information will be used against you.
                    </p>
                    <a href="https://www.courts.ca.gov/selfhelp-evidence.htm" target="_blank" className="text-blue-600 underline hover:text-blue-800 text-sm">→ California Courts Evidence Information</a>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional California Protections</h4>
                    <p className="text-sm leading-relaxed">
                      California provides numerous additional protections beyond these major laws. The state has specific laws protecting domestic workers, agricultural workers, and other vulnerable populations from sexual harassment. California also has strong anti-retaliation laws that protect you from being fired or otherwise punished for reporting harassment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The state provides extensive victim compensation through the California Victim Compensation Board, which can help pay for medical expenses, counseling, lost wages, and other costs related to the assault. California also has specific laws protecting your right to take time off work for medical appointments and court appearances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      California's legal aid organizations provide free or low-cost legal assistance to survivors, including help with restraining orders, family law matters, and employment discrimination cases. The state also has numerous rape crisis centers and domestic violence shelters that provide comprehensive support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that California's protections are among the strongest in the nation, but they are also complex. It's important to seek legal advice from an attorney who specializes in sexual assault and harassment cases to ensure you understand all your rights and options under California law.
                    </p>
                  </div>
                </div>
              )}
              
              {region === 'Texas' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Texas Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        Texas provides comprehensive protections for survivors of sexual assault and harassment through a combination of state laws, constitutional provisions, and dedicated victim services. The state has enacted specific legislation addressing campus safety, workplace harassment, and victim rights that complement federal protections.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        Texas law recognizes the unique challenges faced by survivors and provides enhanced protections in areas such as mandatory reporting requirements, victim compensation, and specialized support services. The state's legal framework is designed to ensure that survivors have access to justice, support, and resources throughout their recovery process.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Senate Bill 212 - Campus Safety & Reporting</h4>
                    <p className="text-sm leading-relaxed">
                      Senate Bill 212, enacted in 2019, establishes comprehensive mandatory reporting requirements for sexual harassment, sexual assault, dating violence, and stalking at Texas colleges and universities. This landmark legislation requires all employees of higher education institutions to report incidents of sexual misconduct to the institution's Title IX coordinator.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under SB 212, failure to report can result in termination of employment and potential criminal penalties. The law applies to all employees, including faculty, staff, and administrators, and requires reporting within 24 hours of learning about an incident. This ensures that institutions are aware of all incidents and can provide appropriate support and resources to survivors.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The law also requires institutions to provide training to all employees about their reporting obligations and to inform students about their rights and available resources. Institutions must have clear policies for handling reports, conducting investigations, and providing supportive measures to survivors.
                    </p>
                    <p className="text-sm leading-relaxed">
                      SB 212 also establishes specific requirements for how institutions must respond to reports, including providing survivors with information about their rights, available counseling and support services, and options for reporting to law enforcement. The law ensures that survivors are not pressured to report to law enforcement if they choose not to do so.
                    </p>
                    <a href="https://capitol.texas.gov/BillLookup/History.aspx?LegSess=86R&Bill=SB212" target="_blank" className="text-blue-600 underline hover:text-blue-800 text-sm">→ Senate Bill 212 Full Text & Legislative History</a>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Texas Labor Code - Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      The Texas Labor Code provides comprehensive protections against sexual harassment and discrimination in the workplace. These protections apply to all employers in Texas and establish clear standards for preventing and addressing workplace harassment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the Texas Labor Code, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment. The law protects both employees and job applicants from such conduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Texas Workforce Commission (TWC) enforces these protections and provides investigation services for complaints of workplace discrimination and harassment. You can file a complaint with TWC within 180 days of the harassment, and they will investigate at no cost to you. TWC can also provide mediation services to help resolve disputes.
                    </p>
                    <a href="https://www.twc.texas.gov/jobseekers/employment-discrimination" target="_blank" className="text-blue-600 underline hover:text-blue-800 text-sm">→ Texas Workforce Commission Employment Discrimination Information</a>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Texas Crime Victims' Rights Act</h4>
                    <p className="text-sm leading-relaxed">
                      The Texas Crime Victims' Rights Act establishes comprehensive rights for crime victims, including survivors of sexual assault. These rights are designed to ensure that victims are treated with dignity and respect throughout the criminal justice process and have access to the information and support they need.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under this law, you have the right to be informed of your rights as a victim, to be notified of all court proceedings, and to be present at those proceedings. You have the right to be heard at sentencing and parole hearings, and to receive information about the conviction, sentence, imprisonment, and release of the defendant.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The law also guarantees your right to be protected from the defendant and persons acting on behalf of the defendant, to receive restitution from the defendant, and to be informed of available victim services and compensation programs. You have the right to have your address and telephone number kept confidential unless disclosure is required by law.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Texas Department of Criminal Justice (TDCJ) provides comprehensive victim services to help you understand and exercise these rights. They offer assistance with victim notification, help with navigating the criminal justice system, and provide information about available resources and support services.
                    </p>
                    <a href="https://www.tdcj.texas.gov/divisions/vs/victim-services.html" target="_blank" className="text-blue-600 underline hover:text-blue-800 text-sm">→ Texas Department of Criminal Justice Victim Services</a>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Campus Carry & Safety Requirements</h4>
                    <p className="text-sm leading-relaxed">
                      Texas has specific laws governing campus safety and the carrying of weapons on college and university campuses. These laws are designed to balance the rights of individuals to carry weapons with the need to maintain safe learning environments.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under Texas law, licensed individuals may carry concealed handguns on college and university campuses, but institutions may establish reasonable rules and regulations regarding the carrying of weapons. These rules must be clearly posted and may include restrictions on carrying weapons in certain areas, such as laboratories, athletic events, or areas where children are present.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Institutions are required to provide training to campus police and security personnel about these laws and to establish clear procedures for responding to incidents involving weapons. They must also provide information to students and employees about campus safety policies and procedures.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The University of Texas System has established comprehensive policies regarding campus carry that serve as a model for other institutions. These policies include detailed requirements for training, signage, and incident response procedures.
                    </p>
                    <a href="https://www.utsystem.edu/policy/policies/campus-carry" target="_blank" className="text-blue-600 underline hover:text-blue-800 text-sm">→ University of Texas System Campus Carry Policy</a>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional Texas Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Texas provides numerous additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Texas Crime Victims' Compensation Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime. The program is administered by the Texas Attorney General's Office.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Texas also has specific laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that Texas law provides comprehensive protections, but navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under Texas law.
                    </p>
                  </div>
                </div>
              )}
              
              {region === 'New York' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">New York Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        New York State provides some of the most comprehensive and progressive protections for survivors of sexual assault and harassment in the United States. The state has enacted landmark legislation that serves as a model for other states, with extensive protections in employment, education, and the criminal justice system.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        New York's legal framework includes the nation's first comprehensive anti-sexual harassment law, extensive campus safety requirements, and robust victim services. The state's protections are designed to ensure that survivors have access to justice, support, and resources regardless of their background or circumstances.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">NY State Human Rights Law - Comprehensive Anti-Discrimination</h4>
                    <p className="text-sm leading-relaxed">
                      The New York State Human Rights Law (NYSHRL) provides some of the strongest anti-discrimination protections in the nation. This comprehensive law prohibits discrimination and harassment based on sex, sexual orientation, gender identity, and other protected characteristics in employment, housing, public accommodations, and education.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the NYSHRL, sexual harassment is defined broadly to include any unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that creates an intimidating, hostile, or offensive environment. The law applies to all employers in New York, regardless of size, and provides stronger protections than federal law.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The law also includes specific provisions protecting against retaliation for reporting harassment or participating in investigations. Employers have a mandatory duty to prevent and address harassment, including providing annual anti-harassment training to all employees and establishing clear complaint procedures.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The New York State Division of Human Rights (DHR) enforces the NYSHRL and provides free investigation services. You can file a complaint with DHR within one year of the harassment, and they will investigate at no cost to you. DHR can also file lawsuits on your behalf and seek damages, including emotional distress damages and punitive damages.
                    </p>
                    <a href="https://dhr.ny.gov/" target="_blank" className="text-blue-600 underline hover:text-blue-800 text-sm">→ New York State Division of Human Rights</a>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Enough is Enough - Campus Sexual Assault Prevention</h4>
                    <p className="text-sm leading-relaxed">
                      New York's "Enough is Enough" law, enacted in 2015, establishes comprehensive requirements for addressing sexual assault on college and university campuses. This landmark legislation was one of the first in the nation to establish detailed standards for campus sexual assault prevention and response.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The law requires all colleges and universities in New York to adopt uniform sexual assault prevention and response policies. These policies must include clear definitions of sexual assault, domestic violence, dating violence, and stalking, as well as detailed procedures for reporting, investigating, and adjudicating complaints.
                    </p>
                    <p className="text-sm leading-relaxed">
                      "Enough is Enough" also requires schools to provide comprehensive prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The law establishes specific rights for survivors, including the right to have a support person present during disciplinary proceedings, the right to be informed of the outcome of investigations, and the right to appeal decisions. Schools must also provide survivors with information about their right to report to law enforcement and their right to decline to report.
                    </p>
                    <a href="https://www.suny.edu/smarttrack/sexual-assault-prevention/" target="_blank" className="text-blue-600 underline hover:text-blue-800 text-sm">→ SUNY Sexual Assault Prevention & Response Resources</a>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">NY Crime Victims' Rights Act</h4>
                    <p className="text-sm leading-relaxed">
                      The New York Crime Victims' Rights Act establishes comprehensive rights for crime victims, including survivors of sexual assault. These rights are designed to ensure that victims are treated with dignity and respect throughout the criminal justice process and have access to the information and support they need.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under this law, you have the right to be informed of your rights as a victim, to be notified of all court proceedings, and to be present at those proceedings. You have the right to be heard at sentencing and parole hearings, and to receive information about the conviction, sentence, imprisonment, and release of the defendant.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The law also guarantees your right to be protected from the defendant and persons acting on behalf of the defendant, to receive restitution from the defendant, and to be informed of available victim services and compensation programs. You have the right to have your address and telephone number kept confidential unless disclosure is required by law.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The New York State Office of Victim Services (OVS) provides comprehensive victim services to help you understand and exercise these rights. They offer assistance with victim compensation, help with navigating the criminal justice system, and provide information about available resources and support services.
                    </p>
                    <a href="https://ovs.ny.gov/" target="_blank" className="text-blue-600 underline hover:text-blue-800 text-sm">→ New York State Office of Victim Services</a>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Enhanced Workplace Harassment Prevention Laws</h4>
                    <p className="text-sm leading-relaxed">
                      New York has enacted some of the most comprehensive workplace harassment prevention laws in the nation. These laws go beyond federal requirements to provide enhanced protections for workers and establish clear standards for employers.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under New York law, all employers must provide annual anti-harassment training to all employees, including managers and supervisors. This training must include information about sexual harassment, how to report harassment, and the consequences of engaging in harassing behavior. The training must be interactive and include examples of what constitutes harassment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      New York law also requires employers to have clear anti-harassment policies that are distributed to all employees. These policies must include information about how to report harassment, the investigation process, and the consequences for engaging in harassment. Employers must also establish clear procedures for investigating complaints.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The law also includes specific protections for domestic workers, who are particularly vulnerable to harassment and abuse. Domestic workers are entitled to the same protections as other workers, and employers of domestic workers must provide anti-harassment training and establish clear complaint procedures.
                    </p>
                    <a href="https://www.ny.gov/programs/combating-sexual-harassment-workplace" target="_blank" className="text-blue-600 underline hover:text-blue-800 text-sm">→ New York State Workplace Harassment Prevention Resources</a>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional New York Protections</h4>
                    <p className="text-sm leading-relaxed">
                      New York provides numerous additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The New York State Crime Victims' Compensation Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime. The program is administered by the Office of Victim Services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      New York also has specific laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that New York law provides some of the strongest protections in the nation, but navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under New York law.
                    </p>
                  </div>
                </div>
              )}
              
              {region === 'Florida' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Florida Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        Florida provides comprehensive protections for survivors of sexual assault and harassment through constitutional provisions, state laws, and dedicated victim services. The state has established a robust legal framework that ensures survivors have access to justice, support, and resources throughout their recovery process.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        Florida's protections include constitutional victim rights, comprehensive campus safety requirements, workplace harassment laws, and extensive victim services. The state's legal framework is designed to ensure that survivors are treated with dignity and respect and have access to the information and support they need.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Florida Constitution - Article I, Section 16</h4>
                    <p className="text-sm leading-relaxed">
                      The Florida Constitution includes specific provisions guaranteeing rights for crime victims, including survivors of sexual assault. Article I, Section 16, known as the "Victims' Bill of Rights," establishes comprehensive victim rights that are constitutionally protected and cannot be easily changed or removed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the Florida Constitution, you have the right to be informed of your rights as a victim, to be notified of all court proceedings, and to be present at those proceedings. You have the right to be heard at sentencing and parole hearings, and to receive information about the conviction, sentence, imprisonment, and release of the defendant.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The constitution also guarantees your right to be protected from the defendant and persons acting on behalf of the defendant, to receive restitution from the defendant, and to be informed of available victim services and compensation programs. You have the right to have your address and telephone number kept confidential unless disclosure is required by law.
                    </p>
                    <p className="text-sm leading-relaxed">
                      These constitutional rights are fundamental and cannot be waived by prosecutors or courts. They provide a strong foundation for victim protection in Florida and ensure that survivors have a voice in the criminal justice process.
                    </p>
                    <a href="https://www.flsenate.gov/Laws/Constitution" target="_blank" className="text-blue-600 underline hover:text-blue-800 text-sm">→ Florida Constitution Full Text & Victim Rights</a>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Florida Attorney General Victim Services</h4>
                    <p className="text-sm leading-relaxed">
                      The Florida Attorney General's Office provides comprehensive victim services to help survivors understand and exercise their rights. These services are designed to ensure that survivors have access to the information, support, and resources they need throughout the criminal justice process.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Attorney General's Office offers assistance with victim compensation, help with navigating the criminal justice system, and provides information about available resources and support services. They also provide training and technical assistance to victim service providers throughout the state.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The office administers the Florida Crime Victims' Compensation Program, which provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Attorney General's Office also works to ensure that victim rights are respected throughout the criminal justice system. They provide advocacy and support to survivors and work with law enforcement, prosecutors, and courts to ensure that victim rights are protected.
                    </p>
                    <a href="https://www.myfloridalegal.com/victim-services" target="_blank" className="text-blue-600 underline hover:text-blue-800 text-sm">→ Florida Attorney General Victim Services</a>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Florida Campus Safety Act</h4>
                    <p className="text-sm leading-relaxed">
                      The Florida Campus Safety Act establishes comprehensive requirements for addressing sexual assault and harassment on college and university campuses. This law ensures that institutions of higher education have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the Campus Safety Act, colleges and universities must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The law also requires institutions to provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Campus Safety Act also establishes specific rights for survivors, including the right to have a support person present during disciplinary proceedings, the right to be informed of the outcome of investigations, and the right to appeal decisions. Schools must also provide survivors with information about their right to report to law enforcement and their right to decline to report.
                    </p>
                    <a href="https://www.fldoe.org/schools/higher-ed/fl-college-system/campus-safety/" target="_blank" className="text-blue-600 underline hover:text-blue-800 text-sm">→ Florida Department of Education Campus Safety Information</a>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Florida Civil Rights Act</h4>
                    <p className="text-sm leading-relaxed">
                      The Florida Civil Rights Act provides comprehensive protections against discrimination and harassment in employment, housing, and public accommodations. This law complements federal protections and provides additional rights and remedies for survivors of sexual harassment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the Florida Civil Rights Act, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment. The law protects both employees and job applicants from such conduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Florida Commission on Human Relations (FCHR) enforces the Florida Civil Rights Act and provides investigation services for complaints of discrimination and harassment. You can file a complaint with FCHR within 365 days of the harassment, and they will investigate at no cost to you. FCHR can also provide mediation services to help resolve disputes.
                    </p>
                    <a href="https://fchr.myflorida.com/" target="_blank" className="text-blue-600 underline hover:text-blue-800 text-sm">→ Florida Commission on Human Relations</a>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional Florida Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Florida provides numerous additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Florida Crime Victims' Compensation Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime. The program is administered by the Attorney General's Office.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Florida also has specific laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that Florida law provides comprehensive protections, but navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under Florida law.
                    </p>
                  </div>
                </div>
              )}
              
              {region === 'Other' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">International Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        For international users or those outside the United States, understanding your rights and available protections requires knowledge of your local laws and resources. While this tool provides information based on U.S. federal and state laws, your specific rights and protections will depend on the laws and policies of your country or region.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        International human rights frameworks, such as the United Nations Convention on the Elimination of All Forms of Discrimination Against Women (CEDAW) and the Universal Declaration of Human Rights, establish fundamental rights that apply globally. However, the implementation and enforcement of these rights vary significantly between countries.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">UN Women - Global Resources & Support</h4>
                    <p className="text-sm leading-relaxed">
                      UN Women is the United Nations entity dedicated to gender equality and the empowerment of women. They provide comprehensive resources and support for survivors of sexual assault and harassment worldwide, including information about international human rights frameworks and local advocacy efforts.
                    </p>
                    <p className="text-sm leading-relaxed">
                      UN Women works with governments, civil society organizations, and other partners to develop and implement laws and policies that protect women and girls from violence. They provide technical assistance, training, and resources to help countries strengthen their legal frameworks and support services for survivors.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The organization also maintains databases of laws and policies related to violence against women, conducts research on best practices, and advocates for stronger protections at the international level. They work to ensure that international human rights standards are implemented at the national level.
                    </p>
                    <p className="text-sm leading-relaxed">
                      UN Women also provides direct support to survivors through their field offices and partner organizations. They work to ensure that survivors have access to justice, support services, and resources regardless of where they live.
                    </p>
                    <a href="https://www.unwomen.org/en" target="_blank" className="text-blue-600 underline hover:text-blue-800 text-sm">→ UN Women Global Resources & Support</a>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">RAINN International Resources</h4>
                    <p className="text-sm leading-relaxed">
                      RAINN (Rape, Abuse & Incest National Network) provides international resources and support for survivors of sexual assault. While primarily focused on the United States, RAINN also maintains information about international resources and can help connect survivors with appropriate services in their country.
                    </p>
                    <p className="text-sm leading-relaxed">
                      RAINN's international resources include information about sexual assault laws and policies in different countries, contact information for local crisis centers and support organizations, and guidance on accessing medical care and legal assistance. They also provide information about cultural considerations and language barriers that may affect survivors' access to services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The organization works with international partners to ensure that survivors have access to appropriate support services regardless of their location. They provide training and technical assistance to organizations working with survivors in different countries and cultures.
                    </p>
                    <p className="text-sm leading-relaxed">
                      RAINN also maintains a database of international crisis hotlines and support organizations, making it easier for survivors to find help in their local area. They provide information about different cultural approaches to addressing sexual assault and harassment.
                    </p>
                    <a href="https://www.rainn.org/international-resources" target="_blank" className="text-blue-600 underline hover:text-blue-800 text-sm">→ RAINN International Resources & Support</a>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Understanding Local Laws & Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Laws and protections related to sexual assault and harassment vary significantly between countries. Some countries have comprehensive legal frameworks that provide strong protections for survivors, while others may have limited or no specific laws addressing these issues.
                    </p>
                    <p className="text-sm leading-relaxed">
                      It's important to understand your local legal framework, including laws related to sexual assault, harassment, workplace discrimination, and victim rights. Contact your local government, legal aid organizations, or women's rights organizations to learn about the specific laws and protections available in your country.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Many countries have ratified international human rights treaties that establish minimum standards for protecting women and girls from violence. These treaties can provide a framework for understanding your rights and advocating for stronger protections in your country.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Local women's rights organizations and legal aid groups can provide specific information about your rights under local law and help you access appropriate services and support. They can also provide guidance on navigating the legal system and advocating for your rights.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">U.S. Embassy Resources for U.S. Citizens Abroad</h4>
                    <p className="text-sm leading-relaxed">
                      If you are a U.S. citizen living or traveling abroad, U.S. embassies and consulates can provide assistance and support in cases of sexual assault or harassment. While they cannot provide legal representation or intervene in local legal proceedings, they can help connect you with local resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      U.S. embassies can provide information about local laws and legal procedures, help you find local medical care and counseling services, and assist with emergency situations. They can also help you contact family members or friends in the United States if needed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Embassy staff can provide information about local crisis centers, support organizations, and legal aid services. They can also help you understand your rights under both local law and U.S. law, particularly in cases involving U.S. citizens or U.S. government employees.
                    </p>
                    <p className="text-sm leading-relaxed">
                      In emergency situations, U.S. embassies can provide immediate assistance and help coordinate with local authorities. They can also provide information about repatriation services if you need to return to the United States for medical care or legal proceedings.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional International Resources</h4>
                    <p className="text-sm leading-relaxed">
                      Numerous international organizations provide resources and support for survivors of sexual assault and harassment. These organizations work to ensure that survivors have access to justice, support services, and resources regardless of where they live.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The World Health Organization (WHO) provides information about the health impacts of sexual violence and guidelines for medical care and support services. The International Labour Organization (ILO) provides information about workplace harassment and discrimination protections.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Regional organizations, such as the European Union, the African Union, and the Organization of American States, also provide resources and support for survivors in their respective regions. These organizations work to ensure that regional human rights standards are implemented and enforced.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while international resources can provide valuable information and support, your specific rights and protections will depend on your local laws and the services available in your area. It's important to seek assistance from local organizations and legal professionals who understand your specific legal and cultural context.
                    </p>
                  </div>
                </div>
              )}
              
              {region === 'Campus' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Campus Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        Campus-specific rights and protections are governed by a combination of federal laws (such as Title IX), state laws, and institutional policies. Each college and university has its own specific procedures, resources, and support services for addressing sexual assault and harassment.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        Understanding your campus-specific rights and resources is crucial for navigating the reporting process, accessing support services, and ensuring that your institution fulfills its legal obligations to provide a safe learning environment. Campus policies may provide additional protections beyond what federal and state laws require.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Title IX Office - Your Primary Resource</h4>
                    <p className="text-sm leading-relaxed">
                      Your campus Title IX office is your primary resource for understanding your rights and navigating the reporting process. The Title IX coordinator is responsible for ensuring that your institution complies with federal anti-discrimination laws and provides appropriate support to survivors.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Title IX office can provide information about your institution's specific policies and procedures for reporting sexual assault and harassment. They can explain your rights under Title IX, including your right to supportive measures (such as schedule changes, housing accommodations, or academic support) regardless of whether you choose to file a formal complaint.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Title IX coordinators can help you understand the investigation and adjudication process, including timelines, your rights during the process, and potential outcomes. They can also provide information about your right to appeal decisions and your right to have a support person present during meetings and proceedings.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Title IX office can also connect you with other campus resources, such as counseling services, medical care, legal assistance, and advocacy services. They can help you understand how to report to law enforcement if you choose to do so, and can coordinate with other campus offices to ensure you receive appropriate support.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Campus Police & Security Services</h4>
                    <p className="text-sm leading-relaxed">
                      Campus police and security services play a crucial role in ensuring campus safety and responding to incidents of sexual assault and harassment. They can provide immediate assistance in emergency situations and help you understand your options for reporting to law enforcement.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Campus police can help you file a police report if you choose to do so, and can provide information about the criminal justice process. They can also help you understand the difference between filing a campus complaint and filing a criminal complaint, and can coordinate with local law enforcement if needed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Many campus police departments have officers who are specially trained to work with survivors of sexual assault. These officers can provide sensitive and trauma-informed assistance, help you understand your rights, and connect you with appropriate support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Campus police can also provide safety planning assistance, help you obtain protective orders if needed, and provide information about campus safety resources such as escort services, emergency phones, and safety apps. They can also help you understand your rights regarding evidence collection and preservation.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Student Health Services & Medical Care</h4>
                    <p className="text-sm leading-relaxed">
                      Campus health services can provide essential medical care and support following sexual assault. Many campus health centers have staff who are specially trained to work with survivors and can provide confidential medical care, including emergency contraception and testing for sexually transmitted infections.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Campus health services can also provide information about forensic medical examinations and evidence collection. They can help you understand your options for preserving evidence and can coordinate with local hospitals or sexual assault nurse examiner (SANE) programs if needed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Many campus health centers also provide mental health services, including individual and group counseling for survivors. These services are often free or low-cost for students and can provide essential support during the recovery process.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Campus health services can also provide information about your privacy rights and the confidentiality of your medical records. They can help you understand when and how your information might be shared with other campus offices or law enforcement.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Student Affairs & Support Services</h4>
                    <p className="text-sm leading-relaxed">
                      Student affairs offices provide a wide range of support services for students, including survivors of sexual assault and harassment. These offices can help you navigate campus resources, access accommodations, and connect with appropriate support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Student affairs staff can help you understand your rights as a student and can assist with academic accommodations, housing changes, or other supportive measures. They can also help you understand the campus disciplinary process and your rights during investigations and hearings.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Many student affairs offices also coordinate campus-wide prevention and awareness programs, including bystander intervention training and sexual assault prevention education. They can provide information about campus policies and procedures and help you understand your role in creating a safe campus environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Student affairs offices can also help you connect with student organizations, support groups, or other resources that might be helpful during your recovery process. They can provide information about campus events, workshops, or other opportunities for support and advocacy.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional Campus Resources</h4>
                    <p className="text-sm leading-relaxed">
                      Most campuses have additional resources and support services available to survivors. These may include women's centers, LGBTQ+ resource centers, multicultural centers, or other specialized offices that provide support and advocacy for specific populations.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Campus legal services offices can provide free or low-cost legal assistance to students, including help with understanding your rights, filing complaints, or navigating the legal system. They can also provide information about your rights regarding evidence, privacy, and confidentiality.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Many campuses also have peer support programs, where trained student volunteers provide support and information to other students. These programs can provide a valuable source of support and can help you connect with other students who have had similar experiences.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that each campus is different, and the specific resources and services available will vary. It's important to contact your campus Title IX office or student affairs office to learn about the specific resources and support services available at your institution.
                    </p>
                  </div>
                </div>
              )}

              {region === 'Alabama' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Alabama Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        Alabama provides specific protections for survivors of sexual assault and harassment through state laws and dedicated victim services. The state has established legal frameworks that complement federal protections and provide additional rights and resources for survivors.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        Alabama's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and comprehensive victim services. The state's legal framework is designed to ensure that survivors have access to justice, support, and resources throughout their recovery process.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Alabama Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Alabama provides protections against sexual harassment in the workplace through state laws and regulations. While Alabama does not have a comprehensive state anti-discrimination law, federal laws such as Title VII provide important protections for workers in the state.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers in Alabama are required to comply with federal anti-discrimination laws and must take reasonable steps to prevent and address sexual harassment in the workplace. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Alabama Department of Labor provides information about workplace rights and can help connect workers with appropriate resources. While the department does not investigate harassment complaints, they can provide information about federal agencies that handle such complaints.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Alabama workers who experience sexual harassment can file complaints with the Equal Employment Opportunity Commission (EEOC) or pursue legal action through private attorneys. It's important to understand your rights and options under federal law.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Alabama Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      Alabama colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, Alabama institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Alabama institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Alabama Commission on Higher Education provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Alabama Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      Alabama provides comprehensive victim services through the Alabama Crime Victims' Compensation Commission and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Alabama Crime Victims' Compensation Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Alabama has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Alabama Coalition Against Rape (ACAR) provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional Alabama Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Alabama provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Alabama also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Alabama Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while Alabama law provides important protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under Alabama law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'Alaska' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Alaska Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        Alaska provides comprehensive protections for survivors of sexual assault and harassment through state laws, constitutional provisions, and dedicated victim services. The state has established a robust legal framework that ensures survivors have access to justice, support, and resources.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        Alaska's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and extensive victim services. The state's legal framework is designed to ensure that survivors are treated with dignity and respect and have access to the information and support they need.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Alaska Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Alaska provides strong protections against sexual harassment in the workplace through the Alaska Human Rights Law. This comprehensive law prohibits discrimination and harassment based on sex, sexual orientation, and other protected characteristics in employment, housing, and public accommodations.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the Alaska Human Rights Law, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Alaska State Commission for Human Rights enforces the Alaska Human Rights Law and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the commission within 300 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Alaska Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      Alaska colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, Alaska institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Alaska institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Alaska Commission on Postsecondary Education provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Alaska Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      Alaska provides comprehensive victim services through the Alaska Crime Victims' Compensation Board and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Alaska Crime Victims' Compensation Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Alaska has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Alaska Network on Domestic Violence and Sexual Assault (ANDVSA) provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional Alaska Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Alaska provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Alaska also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Alaska Department of Public Safety provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while Alaska law provides comprehensive protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under Alaska law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'Arizona' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Arizona Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        Arizona provides comprehensive protections for survivors of sexual assault and harassment through state laws, constitutional provisions, and dedicated victim services. The state has established a robust legal framework that ensures survivors have access to justice, support, and resources.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        Arizona's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and extensive victim services. The state's legal framework is designed to ensure that survivors are treated with dignity and respect and have access to the information and support they need.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Arizona Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Arizona provides protections against sexual harassment in the workplace through the Arizona Civil Rights Act. This comprehensive law prohibits discrimination and harassment based on sex, sexual orientation, and other protected characteristics in employment, housing, and public accommodations.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the Arizona Civil Rights Act, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Arizona Civil Rights Division enforces the Arizona Civil Rights Act and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the division within 180 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Arizona Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      Arizona colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, Arizona institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Arizona institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Arizona Board of Regents provides oversight of public universities in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Arizona Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      Arizona provides comprehensive victim services through the Arizona Crime Victims' Compensation Program and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Arizona Crime Victims' Compensation Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Arizona has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Arizona Coalition to End Sexual and Domestic Violence provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional Arizona Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Arizona provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Arizona also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Arizona Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while Arizona law provides comprehensive protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under Arizona law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'Arkansas' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Arkansas Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        Arkansas provides specific protections for survivors of sexual assault and harassment through state laws and dedicated victim services. The state has established legal frameworks that complement federal protections and provide additional rights and resources for survivors.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        Arkansas's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and comprehensive victim services. The state's legal framework is designed to ensure that survivors have access to justice, support, and resources throughout their recovery process.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Arkansas Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Arkansas provides protections against sexual harassment in the workplace through the Arkansas Civil Rights Act. This law prohibits discrimination and harassment based on sex and other protected characteristics in employment, housing, and public accommodations.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the Arkansas Civil Rights Act, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Arkansas Department of Labor and Licensing provides information about workplace rights and can help connect workers with appropriate resources. Workers who experience sexual harassment can file complaints with the Equal Employment Opportunity Commission (EEOC) or pursue legal action through private attorneys.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Arkansas Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      Arkansas colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, Arkansas institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Arkansas institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Arkansas Department of Higher Education provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Arkansas Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      Arkansas provides comprehensive victim services through the Arkansas Crime Victims' Reparations Board and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Arkansas Crime Victims' Reparations Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Arkansas has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Arkansas Coalition Against Sexual Assault provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional Arkansas Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Arkansas provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Arkansas also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Arkansas Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while Arkansas law provides important protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under Arkansas law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'Colorado' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Colorado Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        Colorado provides comprehensive protections for survivors of sexual assault and harassment through state laws, constitutional provisions, and dedicated victim services. The state has established a robust legal framework that ensures survivors have access to justice, support, and resources.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        Colorado's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and extensive victim services. The state's legal framework is designed to ensure that survivors are treated with dignity and respect and have access to the information and support they need.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Colorado Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Colorado provides strong protections against sexual harassment in the workplace through the Colorado Anti-Discrimination Act (CADA). This comprehensive law prohibits discrimination and harassment based on sex, sexual orientation, gender identity, and other protected characteristics in employment, housing, and public accommodations.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under CADA, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Colorado Civil Rights Division enforces CADA and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the division within 300 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Colorado Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      Colorado colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, Colorado institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Colorado institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Colorado Department of Higher Education provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Colorado Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      Colorado provides comprehensive victim services through the Colorado Crime Victim Compensation Program and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Colorado Crime Victim Compensation Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Colorado has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Colorado Coalition Against Sexual Assault provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional Colorado Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Colorado provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Colorado also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Colorado Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while Colorado law provides comprehensive protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under Colorado law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'Connecticut' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Connecticut Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        Connecticut provides comprehensive protections for survivors of sexual assault and harassment through state laws, constitutional provisions, and dedicated victim services. The state has established a robust legal framework that ensures survivors have access to justice, support, and resources.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        Connecticut's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and extensive victim services. The state's legal framework is designed to ensure that survivors are treated with dignity and respect and have access to the information and support they need.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Connecticut Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Connecticut provides strong protections against sexual harassment in the workplace through the Connecticut Fair Employment Practices Act. This comprehensive law prohibits discrimination and harassment based on sex, sexual orientation, gender identity, and other protected characteristics in employment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the Connecticut Fair Employment Practices Act, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Connecticut Commission on Human Rights and Opportunities enforces the Fair Employment Practices Act and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the commission within 180 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Connecticut Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      Connecticut colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, Connecticut institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Connecticut institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Connecticut Office of Higher Education provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Connecticut Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      Connecticut provides comprehensive victim services through the Connecticut Office of Victim Services and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Connecticut Office of Victim Services provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Connecticut has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Connecticut Alliance to End Sexual Violence provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional Connecticut Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Connecticut provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Connecticut also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Connecticut Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while Connecticut law provides comprehensive protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under Connecticut law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'Delaware' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Delaware Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        Delaware provides comprehensive protections for survivors of sexual assault and harassment through state laws, constitutional provisions, and dedicated victim services. The state has established a robust legal framework that ensures survivors have access to justice, support, and resources.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        Delaware's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and extensive victim services. The state's legal framework is designed to ensure that survivors are treated with dignity and respect and have access to the information and support they need.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Delaware Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Delaware provides strong protections against sexual harassment in the workplace through the Delaware Discrimination in Employment Act. This comprehensive law prohibits discrimination and harassment based on sex, sexual orientation, gender identity, and other protected characteristics in employment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the Delaware Discrimination in Employment Act, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Delaware Department of Labor's Office of Anti-Discrimination enforces the Discrimination in Employment Act and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the office within 300 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Delaware Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      Delaware colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, Delaware institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Delaware institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Delaware Department of Education provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Delaware Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      Delaware provides comprehensive victim services through the Delaware Victims' Compensation Assistance Program and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Delaware Victims' Compensation Assistance Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Delaware has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Delaware Coalition Against Domestic Violence provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional Delaware Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Delaware provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Delaware also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Delaware Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while Delaware law provides comprehensive protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under Delaware law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'Georgia' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Georgia Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        Georgia provides specific protections for survivors of sexual assault and harassment through state laws and dedicated victim services. The state has established legal frameworks that complement federal protections and provide additional rights and resources for survivors.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        Georgia's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and comprehensive victim services. The state's legal framework is designed to ensure that survivors have access to justice, support, and resources throughout their recovery process.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Georgia Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Georgia provides protections against sexual harassment in the workplace through the Georgia Fair Employment Practices Act. This law prohibits discrimination and harassment based on sex and other protected characteristics in employment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the Georgia Fair Employment Practices Act, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Georgia Commission on Equal Opportunity enforces the Fair Employment Practices Act and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the commission within 180 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Georgia Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      Georgia colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, Georgia institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Georgia institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Georgia Board of Regents provides oversight of public universities in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Georgia Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      Georgia provides comprehensive victim services through the Georgia Crime Victims' Compensation Program and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Georgia Crime Victims' Compensation Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Georgia has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Georgia Network to End Sexual Assault provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional Georgia Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Georgia provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Georgia also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Georgia Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while Georgia law provides important protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under Georgia law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'Hawaii' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Hawaii Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        Hawaii provides comprehensive protections for survivors of sexual assault and harassment through state laws, constitutional provisions, and dedicated victim services. The state has established a robust legal framework that ensures survivors have access to justice, support, and resources.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        Hawaii's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and extensive victim services. The state's legal framework is designed to ensure that survivors are treated with dignity and respect and have access to the information and support they need.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Hawaii Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Hawaii provides strong protections against sexual harassment in the workplace through the Hawaii Employment Practices Act. This comprehensive law prohibits discrimination and harassment based on sex, sexual orientation, gender identity, and other protected characteristics in employment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the Hawaii Employment Practices Act, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Hawaii Civil Rights Commission enforces the Employment Practices Act and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the commission within 180 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Hawaii Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      Hawaii colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, Hawaii institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Hawaii institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Hawaii Department of Education provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Hawaii Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      Hawaii provides comprehensive victim services through the Hawaii Crime Victim Compensation Commission and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Hawaii Crime Victim Compensation Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Hawaii has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Hawaii State Coalition Against Domestic Violence provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional Hawaii Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Hawaii provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Hawaii also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Hawaii Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while Hawaii law provides comprehensive protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under Hawaii law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'Idaho' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Idaho Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        Idaho provides specific protections for survivors of sexual assault and harassment through state laws and dedicated victim services. The state has established legal frameworks that complement federal protections and provide additional rights and resources for survivors.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        Idaho's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and comprehensive victim services. The state's legal framework is designed to ensure that survivors have access to justice, support, and resources throughout their recovery process.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Idaho Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Idaho provides protections against sexual harassment in the workplace through the Idaho Human Rights Act. This law prohibits discrimination and harassment based on sex and other protected characteristics in employment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the Idaho Human Rights Act, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Idaho Human Rights Commission enforces the Human Rights Act and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the commission within 180 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Idaho Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      Idaho colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, Idaho institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Idaho institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Idaho State Board of Education provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Idaho Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      Idaho provides comprehensive victim services through the Idaho Crime Victims' Compensation Program and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Idaho Crime Victims' Compensation Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Idaho has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Idaho Coalition Against Sexual and Domestic Violence provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional Idaho Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Idaho provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Idaho also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Idaho Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while Idaho law provides important protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under Idaho law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'Illinois' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Illinois Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        Illinois provides comprehensive protections for survivors of sexual assault and harassment through state laws, constitutional provisions, and dedicated victim services. The state has established a robust legal framework that ensures survivors have access to justice, support, and resources.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        Illinois's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and extensive victim services. The state's legal framework is designed to ensure that survivors are treated with dignity and respect and have access to the information and support they need.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Illinois Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Illinois provides strong protections against sexual harassment in the workplace through the Illinois Human Rights Act. This comprehensive law prohibits discrimination and harassment based on sex, sexual orientation, gender identity, and other protected characteristics in employment, housing, and public accommodations.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the Illinois Human Rights Act, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Illinois Department of Human Rights enforces the Human Rights Act and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the department within 300 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Illinois Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      Illinois colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, Illinois institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Illinois institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Illinois Board of Higher Education provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Illinois Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      Illinois provides comprehensive victim services through the Illinois Crime Victims' Compensation Program and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Illinois Crime Victims' Compensation Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Illinois has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Illinois Coalition Against Sexual Assault provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional Illinois Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Illinois provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Illinois also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Illinois Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while Illinois law provides comprehensive protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under Illinois law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'Indiana' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Indiana Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        Indiana provides specific protections for survivors of sexual assault and harassment through state laws and dedicated victim services. The state has established legal frameworks that complement federal protections and provide additional rights and resources for survivors.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        Indiana's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and comprehensive victim services. The state's legal framework is designed to ensure that survivors have access to justice, support, and resources throughout their recovery process.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Indiana Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Indiana provides protections against sexual harassment in the workplace through the Indiana Civil Rights Law. This law prohibits discrimination and harassment based on sex and other protected characteristics in employment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the Indiana Civil Rights Law, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Indiana Civil Rights Commission enforces the Civil Rights Law and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the commission within 180 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Indiana Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      Indiana colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, Indiana institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Indiana institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Indiana Commission for Higher Education provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Indiana Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      Indiana provides comprehensive victim services through the Indiana Crime Victims' Compensation Program and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Indiana Crime Victims' Compensation Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Indiana has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Indiana Coalition Against Sexual Assault provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional Indiana Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Indiana provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Indiana also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Indiana Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while Indiana law provides important protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under Indiana law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'Iowa' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Iowa Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        Iowa provides comprehensive protections for survivors of sexual assault and harassment through state laws, constitutional provisions, and dedicated victim services. The state has established a robust legal framework that ensures survivors have access to justice, support, and resources.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        Iowa's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and extensive victim services. The state's legal framework is designed to ensure that survivors are treated with dignity and respect and have access to the information and support they need.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Iowa Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Iowa provides strong protections against sexual harassment in the workplace through the Iowa Civil Rights Act. This comprehensive law prohibits discrimination and harassment based on sex, sexual orientation, gender identity, and other protected characteristics in employment, housing, and public accommodations.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the Iowa Civil Rights Act, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Iowa Civil Rights Commission enforces the Civil Rights Act and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the commission within 300 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Iowa Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      Iowa colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, Iowa institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Iowa institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Iowa College Student Aid Commission provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Iowa Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      Iowa provides comprehensive victim services through the Iowa Crime Victim Assistance Division and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Iowa Crime Victim Compensation Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Iowa has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Iowa Coalition Against Sexual Assault provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional Iowa Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Iowa provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Iowa also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Iowa Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while Iowa law provides comprehensive protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under Iowa law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'Kansas' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Kansas Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        Kansas provides specific protections for survivors of sexual assault and harassment through state laws and dedicated victim services. The state has established legal frameworks that complement federal protections and provide additional rights and resources for survivors.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        Kansas's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and comprehensive victim services. The state's legal framework is designed to ensure that survivors have access to justice, support, and resources throughout their recovery process.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Kansas Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Kansas provides protections against sexual harassment in the workplace through the Kansas Act Against Discrimination. This law prohibits discrimination and harassment based on sex and other protected characteristics in employment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the Kansas Act Against Discrimination, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Kansas Human Rights Commission enforces the Act Against Discrimination and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the commission within 180 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Kansas Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      Kansas colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, Kansas institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Kansas institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Kansas Board of Regents provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Kansas Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      Kansas provides comprehensive victim services through the Kansas Crime Victims' Compensation Board and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Kansas Crime Victims' Compensation Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Kansas has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Kansas Coalition Against Sexual and Domestic Violence provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional Kansas Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Kansas provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Kansas also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Kansas Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while Kansas law provides important protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under Kansas law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'Kentucky' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Kentucky Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        Kentucky provides specific protections for survivors of sexual assault and harassment through state laws and dedicated victim services. The state has established legal frameworks that complement federal protections and provide additional rights and resources for survivors.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        Kentucky's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and comprehensive victim services. The state's legal framework is designed to ensure that survivors have access to justice, support, and resources throughout their recovery process.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Kentucky Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Kentucky provides protections against sexual harassment in the workplace through the Kentucky Civil Rights Act. This law prohibits discrimination and harassment based on sex and other protected characteristics in employment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the Kentucky Civil Rights Act, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Kentucky Commission on Human Rights enforces the Civil Rights Act and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the commission within 180 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Kentucky Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      Kentucky colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, Kentucky institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Kentucky institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Kentucky Council on Postsecondary Education provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Kentucky Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      Kentucky provides comprehensive victim services through the Kentucky Crime Victims' Compensation Board and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Kentucky Crime Victims' Compensation Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Kentucky has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Kentucky Association of Sexual Assault Programs provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional Kentucky Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Kentucky provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Kentucky also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Kentucky Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while Kentucky law provides important protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under Kentucky law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'Louisiana' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Louisiana Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        Louisiana provides specific protections for survivors of sexual assault and harassment through state laws and dedicated victim services. The state has established legal frameworks that complement federal protections and provide additional rights and resources for survivors.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        Louisiana's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and comprehensive victim services. The state's legal framework is designed to ensure that survivors have access to justice, support, and resources throughout their recovery process.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Louisiana Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Louisiana provides protections against sexual harassment in the workplace through the Louisiana Employment Discrimination Law. This law prohibits discrimination and harassment based on sex and other protected characteristics in employment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the Louisiana Employment Discrimination Law, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Louisiana Commission on Human Rights enforces the Employment Discrimination Law and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the commission within 180 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Louisiana Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      Louisiana colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, Louisiana institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Louisiana institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Louisiana Board of Regents provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Louisiana Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      Louisiana provides comprehensive victim services through the Louisiana Crime Victims' Reparations Board and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Louisiana Crime Victims' Reparations Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Louisiana has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Louisiana Foundation Against Sexual Assault provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional Louisiana Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Louisiana provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Louisiana also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Louisiana Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while Louisiana law provides important protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under Louisiana law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'Maine' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Maine Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        Maine provides comprehensive protections for survivors of sexual assault and harassment through state laws, constitutional provisions, and dedicated victim services. The state has established a robust legal framework that ensures survivors have access to justice, support, and resources.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        Maine's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and extensive victim services. The state's legal framework is designed to ensure that survivors are treated with dignity and respect and have access to the information and support they need.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Maine Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Maine provides strong protections against sexual harassment in the workplace through the Maine Human Rights Act. This comprehensive law prohibits discrimination and harassment based on sex, sexual orientation, gender identity, and other protected characteristics in employment, housing, and public accommodations.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the Maine Human Rights Act, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Maine Human Rights Commission enforces the Human Rights Act and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the commission within 300 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Maine Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      Maine colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, Maine institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Maine institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Maine Department of Education provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Maine Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      Maine provides comprehensive victim services through the Maine Crime Victims' Compensation Program and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Maine Crime Victims' Compensation Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Maine has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Maine Coalition Against Sexual Assault provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional Maine Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Maine provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Maine also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Maine Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while Maine law provides comprehensive protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under Maine law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'Maryland' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Maryland Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        Maryland provides comprehensive protections for survivors of sexual assault and harassment through state laws, constitutional provisions, and dedicated victim services. The state has established a robust legal framework that ensures survivors have access to justice, support, and resources.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        Maryland's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and extensive victim services. The state's legal framework is designed to ensure that survivors are treated with dignity and respect and have access to the information and support they need.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Maryland Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Maryland provides strong protections against sexual harassment in the workplace through the Maryland Fair Employment Practices Act. This comprehensive law prohibits discrimination and harassment based on sex, sexual orientation, gender identity, and other protected characteristics in employment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the Maryland Fair Employment Practices Act, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Maryland Commission on Civil Rights enforces the Fair Employment Practices Act and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the commission within 300 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Maryland Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      Maryland colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, Maryland institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Maryland institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Maryland Higher Education Commission provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Maryland Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      Maryland provides comprehensive victim services through the Maryland Criminal Injuries Compensation Board and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Maryland Criminal Injuries Compensation Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Maryland has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Maryland Coalition Against Sexual Assault provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional Maryland Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Maryland provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Maryland also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Maryland Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while Maryland law provides comprehensive protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under Maryland law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'Massachusetts' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Massachusetts Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        Massachusetts provides comprehensive protections for survivors of sexual assault and harassment through state laws, constitutional provisions, and dedicated victim services. The state has established a robust legal framework that ensures survivors have access to justice, support, and resources.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        Massachusetts's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and extensive victim services. The state's legal framework is designed to ensure that survivors are treated with dignity and respect and have access to the information and support they need.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Massachusetts Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Massachusetts provides strong protections against sexual harassment in the workplace through the Massachusetts Fair Employment Practices Law. This comprehensive law prohibits discrimination and harassment based on sex, sexual orientation, gender identity, and other protected characteristics in employment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the Massachusetts Fair Employment Practices Law, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Massachusetts Commission Against Discrimination enforces the Fair Employment Practices Law and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the commission within 300 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Massachusetts Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      Massachusetts colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, Massachusetts institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Massachusetts institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Massachusetts Department of Higher Education provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Massachusetts Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      Massachusetts provides comprehensive victim services through the Massachusetts Office for Victim Assistance and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Massachusetts Crime Victims' Compensation Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Massachusetts has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Massachusetts Coalition Against Sexual Assault and Domestic Violence provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional Massachusetts Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Massachusetts provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Massachusetts also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Massachusetts Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while Massachusetts law provides comprehensive protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under Massachusetts law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'Michigan' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Michigan Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        Michigan provides specific protections for survivors of sexual assault and harassment through state laws and dedicated victim services. The state has established legal frameworks that complement federal protections and provide additional rights and resources for survivors.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        Michigan's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and comprehensive victim services. The state's legal framework is designed to ensure that survivors have access to justice, support, and resources throughout their recovery process.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Michigan Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Michigan provides protections against sexual harassment in the workplace through the Michigan Elliott-Larsen Civil Rights Act. This law prohibits discrimination and harassment based on sex and other protected characteristics in employment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the Michigan Elliott-Larsen Civil Rights Act, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Michigan Department of Civil Rights enforces the Elliott-Larsen Civil Rights Act and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the department within 180 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Michigan Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      Michigan colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, Michigan institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Michigan institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Michigan Department of Licensing and Regulatory Affairs provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Michigan Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      Michigan provides comprehensive victim services through the Michigan Crime Victims' Services Commission and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Michigan Crime Victims' Compensation Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Michigan has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Michigan Coalition to End Domestic and Sexual Violence provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional Michigan Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Michigan provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Michigan also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Michigan Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while Michigan law provides important protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under Michigan law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'Minnesota' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Minnesota Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        Minnesota provides comprehensive protections for survivors of sexual assault and harassment through state laws, constitutional provisions, and dedicated victim services. The state has established a robust legal framework that ensures survivors have access to justice, support, and resources.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        Minnesota's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and extensive victim services. The state's legal framework is designed to ensure that survivors are treated with dignity and respect and have access to the information and support they need.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Minnesota Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Minnesota provides strong protections against sexual harassment in the workplace through the Minnesota Human Rights Act. This comprehensive law prohibits discrimination and harassment based on sex, sexual orientation, gender identity, and other protected characteristics in employment, housing, and public accommodations.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the Minnesota Human Rights Act, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Minnesota Department of Human Rights enforces the Human Rights Act and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the department within 365 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Minnesota Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      Minnesota colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, Minnesota institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Minnesota institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Minnesota Office of Higher Education provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Minnesota Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      Minnesota provides comprehensive victim services through the Minnesota Crime Victims Reparations Board and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Minnesota Crime Victims Reparations Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Minnesota has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Minnesota Coalition Against Sexual Assault provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional Minnesota Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Minnesota provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Minnesota also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Minnesota Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while Minnesota law provides comprehensive protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under Minnesota law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'Mississippi' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Mississippi Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        Mississippi provides specific protections for survivors of sexual assault and harassment through state laws and dedicated victim services. The state has established legal frameworks that complement federal protections and provide additional rights and resources for survivors.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        Mississippi's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and comprehensive victim services. The state's legal framework is designed to ensure that survivors have access to justice, support, and resources throughout their recovery process.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Mississippi Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Mississippi provides protections against sexual harassment in the workplace through federal laws such as Title VII of the Civil Rights Act. While Mississippi does not have a comprehensive state anti-discrimination law, federal laws provide important protections for workers in the state.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Mississippi workers who experience sexual harassment can file complaints with the Equal Employment Opportunity Commission (EEOC) or pursue legal action through private attorneys. It's important to understand your rights and options under federal law.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Mississippi Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      Mississippi colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, Mississippi institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Mississippi institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Mississippi Institutions of Higher Learning provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Mississippi Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      Mississippi provides comprehensive victim services through the Mississippi Crime Victims' Compensation Division and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Mississippi Crime Victims' Compensation Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Mississippi has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Mississippi Coalition Against Sexual Assault provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional Mississippi Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Mississippi provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Mississippi also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Mississippi Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while Mississippi law provides important protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under Mississippi law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'Missouri' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Missouri Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        Missouri provides specific protections for survivors of sexual assault and harassment through state laws and dedicated victim services. The state has established legal frameworks that complement federal protections and provide additional rights and resources for survivors.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        Missouri's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and comprehensive victim services. The state's legal framework is designed to ensure that survivors have access to justice, support, and resources throughout their recovery process.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Missouri Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Missouri provides protections against sexual harassment in the workplace through the Missouri Human Rights Act. This law prohibits discrimination and harassment based on sex and other protected characteristics in employment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the Missouri Human Rights Act, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Missouri Commission on Human Rights enforces the Human Rights Act and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the commission within 180 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Missouri Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      Missouri colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, Missouri institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Missouri institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Missouri Department of Higher Education and Workforce Development provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Missouri Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      Missouri provides comprehensive victim services through the Missouri Crime Victims' Compensation Program and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Missouri Crime Victims' Compensation Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Missouri has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Missouri Coalition Against Domestic and Sexual Violence provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional Missouri Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Missouri provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Missouri also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Missouri Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while Missouri law provides important protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under Missouri law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'Montana' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Montana Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        Montana provides specific protections for survivors of sexual assault and harassment through state laws and dedicated victim services. The state has established legal frameworks that complement federal protections and provide additional rights and resources for survivors.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        Montana's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and comprehensive victim services. The state's legal framework is designed to ensure that survivors have access to justice, support, and resources throughout their recovery process.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Montana Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Montana provides protections against sexual harassment in the workplace through the Montana Human Rights Act. This law prohibits discrimination and harassment based on sex and other protected characteristics in employment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the Montana Human Rights Act, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Montana Human Rights Bureau enforces the Human Rights Act and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the bureau within 180 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Montana Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      Montana colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, Montana institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Montana institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Montana University System provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Montana Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      Montana provides comprehensive victim services through the Montana Crime Victims' Compensation Program and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Montana Crime Victims' Compensation Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Montana has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Montana Coalition Against Domestic and Sexual Violence provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional Montana Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Montana provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Montana also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Montana Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while Montana law provides important protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under Montana law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'Nebraska' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Nebraska Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        Nebraska provides specific protections for survivors of sexual assault and harassment through state laws and dedicated victim services. The state has established legal frameworks that complement federal protections and provide additional rights and resources for survivors.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        Nebraska's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and comprehensive victim services. The state's legal framework is designed to ensure that survivors have access to justice, support, and resources throughout their recovery process.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Nebraska Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Nebraska provides protections against sexual harassment in the workplace through the Nebraska Fair Employment Practice Act. This law prohibits discrimination and harassment based on sex and other protected characteristics in employment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the Nebraska Fair Employment Practice Act, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Nebraska Equal Opportunity Commission enforces the Fair Employment Practice Act and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the commission within 300 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Nebraska Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      Nebraska colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, Nebraska institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Nebraska institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Nebraska Coordinating Commission for Postsecondary Education provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Nebraska Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      Nebraska provides comprehensive victim services through the Nebraska Crime Victim's Reparations Program and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Nebraska Crime Victim's Reparations Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Nebraska has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Nebraska Coalition to End Sexual and Domestic Violence provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional Nebraska Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Nebraska provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Nebraska also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Nebraska Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while Nebraska law provides important protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under Nebraska law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'Nevada' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Nevada Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        Nevada provides specific protections for survivors of sexual assault and harassment through state laws and dedicated victim services. The state has established legal frameworks that complement federal protections and provide additional rights and resources for survivors.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        Nevada's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and comprehensive victim services. The state's legal framework is designed to ensure that survivors have access to justice, support, and resources throughout their recovery process.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Nevada Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Nevada provides protections against sexual harassment in the workplace through the Nevada Equal Rights Commission Act. This law prohibits discrimination and harassment based on sex and other protected characteristics in employment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the Nevada Equal Rights Commission Act, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Nevada Equal Rights Commission enforces the Equal Rights Commission Act and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the commission within 300 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Nevada Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      Nevada colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, Nevada institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Nevada institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Nevada System of Higher Education provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Nevada Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      Nevada provides comprehensive victim services through the Nevada Victims of Crime Program and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Nevada Victims of Crime Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Nevada has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Nevada Coalition to End Domestic and Sexual Violence provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional Nevada Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Nevada provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Nevada also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Nevada Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while Nevada law provides important protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under Nevada law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'New Hampshire' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">New Hampshire Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        New Hampshire provides specific protections for survivors of sexual assault and harassment through state laws and dedicated victim services. The state has established legal frameworks that complement federal protections and provide additional rights and resources for survivors.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        New Hampshire's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and comprehensive victim services. The state's legal framework is designed to ensure that survivors have access to justice, support, and resources throughout their recovery process.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">New Hampshire Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      New Hampshire provides protections against sexual harassment in the workplace through the New Hampshire Law Against Discrimination. This law prohibits discrimination and harassment based on sex and other protected characteristics in employment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the New Hampshire Law Against Discrimination, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The New Hampshire Commission for Human Rights enforces the Law Against Discrimination and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the commission within 180 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">New Hampshire Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      New Hampshire colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, New Hampshire institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      New Hampshire institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The New Hampshire Department of Education provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">New Hampshire Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      New Hampshire provides comprehensive victim services through the New Hampshire Crime Victims' Compensation Program and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The New Hampshire Crime Victims' Compensation Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      New Hampshire has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The New Hampshire Coalition Against Domestic and Sexual Violence provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional New Hampshire Protections</h4>
                    <p className="text-sm leading-relaxed">
                      New Hampshire provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      New Hampshire also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The New Hampshire Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while New Hampshire law provides important protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under New Hampshire law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'New Jersey' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">New Jersey Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        New Jersey provides comprehensive protections for survivors of sexual assault and harassment through state laws, constitutional provisions, and dedicated victim services. The state has established a robust legal framework that ensures survivors have access to justice, support, and resources.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        New Jersey's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and extensive victim services. The state's legal framework is designed to ensure that survivors are treated with dignity and respect and have access to the information and support they need.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">New Jersey Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      New Jersey provides strong protections against sexual harassment in the workplace through the New Jersey Law Against Discrimination. This comprehensive law prohibits discrimination and harassment based on sex, sexual orientation, gender identity, and other protected characteristics in employment, housing, and public accommodations.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the New Jersey Law Against Discrimination, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The New Jersey Division on Civil Rights enforces the Law Against Discrimination and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the division within 180 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">New Jersey Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      New Jersey colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, New Jersey institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      New Jersey institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The New Jersey Office of the Secretary of Higher Education provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">New Jersey Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      New Jersey provides comprehensive victim services through the New Jersey Victims of Crime Compensation Office and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The New Jersey Victims of Crime Compensation Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      New Jersey has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The New Jersey Coalition Against Sexual Assault provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional New Jersey Protections</h4>
                    <p className="text-sm leading-relaxed">
                      New Jersey provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      New Jersey also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The New Jersey Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while New Jersey law provides comprehensive protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under New Jersey law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'New Mexico' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">New Mexico Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        New Mexico provides specific protections for survivors of sexual assault and harassment through state laws and dedicated victim services. The state has established legal frameworks that complement federal protections and provide additional rights and resources for survivors.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        New Mexico's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and comprehensive victim services. The state's legal framework is designed to ensure that survivors have access to justice, support, and resources throughout their recovery process.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">New Mexico Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      New Mexico provides protections against sexual harassment in the workplace through the New Mexico Human Rights Act. This law prohibits discrimination and harassment based on sex and other protected characteristics in employment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the New Mexico Human Rights Act, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The New Mexico Human Rights Bureau enforces the Human Rights Act and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the bureau within 300 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">New Mexico Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      New Mexico colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, New Mexico institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      New Mexico institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The New Mexico Higher Education Department provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">New Mexico Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      New Mexico provides comprehensive victim services through the New Mexico Crime Victims Reparation Commission and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The New Mexico Crime Victims Reparation Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      New Mexico has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The New Mexico Coalition of Sexual Assault Programs provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional New Mexico Protections</h4>
                    <p className="text-sm leading-relaxed">
                      New Mexico provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      New Mexico also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The New Mexico Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while New Mexico law provides important protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under New Mexico law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'New York' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">New York Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        New York provides comprehensive protections for survivors of sexual assault and harassment through state laws, constitutional provisions, and dedicated victim services. The state has established a robust legal framework that ensures survivors have access to justice, support, and resources.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        New York's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and extensive victim services. The state's legal framework is designed to ensure that survivors are treated with dignity and respect and have access to the information and support they need.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">New York Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      New York provides strong protections against sexual harassment in the workplace through the New York State Human Rights Law. This comprehensive law prohibits discrimination and harassment based on sex, sexual orientation, gender identity, and other protected characteristics in employment, housing, and public accommodations.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the New York State Human Rights Law, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The New York State Division of Human Rights enforces the Human Rights Law and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the division within 365 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">New York Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      New York colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, New York institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      New York institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The New York State Education Department provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">New York Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      New York provides comprehensive victim services through the New York State Office of Victim Services and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The New York State Crime Victims Board provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      New York has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The New York State Coalition Against Sexual Assault provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional New York Protections</h4>
                    <p className="text-sm leading-relaxed">
                      New York provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      New York also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The New York Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while New York law provides comprehensive protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under New York law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'North Carolina' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">North Carolina Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        North Carolina provides specific protections for survivors of sexual assault and harassment through state laws and dedicated victim services. The state has established legal frameworks that complement federal protections and provide additional rights and resources for survivors.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        North Carolina's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and comprehensive victim services. The state's legal framework is designed to ensure that survivors have access to justice, support, and resources throughout their recovery process.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">North Carolina Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      North Carolina provides protections against sexual harassment in the workplace through the North Carolina Equal Employment Practices Act. This law prohibits discrimination and harassment based on sex and other protected characteristics in employment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the North Carolina Equal Employment Practices Act, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The North Carolina Department of Labor enforces the Equal Employment Practices Act and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the department within 180 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">North Carolina Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      North Carolina colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, North Carolina institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      North Carolina institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The University of North Carolina System provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">North Carolina Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      North Carolina provides comprehensive victim services through the North Carolina Crime Victims' Compensation Program and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The North Carolina Crime Victims' Compensation Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      North Carolina has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The North Carolina Coalition Against Sexual Assault provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional North Carolina Protections</h4>
                    <p className="text-sm leading-relaxed">
                      North Carolina provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      North Carolina also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The North Carolina Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while North Carolina law provides important protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under North Carolina law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'North Dakota' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">North Dakota Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        North Dakota provides specific protections for survivors of sexual assault and harassment through state laws and dedicated victim services. The state has established legal frameworks that complement federal protections and provide additional rights and resources for survivors.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        North Dakota's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and comprehensive victim services. The state's legal framework is designed to ensure that survivors have access to justice, support, and resources throughout their recovery process.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">North Dakota Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      North Dakota provides protections against sexual harassment in the workplace through the North Dakota Human Rights Act. This law prohibits discrimination and harassment based on sex and other protected characteristics in employment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the North Dakota Human Rights Act, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The North Dakota Department of Labor and Human Rights enforces the Human Rights Act and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the department within 300 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">North Dakota Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      North Dakota colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, North Dakota institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      North Dakota institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The North Dakota University System provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">North Dakota Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      North Dakota provides comprehensive victim services through the North Dakota Crime Victims' Compensation Program and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The North Dakota Crime Victims' Compensation Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      North Dakota has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The North Dakota Council on Abused Women's Services provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional North Dakota Protections</h4>
                    <p className="text-sm leading-relaxed">
                      North Dakota provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      North Dakota also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The North Dakota Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while North Dakota law provides important protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under North Dakota law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'Ohio' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Ohio Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        Ohio provides specific protections for survivors of sexual assault and harassment through state laws and dedicated victim services. The state has established legal frameworks that complement federal protections and provide additional rights and resources for survivors.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        Ohio's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and comprehensive victim services. The state's legal framework is designed to ensure that survivors have access to justice, support, and resources throughout their recovery process.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Ohio Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Ohio provides protections against sexual harassment in the workplace through the Ohio Civil Rights Act. This law prohibits discrimination and harassment based on sex and other protected characteristics in employment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the Ohio Civil Rights Act, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Ohio Civil Rights Commission enforces the Civil Rights Act and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the commission within 180 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Ohio Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      Ohio colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, Ohio institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Ohio institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Ohio Department of Higher Education provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Ohio Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      Ohio provides comprehensive victim services through the Ohio Crime Victims' Compensation Program and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Ohio Crime Victims' Compensation Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Ohio has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Ohio Alliance to End Sexual Violence provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional Ohio Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Ohio provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Ohio also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Ohio Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while Ohio law provides important protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under Ohio law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'Oklahoma' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Oklahoma Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        Oklahoma provides specific protections for survivors of sexual assault and harassment through state laws and dedicated victim services. The state has established legal frameworks that complement federal protections and provide additional rights and resources for survivors.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        Oklahoma's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and comprehensive victim services. The state's legal framework is designed to ensure that survivors have access to justice, support, and resources throughout their recovery process.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Oklahoma Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Oklahoma provides protections against sexual harassment in the workplace through the Oklahoma Anti-Discrimination Act. This law prohibits discrimination and harassment based on sex and other protected characteristics in employment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the Oklahoma Anti-Discrimination Act, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Oklahoma Human Rights Commission enforces the Anti-Discrimination Act and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the commission within 180 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Oklahoma Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      Oklahoma colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, Oklahoma institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Oklahoma institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Oklahoma State Regents for Higher Education provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Oklahoma Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      Oklahoma provides comprehensive victim services through the Oklahoma Crime Victims Compensation Program and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Oklahoma Crime Victims Compensation Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Oklahoma has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Oklahoma Coalition Against Domestic Violence and Sexual Assault provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional Oklahoma Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Oklahoma provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Oklahoma also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Oklahoma Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while Oklahoma law provides important protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under Oklahoma law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'Oregon' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Oregon Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        Oregon provides comprehensive protections for survivors of sexual assault and harassment through state laws, constitutional provisions, and dedicated victim services. The state has established a robust legal framework that ensures survivors have access to justice, support, and resources.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        Oregon's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and extensive victim services. The state's legal framework is designed to ensure that survivors are treated with dignity and respect and have access to the information and support they need.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Oregon Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Oregon provides strong protections against sexual harassment in the workplace through the Oregon Fair Employment Practices Act. This comprehensive law prohibits discrimination and harassment based on sex, sexual orientation, gender identity, and other protected characteristics in employment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the Oregon Fair Employment Practices Act, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Oregon Bureau of Labor and Industries enforces the Fair Employment Practices Act and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the bureau within 300 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Oregon Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      Oregon colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, Oregon institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Oregon institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Oregon Higher Education Coordinating Commission provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Oregon Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      Oregon provides comprehensive victim services through the Oregon Crime Victims' Compensation Program and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Oregon Crime Victims' Compensation Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Oregon has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Oregon Coalition Against Domestic and Sexual Violence provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional Oregon Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Oregon provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Oregon also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Oregon Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while Oregon law provides comprehensive protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under Oregon law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'Pennsylvania' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Pennsylvania Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        Pennsylvania provides specific protections for survivors of sexual assault and harassment through state laws and dedicated victim services. The state has established legal frameworks that complement federal protections and provide additional rights and resources for survivors.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        Pennsylvania's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and comprehensive victim services. The state's legal framework is designed to ensure that survivors have access to justice, support, and resources throughout their recovery process.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Pennsylvania Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Pennsylvania provides protections against sexual harassment in the workplace through the Pennsylvania Human Relations Act. This law prohibits discrimination and harassment based on sex and other protected characteristics in employment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the Pennsylvania Human Relations Act, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Pennsylvania Human Relations Commission enforces the Human Relations Act and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the commission within 180 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Pennsylvania Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      Pennsylvania colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, Pennsylvania institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Pennsylvania institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Pennsylvania Department of Education provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Pennsylvania Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      Pennsylvania provides comprehensive victim services through the Pennsylvania Crime Victims' Compensation Program and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Pennsylvania Crime Victims' Compensation Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Pennsylvania has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Pennsylvania Coalition Against Rape provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional Pennsylvania Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Pennsylvania provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Pennsylvania also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Pennsylvania Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while Pennsylvania law provides important protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under Pennsylvania law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'Rhode Island' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Rhode Island Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        Rhode Island provides specific protections for survivors of sexual assault and harassment through state laws and dedicated victim services. The state has established legal frameworks that complement federal protections and provide additional rights and resources for survivors.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        Rhode Island's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and comprehensive victim services. The state's legal framework is designed to ensure that survivors have access to justice, support, and resources throughout their recovery process.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Rhode Island Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Rhode Island provides protections against sexual harassment in the workplace through the Rhode Island Fair Employment Practices Act. This law prohibits discrimination and harassment based on sex and other protected characteristics in employment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the Rhode Island Fair Employment Practices Act, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Rhode Island Commission for Human Rights enforces the Fair Employment Practices Act and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the commission within 300 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Rhode Island Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      Rhode Island colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, Rhode Island institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Rhode Island institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Rhode Island Office of the Postsecondary Commissioner provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Rhode Island Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      Rhode Island provides comprehensive victim services through the Rhode Island Crime Victims' Compensation Program and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Rhode Island Crime Victims' Compensation Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Rhode Island has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Rhode Island Coalition Against Domestic Violence provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional Rhode Island Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Rhode Island provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Rhode Island also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Rhode Island Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while Rhode Island law provides important protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under Rhode Island law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'South Carolina' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">South Carolina Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        South Carolina provides specific protections for survivors of sexual assault and harassment through state laws and dedicated victim services. The state has established legal frameworks that complement federal protections and provide additional rights and resources for survivors.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        South Carolina's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and comprehensive victim services. The state's legal framework is designed to ensure that survivors have access to justice, support, and resources throughout their recovery process.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">South Carolina Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      South Carolina provides protections against sexual harassment in the workplace through the South Carolina Human Affairs Law. This law prohibits discrimination and harassment based on sex and other protected characteristics in employment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the South Carolina Human Affairs Law, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The South Carolina Human Affairs Commission enforces the Human Affairs Law and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the commission within 180 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">South Carolina Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      South Carolina colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, South Carolina institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      South Carolina institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The South Carolina Commission on Higher Education provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">South Carolina Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      South Carolina provides comprehensive victim services through the South Carolina Crime Victims' Compensation Fund and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The South Carolina Crime Victims' Compensation Fund provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      South Carolina has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The South Carolina Coalition Against Domestic Violence and Sexual Assault provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional South Carolina Protections</h4>
                    <p className="text-sm leading-relaxed">
                      South Carolina provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      South Carolina also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The South Carolina Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while South Carolina law provides important protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under South Carolina law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'South Dakota' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">South Dakota Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        South Dakota provides specific protections for survivors of sexual assault and harassment through state laws and dedicated victim services. The state has established legal frameworks that complement federal protections and provide additional rights and resources for survivors.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        South Dakota's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and comprehensive victim services. The state's legal framework is designed to ensure that survivors have access to justice, support, and resources throughout their recovery process.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">South Dakota Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      South Dakota provides protections against sexual harassment in the workplace through the South Dakota Human Relations Act. This law prohibits discrimination and harassment based on sex and other protected characteristics in employment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the South Dakota Human Relations Act, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The South Dakota Division of Human Rights enforces the Human Relations Act and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the division within 300 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">South Dakota Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      South Dakota colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, South Dakota institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      South Dakota institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The South Dakota Board of Regents provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">South Dakota Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      South Dakota provides comprehensive victim services through the South Dakota Crime Victims' Compensation Program and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The South Dakota Crime Victims' Compensation Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      South Dakota has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The South Dakota Coalition Ending Domestic and Sexual Violence provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional South Dakota Protections</h4>
                    <p className="text-sm leading-relaxed">
                      South Dakota provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      South Dakota also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The South Dakota Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while South Dakota law provides important protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under South Dakota law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'Tennessee' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Tennessee Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        Tennessee provides specific protections for survivors of sexual assault and harassment through state laws and dedicated victim services. The state has established legal frameworks that complement federal protections and provide additional rights and resources for survivors.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        Tennessee's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and comprehensive victim services. The state's legal framework is designed to ensure that survivors have access to justice, support, and resources throughout their recovery process.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Tennessee Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Tennessee provides protections against sexual harassment in the workplace through the Tennessee Human Rights Act. This law prohibits discrimination and harassment based on sex and other protected characteristics in employment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the Tennessee Human Rights Act, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Tennessee Human Rights Commission enforces the Human Rights Act and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the commission within 180 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Tennessee Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      Tennessee colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, Tennessee institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Tennessee institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Tennessee Higher Education Commission provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Tennessee Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      Tennessee provides comprehensive victim services through the Tennessee Criminal Injuries Compensation Fund and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Tennessee Criminal Injuries Compensation Fund provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Tennessee has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Tennessee Coalition to End Domestic and Sexual Violence provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional Tennessee Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Tennessee provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Tennessee also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Tennessee Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while Tennessee law provides important protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under Tennessee law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'Texas' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Texas Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        Texas provides specific protections for survivors of sexual assault and harassment through state laws and dedicated victim services. The state has established legal frameworks that complement federal protections and provide additional rights and resources for survivors.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        Texas's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and comprehensive victim services. The state's legal framework is designed to ensure that survivors have access to justice, support, and resources throughout their recovery process.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Texas Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Texas provides protections against sexual harassment in the workplace through the Texas Labor Code and the Texas Commission on Human Rights Act. These laws prohibit discrimination and harassment based on sex and other protected characteristics in employment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under Texas law, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Texas Workforce Commission Civil Rights Division enforces anti-discrimination laws and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the commission within 180 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Texas Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      Texas colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, Texas institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Texas institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Texas Higher Education Coordinating Board provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Texas Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      Texas provides comprehensive victim services through the Texas Crime Victims' Compensation Program and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Texas Crime Victims' Compensation Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Texas has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Texas Association Against Sexual Assault provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional Texas Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Texas provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Texas also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Texas Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while Texas law provides important protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under Texas law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'Utah' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Utah Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        Utah provides specific protections for survivors of sexual assault and harassment through state laws and dedicated victim services. The state has established legal frameworks that complement federal protections and provide additional rights and resources for survivors.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        Utah's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and comprehensive victim services. The state's legal framework is designed to ensure that survivors have access to justice, support, and resources throughout their recovery process.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Utah Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Utah provides protections against sexual harassment in the workplace through the Utah Antidiscrimination Act. This law prohibits discrimination and harassment based on sex and other protected characteristics in employment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the Utah Antidiscrimination Act, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Utah Antidiscrimination and Labor Division enforces the Antidiscrimination Act and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the division within 180 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Utah Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      Utah colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, Utah institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Utah institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Utah System of Higher Education provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Utah Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      Utah provides comprehensive victim services through the Utah Office for Victims of Crime and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Utah Crime Victims' Reparations Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Utah has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Utah Coalition Against Sexual Assault provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional Utah Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Utah provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Utah also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Utah Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while Utah law provides important protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under Utah law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'Vermont' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Vermont Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        Vermont provides comprehensive protections for survivors of sexual assault and harassment through state laws, constitutional provisions, and dedicated victim services. The state has established a robust legal framework that ensures survivors have access to justice, support, and resources.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        Vermont's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and extensive victim services. The state's legal framework is designed to ensure that survivors are treated with dignity and respect and have access to the information and support they need.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Vermont Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Vermont provides strong protections against sexual harassment in the workplace through the Vermont Fair Employment Practices Act. This comprehensive law prohibits discrimination and harassment based on sex, sexual orientation, gender identity, and other protected characteristics in employment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the Vermont Fair Employment Practices Act, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Vermont Attorney General's Civil Rights Unit enforces the Fair Employment Practices Act and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the unit within 300 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Vermont Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      Vermont colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, Vermont institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Vermont institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Vermont State Colleges System provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Vermont Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      Vermont provides comprehensive victim services through the Vermont Center for Crime Victim Services and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Vermont Crime Victims' Compensation Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Vermont has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Vermont Network Against Domestic and Sexual Violence provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional Vermont Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Vermont provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Vermont also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Vermont Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while Vermont law provides comprehensive protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under Vermont law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'Virginia' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Virginia Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        Virginia provides specific protections for survivors of sexual assault and harassment through state laws and dedicated victim services. The state has established legal frameworks that complement federal protections and provide additional rights and resources for survivors.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        Virginia's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and comprehensive victim services. The state's legal framework is designed to ensure that survivors have access to justice, support, and resources throughout their recovery process.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Virginia Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Virginia provides protections against sexual harassment in the workplace through the Virginia Human Rights Act. This law prohibits discrimination and harassment based on sex and other protected characteristics in employment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the Virginia Human Rights Act, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Virginia Division of Human Rights enforces the Human Rights Act and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the division within 180 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Virginia Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      Virginia colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, Virginia institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Virginia institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The State Council of Higher Education for Virginia provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Virginia Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      Virginia provides comprehensive victim services through the Virginia Criminal Injuries Compensation Fund and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Virginia Criminal Injuries Compensation Fund provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Virginia has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Virginia Sexual and Domestic Violence Action Alliance provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional Virginia Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Virginia provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Virginia also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Virginia Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while Virginia law provides important protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under Virginia law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'Washington' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Washington Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        Washington provides comprehensive protections for survivors of sexual assault and harassment through state laws, constitutional provisions, and dedicated victim services. The state has established a robust legal framework that ensures survivors have access to justice, support, and resources.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        Washington's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and extensive victim services. The state's legal framework is designed to ensure that survivors are treated with dignity and respect and have access to the information and support they need.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Washington Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Washington provides strong protections against sexual harassment in the workplace through the Washington Law Against Discrimination. This comprehensive law prohibits discrimination and harassment based on sex, sexual orientation, gender identity, and other protected characteristics in employment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the Washington Law Against Discrimination, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Washington State Human Rights Commission enforces the Law Against Discrimination and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the commission within 365 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Washington Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      Washington colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, Washington institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Washington institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Washington Student Achievement Council provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Washington Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      Washington provides comprehensive victim services through the Washington Crime Victims' Compensation Program and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Washington Crime Victims' Compensation Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Washington has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Washington Coalition of Sexual Assault Programs provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional Washington Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Washington provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Washington also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Washington Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while Washington law provides comprehensive protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under Washington law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'West Virginia' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">West Virginia Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        West Virginia provides specific protections for survivors of sexual assault and harassment through state laws and dedicated victim services. The state has established legal frameworks that complement federal protections and provide additional rights and resources for survivors.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        West Virginia's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and comprehensive victim services. The state's legal framework is designed to ensure that survivors have access to justice, support, and resources throughout their recovery process.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">West Virginia Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      West Virginia provides protections against sexual harassment in the workplace through the West Virginia Human Rights Act. This law prohibits discrimination and harassment based on sex and other protected characteristics in employment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the West Virginia Human Rights Act, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The West Virginia Human Rights Commission enforces the Human Rights Act and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the commission within 365 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">West Virginia Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      West Virginia colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, West Virginia institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      West Virginia institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The West Virginia Higher Education Policy Commission provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">West Virginia Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      West Virginia provides comprehensive victim services through the West Virginia Crime Victims' Compensation Fund and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The West Virginia Crime Victims' Compensation Fund provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      West Virginia has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The West Virginia Coalition Against Domestic Violence provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional West Virginia Protections</h4>
                    <p className="text-sm leading-relaxed">
                      West Virginia provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      West Virginia also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The West Virginia Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while West Virginia law provides important protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under West Virginia law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'Wisconsin' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Wisconsin Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        Wisconsin provides specific protections for survivors of sexual assault and harassment through state laws and dedicated victim services. The state has established legal frameworks that complement federal protections and provide additional rights and resources for survivors.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        Wisconsin's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and comprehensive victim services. The state's legal framework is designed to ensure that survivors have access to justice, support, and resources throughout their recovery process.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Wisconsin Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Wisconsin provides protections against sexual harassment in the workplace through the Wisconsin Fair Employment Law. This law prohibits discrimination and harassment based on sex and other protected characteristics in employment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the Wisconsin Fair Employment Law, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Wisconsin Department of Workforce Development Equal Rights Division enforces the Fair Employment Law and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the division within 300 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Wisconsin Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      Wisconsin colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, Wisconsin institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Wisconsin institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The University of Wisconsin System provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Wisconsin Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      Wisconsin provides comprehensive victim services through the Wisconsin Crime Victims' Compensation Program and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Wisconsin Crime Victims' Compensation Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Wisconsin has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Wisconsin Coalition Against Sexual Assault provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional Wisconsin Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Wisconsin provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Wisconsin also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Wisconsin Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while Wisconsin law provides important protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under Wisconsin law.
                    </p>
                  </div>
                </div>
              )}

              {region === 'Wyoming' && (
                <div className="space-y-4">
                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Wyoming Rights & Protections Overview</h4>
                    
                    <div className="space-y-3">
                      <p className="text-sm leading-relaxed">
                        Wyoming provides specific protections for survivors of sexual assault and harassment through state laws and dedicated victim services. The state has established legal frameworks that complement federal protections and provide additional rights and resources for survivors.
                      </p>
                      
                      <p className="text-sm leading-relaxed">
                        Wyoming's protections include workplace harassment laws, campus safety requirements, victim rights statutes, and comprehensive victim services. The state's legal framework is designed to ensure that survivors have access to justice, support, and resources throughout their recovery process.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Wyoming Workplace Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Wyoming provides protections against sexual harassment in the workplace through the Wyoming Fair Employment Practices Act. This law prohibits discrimination and harassment based on sex and other protected characteristics in employment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under the Wyoming Fair Employment Practices Act, sexual harassment is defined as unwelcome sexual advances, requests for sexual favors, or other verbal or physical conduct of a sexual nature that affects employment decisions or creates an intimidating, hostile, or offensive work environment.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Employers have a legal obligation to take reasonable steps to prevent sexual harassment and to promptly investigate and address any complaints. This includes having clear anti-harassment policies, providing training to employees and supervisors, and taking appropriate corrective action when harassment is found to have occurred.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Wyoming Department of Workforce Services enforces the Fair Employment Practices Act and provides investigation services for complaints of discrimination and harassment. You can file a complaint with the department within 180 days of the harassment, and they will investigate at no cost to you.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Wyoming Campus Safety Laws</h4>
                    <p className="text-sm leading-relaxed">
                      Wyoming colleges and universities must comply with federal laws such as Title IX and the Clery Act, which establish requirements for addressing sexual assault and harassment on campus. These laws ensure that institutions have clear policies and procedures for preventing and responding to sexual misconduct.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Under federal law, Wyoming institutions must adopt comprehensive policies addressing sexual assault, domestic violence, dating violence, and stalking. These policies must include clear definitions of prohibited conduct, detailed procedures for reporting and investigating complaints, and information about available resources and support services.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Wyoming institutions must also provide prevention and awareness programs for all students and employees, including bystander intervention training. Schools must have trained investigators and adjudicators, and must provide survivors with information about their rights and available resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Wyoming Community College Commission provides oversight of higher education institutions in the state and can provide information about campus safety requirements and resources.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Wyoming Victim Rights & Services</h4>
                    <p className="text-sm leading-relaxed">
                      Wyoming provides comprehensive victim services through the Wyoming Crime Victims' Compensation Program and various victim advocacy organizations. These services are designed to help survivors understand their rights and access appropriate support and resources.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Wyoming Crime Victims' Compensation Program provides financial assistance to victims of violent crimes, including sexual assault. This program can help pay for medical expenses, counseling, lost wages, and other costs related to the crime.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Wyoming has specific laws protecting victim rights, including the right to be informed of court proceedings, the right to be present at court hearings, and the right to be heard at sentencing. The state also provides for victim notification services to keep survivors informed about the status of their cases.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Wyoming Coalition Against Domestic Violence and Sexual Assault provides comprehensive support services to survivors throughout the state. They offer crisis intervention, counseling, legal advocacy, and information about available resources and support services.
                    </p>
                  </div>

                  <div className="bg-white/70 rounded-lg p-6 space-y-4">
                    <h4 className="font-bold text-[#7a6edc] text-lg">Additional Wyoming Protections</h4>
                    <p className="text-sm leading-relaxed">
                      Wyoming provides additional protections and services for survivors of sexual assault. The state has specific laws protecting the confidentiality of victim communications with rape crisis centers and domestic violence shelters, ensuring that survivors can seek help without fear that their information will be disclosed.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Wyoming also has laws protecting survivors from being required to take polygraph tests as a condition of prosecution, and laws ensuring that evidence of a survivor's sexual history is generally inadmissible in court proceedings. The state also provides for the sealing of criminal records in certain circumstances.
                    </p>
                    <p className="text-sm leading-relaxed">
                      The Wyoming Attorney General's Office provides information about victim rights and can help connect survivors with appropriate resources and support services. They also work to ensure that victim rights are respected throughout the criminal justice system.
                    </p>
                    <p className="text-sm leading-relaxed">
                      Remember that while Wyoming law provides important protections, navigating the legal system can be complex. It's important to seek assistance from victim advocates, legal aid organizations, or attorneys who specialize in sexual assault cases to ensure you understand all your rights and options under Wyoming law.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Rights Content Display */}
        {selectedSituation && (
          <div className="bg-white/90 rounded-2xl shadow p-10 max-w-[95%] mx-auto mb-10">
            <RightsStepper
              situation={selectedSituation}
                                onBack={() => {
                    setSelectedSituation(null);
                    // Go back in browser history when clicking back to situations
                    window.history.back();
                  }}
              onComplete={(summary, stepsCompleted) => {
                setRightsSummary(summary);
                setCourageProgress(prev => {
                  const newCompletedSituations = new Set(prev.completedSituations);
                  newCompletedSituations.add(selectedSituation);
                  return {
                    completedSituations: newCompletedSituations,
                    totalSteps: prev.totalSteps + stepsCompleted.total,
                    completedSteps: prev.completedSteps + stepsCompleted.completed
                  };
                });
              }}
              region={region}
            />
          </div>
        )}

        {/* Save & Come Back Feature */}
        <div className="bg-white/90 rounded-2xl shadow p-10 max-w-[95%] mx-auto mb-10">
          <div className="bg-white/90 rounded-xl shadow p-8 flex flex-col gap-4">
                          <h3 className="text-2xl font-bold text-[#7a6edc] mb-4 flex items-center gap-2"><FiUserCheck /> Save & Come Back</h3>
            {selectedSituation && (
              <button
                className="bg-[#b7a4f9] text-white px-6 py-2 rounded font-bold shadow hover:bg-[#a290ee] transition mb-2 w-fit"
                onClick={() => {
                  if (rightsSummary) {
                    handleSaveFlow();
                  } else {
                    // Save just the situation for now
                    const newFlow = { situation: selectedSituation, summary: `Started exploring: ${selectedSituation}` };
                    const updated = [...savedFlows, newFlow];
                    setSavedFlows(updated);
                    localStorage.setItem('rightsNavigatorSavedFlows', JSON.stringify(updated));
                  }
                }}
              >
                {rightsSummary ? 'Bookmark This Rights Flow' : 'Bookmark This Situation'}
              </button>
            )}
            {savedFlows.length > 0 ? (
              <div className="flex flex-col gap-4">
                <h4 className="text-lg font-semibold text-[#7a6edc]">Your Bookmarked Flows:</h4>
                <ul className="space-y-4">
                  {savedFlows.map((flow, idx) => (
                    <li key={idx} className="bg-[#f0ebff] rounded-xl p-4 flex flex-col gap-2">
                      <div className="font-bold text-[#7a6edc]">{flow.situation}</div>
                      <pre className="text-[#7a6edc] whitespace-pre-wrap text-sm mb-2">{flow.summary}</pre>
                      <div className="flex gap-2">
                        <button
                          className="bg-[#e6f9f0] text-[#7a6edc] px-4 py-1 rounded font-bold shadow hover:bg-[#d1f5e0] transition flex items-center gap-1"
                          onClick={() => navigator.clipboard.writeText(flow.summary)}
                        >
                          <FiCopy className="w-3 h-3" />
                          Copy
                        </button>
                        <button
                          className="bg-[#e6f9f0] text-[#7a6edc] px-4 py-1 rounded font-bold shadow hover:bg-[#d1f5e0] transition flex items-center gap-1"
                          onClick={() => {
                            const blob = new Blob([flow.summary], { type: 'text/plain' });
                            const url = URL.createObjectURL(blob);
                            const a = document.createElement('a');
                            a.href = url;
                            a.download = `${flow.situation}-rights-summary.txt`;
                            a.click();
                            URL.revokeObjectURL(url);
                          }}
                        >
                          <FiDownload className="w-3 h-3" />
                          Download
                        </button>
                        <button
                          className="bg-[#f87171] text-white px-4 py-1 rounded font-bold shadow hover:bg-[#ef4444] transition flex items-center gap-1"
                          onClick={() => handleRemoveFlow(idx)}
                        >
                          <FiTrash2 className="w-3 h-3" />
                          Remove
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="text-gray-700">No bookmarked flows yet. Complete a rights path and bookmark it for later.</div>
            )}
            {!isLoggedIn && (
              <div className="text-gray-500 text-sm mt-4">Login required for email/save for later. (Feature coming soon!)</div>
            )}
          </div>
        </div>
      </main>
      
      {/* Notification */}
      {showNotification && (
        <div className="fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 flex items-center gap-2 animate-bounce">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
          </svg>
          {notificationMessage}
        </div>
      )}
    </div>
  );
}

// Stepper component for rights guidance
function RightsStepper({ situation, onBack, onComplete, region }: { situation: string; onBack: () => void; onComplete: (summary: string, stepsCompleted: { total: number; completed: number }) => void; region?: string }) {
  const steps = rightsFlows[situation] || [];
  console.log('RightsStepper received:', { situation, steps: steps.length, availableFlows: Object.keys(rightsFlows) });
  console.log('RightsStepper onBack function:', onBack);
  const [step, setStep] = useState(0);
  const [skipped, setSkipped] = useState<number[]>([]);
  const [completed, setCompleted] = useState(false);
  const [isPlayingStepAudio, setIsPlayingStepAudio] = useState(false);

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep((s) => s + 1);
    } else {
      setCompleted(true);
      // Generate summary
      const summary = `Rights Pathway: ${situation}\n\n` +
        steps.map((s, i) => skipped.includes(i) ? '' : `• ${s.title}:\n${s.content}\n`).join('');
      onComplete(summary.trim(), { total: steps.length, completed: steps.length - skipped.length });
    }
  };
  const handleBack = () => setStep((s) => Math.max(s - 1, 0));
  const handleSkip = () => {
    setSkipped((prev) => [...prev, step]);
    handleNext();
  };

  const speakStepContent = (stepContent: string) => {
    // Stop any currently playing audio
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }

    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(stepContent);
      
      // Configure speech settings
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      utterance.volume = 1.0;
      
      // Try to find a good voice
      const voices = window.speechSynthesis.getVoices();
      const preferredVoice = voices.find(voice => 
        voice.lang.includes('en') && voice.name.includes('Female')
      ) || voices.find(voice => voice.lang.includes('en')) || voices[0];
      
      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }

      // Event handlers
      utterance.onstart = () => {
        setIsPlayingStepAudio(true);
      };

      utterance.onend = () => {
        setIsPlayingStepAudio(false);
      };

      utterance.onerror = () => {
        setIsPlayingStepAudio(false);
      };

      // Speak the text
      window.speechSynthesis.speak(utterance);
    }
  };

  const stopStepAudio = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsPlayingStepAudio(false);
    }
  };

  if (!steps.length) return null;
  
  if (completed) {
    return (
      <div className="w-full">
        <h2 className="text-2xl font-bold text-[#7a6edc] mb-4">Completed: {situation}</h2>
        <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-6">
          <h3 className="text-xl font-bold text-green-700 mb-2">✓ Rights Flow Completed</h3>
          <p className="text-green-600">You've completed the rights flow for this situation.</p>
        </div>
        <div className="flex flex-wrap gap-4 mt-2">
          <button
            className="bg-[#b7a4f9] text-white px-6 py-3 rounded-xl font-bold shadow hover:bg-[#a290ee] transition"
            onClick={onBack}
          >
            <FiArrowLeft className="w-4 h-4 inline mr-2" />
            Back to Situations
          </button>
        </div>
      </div>
    );
  }

  // Render different UI layouts based on scenario type
  const renderScenarioLayout = () => {
    const currentStep = steps[step];
    
    switch(situation) {
      case 'Reporting to Police':
        // Step-by-step process layout with numbered cards
        return (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-[#f0ebff] to-[#e6f9f0] rounded-2xl p-8 border-l-4 border-[#7a6edc]">
              <div className="flex items-start gap-4">
                <div className="bg-[#7a6edc] text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl shrink-0">
                  {step + 1}
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-[#7a6edc] mb-3">{currentStep.title}</h3>
                  <div className="bg-white/70 rounded-lg p-4">
                    <p className="text-lg text-gray-700 leading-relaxed">{currentStep.content}</p>
                  </div>
                </div>
                <button
                  className={`p-3 rounded-full transition ${
                    isPlayingStepAudio
                      ? 'bg-[#7a6edc] text-white hover:bg-[#6f61c0]'
                      : 'bg-white/80 text-[#7a6edc] hover:bg-white'
                  }`}
                  onClick={() => {
                    if (isPlayingStepAudio) {
                      stopStepAudio();
                    } else {
                      speakStepContent(`${currentStep.title}: ${currentStep.content}`);
                    }
                  }}
                  title={isPlayingStepAudio ? 'Stop Audio' : 'Listen to this step'}
                >
                  <FiPlay className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        );

      case 'Talking to a School/Workplace':
        // Information cards layout with icons
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-8 border-2 border-[#e6f9f0]">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-[#e6f9f0] p-3 rounded-full">
                  <FiInfo className="w-8 h-8 text-[#7a6edc]" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-[#7a6edc]">{currentStep.title}</h3>
                  <div className="w-16 h-1 bg-[#7a6edc] rounded-full mt-2"></div>
                </div>
              </div>
              <div className="bg-[#f0ebff] rounded-xl p-6">
                <p className="text-lg text-gray-700 leading-relaxed">{currentStep.content}</p>
              </div>
              <div className="flex justify-end mt-4">
                <button
                  className={`p-3 rounded-full transition ${
                    isPlayingStepAudio
                      ? 'bg-[#7a6edc] text-white hover:bg-[#6f61c0]'
                      : 'bg-[#e6f9f0] text-[#7a6edc] hover:bg-[#d1f5e0]'
                  }`}
                  onClick={() => {
                    if (isPlayingStepAudio) {
                      stopStepAudio();
                    } else {
                      speakStepContent(`${currentStep.title}: ${currentStep.content}`);
                    }
                  }}
                  title={isPlayingStepAudio ? 'Stop Audio' : 'Listen to this step'}
                >
                  <FiPlay className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        );

      case 'Visiting a Hospital or Clinic':
        // Medical-style layout with health icons
        return (
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-[#f0ebff] via-white to-[#e6f9f0] rounded-2xl p-8">
              <div className="text-center mb-6">
                <div className="bg-[#7a6edc] p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <FiHeart className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-[#7a6edc]">{currentStep.title}</h3>
              </div>
              <div className="bg-white/80 rounded-xl p-6 shadow-sm">
                <p className="text-lg text-gray-700 leading-relaxed text-center">{currentStep.content}</p>
              </div>
              <div className="flex justify-center mt-6">
                <button
                  className={`p-3 rounded-full transition ${
                    isPlayingStepAudio
                      ? 'bg-[#7a6edc] text-white hover:bg-[#6f61c0]'
                      : 'bg-[#e6f9f0] text-[#7a6edc] hover:bg-[#d1f5e0]'
                  }`}
                  onClick={() => {
                    if (isPlayingStepAudio) {
                      stopStepAudio();
                    } else {
                      speakStepContent(`${currentStep.title}: ${currentStep.content}`);
                    }
                  }}
                  title={isPlayingStepAudio ? 'Stop Audio' : 'Listen to this step'}
                >
                  <FiPlay className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        );

      case 'Immigration Concerns':
        // Legal document style layout
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-8 border-l-8 border-[#7a6edc]">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="bg-[#7a6edc] p-2 rounded">
                    <FiShield className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#7a6edc]">{currentStep.title}</h3>
                </div>
                <div className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                  Legal Rights
                </div>
              </div>
              <div className="bg-[#f0ebff] rounded-lg p-6 border-l-4 border-[#7a6edc]">
                <p className="text-lg text-gray-700 leading-relaxed">{currentStep.content}</p>
              </div>
              <div className="flex justify-end mt-4">
                <button
                  className={`p-3 rounded-full transition ${
                    isPlayingStepAudio
                      ? 'bg-[#7a6edc] text-white hover:bg-[#6f61c0]'
                      : 'bg-[#e6f9f0] text-[#7a6edc] hover:bg-[#d1f5e0]'
                  }`}
                  onClick={() => {
                    if (isPlayingStepAudio) {
                      stopStepAudio();
                    } else {
                      speakStepContent(`${currentStep.title}: ${currentStep.content}`);
                    }
                  }}
                  title={isPlayingStepAudio ? 'Stop Audio' : 'Listen to this step'}
                >
                  <FiPlay className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        );

      case 'Campus Title IX':
        // Academic/educational layout
        return (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-[#e6f9f0] to-[#f0ebff] rounded-2xl p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-[#7a6edc] p-3 rounded-lg">
                  <FiBookOpen className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-[#7a6edc]">{currentStep.title}</h3>
                  <p className="text-sm text-gray-600">Campus Rights & Procedures</p>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white/80 rounded-xl p-6">
                  <h4 className="font-bold text-[#7a6edc] mb-3">Key Information</h4>
                  <p className="text-lg text-gray-700 leading-relaxed">{currentStep.content}</p>
                </div>
                <div className="bg-[#f0ebff] rounded-xl p-6 flex items-center justify-center">
                  <button
                    className={`p-4 rounded-full transition ${
                      isPlayingStepAudio
                        ? 'bg-[#7a6edc] text-white hover:bg-[#6f61c0]'
                        : 'bg-[#e6f9f0] text-[#7a6edc] hover:bg-[#d1f5e0]'
                    }`}
                    onClick={() => {
                      if (isPlayingStepAudio) {
                        stopStepAudio();
                      } else {
                        speakStepContent(`${currentStep.title}: ${currentStep.content}`);
                      }
                    }}
                    title={isPlayingStepAudio ? 'Stop Audio' : 'Listen to this step'}
                  >
                    <FiPlay className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        );

      case "I'm not sure yet (general rights)":
        // Supportive, gentle layout
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="text-center mb-6">
                <div className="bg-[#e6f9f0] p-4 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                  <FiHeart className="w-10 h-10 text-[#7a6edc]" />
                </div>
                <h3 className="text-2xl font-bold text-[#7a6edc] mb-2">{currentStep.title}</h3>
                <div className="w-24 h-1 bg-[#7a6edc] rounded-full mx-auto"></div>
              </div>
              <div className="bg-gradient-to-r from-[#f0ebff] to-[#e6f9f0] rounded-xl p-8 text-center">
                <p className="text-lg text-gray-700 leading-relaxed">{currentStep.content}</p>
              </div>
              <div className="flex justify-center mt-6">
                <button
                  className={`p-4 rounded-full transition ${
                    isPlayingStepAudio
                      ? 'bg-[#7a6edc] text-white hover:bg-[#6f61c0]'
                      : 'bg-[#e6f9f0] text-[#7a6edc] hover:bg-[#d1f5e0]'
                  }`}
                  onClick={() => {
                    if (isPlayingStepAudio) {
                      stopStepAudio();
                    } else {
                      speakStepContent(`${currentStep.title}: ${currentStep.content}`);
                    }
                  }}
                  title={isPlayingStepAudio ? 'Stop Audio' : 'Listen to this step'}
                >
                  <FiPlay className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>
        );

      default:
        // Fallback to original layout
        return (
          <div className="bg-[#f0ebff] rounded-xl p-6 mb-4">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-[#7a6edc] mb-2">{currentStep.title}</h3>
                <p className="text-lg text-gray-700">{currentStep.content}</p>
              </div>
              <button
                className={`ml-4 p-2 rounded-lg transition ${
                  isPlayingStepAudio
                    ? 'bg-[#7a6edc] text-white hover:bg-[#6f61c0]'
                    : 'bg-[#e6f9f0] text-[#7a6edc] hover:bg-[#d1f5e0]'
                }`}
                onClick={() => {
                  if (isPlayingStepAudio) {
                    stopStepAudio();
                  } else {
                    speakStepContent(`${currentStep.title}: ${currentStep.content}`);
                  }
                }}
                title={isPlayingStepAudio ? 'Stop Audio' : 'Listen to this step'}
              >
                <FiPlay className="w-5 h-5" />
              </button>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="w-full">
      <h2 className="text-2xl font-bold text-[#7a6edc] mb-4">Your Rights: {situation}</h2>
      {region && region !== 'Default' && (
        <div className="text-[#7a6edc] font-semibold mb-2">Region: {region}</div>
      )}
      <div className="flex flex-col gap-6">
        {renderScenarioLayout()}
        <div className="flex flex-wrap gap-4 mt-2">
          <button
            className="bg-[#b7a4f9] text-white px-6 py-3 rounded-xl font-bold shadow hover:bg-[#a290ee] transition"
            onClick={handleNext}
            disabled={step === steps.length - 1}
          >
            {step === steps.length - 1 ? 'Finish' : 'Next'}
          </button>
          <button
            className="bg-[#e6f9f0] text-[#7a6edc] px-6 py-3 rounded-xl font-bold shadow hover:bg-[#d1f5e0] transition"
            onClick={handleBack}
            disabled={step === 0}
          >
            Back
          </button>
          <button
            className="bg-[#f0ebff] text-[#7a6edc] px-6 py-3 rounded-xl font-bold shadow hover:bg-[#e6d7fa] transition"
            onClick={handleSkip}
            disabled={step === steps.length - 1}
          >
            Skip
          </button>
          <button
            className="text-[#b7a4f9] underline flex items-center gap-2"
            onClick={onBack}
          >
            <FiArrowLeft className="w-4 h-4" />
            Back to Situations
          </button>
        </div>
        <div className="text-gray-500 text-sm mt-2 flex items-center gap-2">
          <FiNavigation className="w-4 h-4" />
          You can skip or hide any section.
        </div>
      </div>
    </div>
  );
} 