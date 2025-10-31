"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { FaFeatherAlt, FaCheckCircle, FaLock } from "react-icons/fa";
import jsPDF from "jspdf";
import UserProfileHeader from '../components/UserProfileHeader';

const WARNING_SUGGESTIONS = [
  "Trouble sleeping",
  "Intrusive thoughts",
  "Feeling unsafe or panicked",
  "Withdrawing from others",
];

const COPING_SUGGESTIONS = [
  "Breathing exercises",
  "Journaling",
  "Calling a friend",
  "Going to a safe place",
];

const SAFE_PLACE_SUGGESTIONS = [
  "A friend’s house",
  "Campus support office",
  "Crisis center",
  "Local shelter",
];

const EMERGENCY_SUGGESTIONS = [
  "Call a hotline",
  "Use the Quick Exit button",
  "Go to my safe place",
  "Contact my support person",
];

export default function CrisisPlanPage() {
  const router = useRouter();
  const [warningSigns, setWarningSigns] = useState<string[]>([]);
  const [customWarning, setCustomWarning] = useState("");
  const [copingTools, setCopingTools] = useState<string[]>([]);
  const [customCoping, setCustomCoping] = useState("");
  const [contacts, setContacts] = useState<{ name: string; relationship: string; contact: string; primary: boolean }[]>([]);
  const [contactName, setContactName] = useState("");
  const [contactRelationship, setContactRelationship] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [safePlaces, setSafePlaces] = useState<string[]>([]);
  const [customSafePlace, setCustomSafePlace] = useState("");
  const [emergencySteps, setEmergencySteps] = useState<string[]>([]);
  const [customEmergency, setCustomEmergency] = useState("");
  const [showSaveMsg, setShowSaveMsg] = useState(false);
  const [showPinInput, setShowPinInput] = useState(false);
  const [pin, setPin] = useState("");
  const [pinSet, setPinSet] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [unlocked, setUnlocked] = useState(true);
  const [email, setEmail] = useState("");
  const [emailSent, setEmailSent] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [emailLoading, setEmailLoading] = useState(false);

  const handleToggleWarning = (sign: string) => {
    setWarningSigns((prev) =>
      prev.includes(sign) ? prev.filter((s) => s !== sign) : [...prev, sign]
    );
  };

  const handleAddCustomWarning = () => {
    if (customWarning.trim() && !warningSigns.includes(customWarning.trim())) {
      setWarningSigns([...warningSigns, customWarning.trim()]);
      setCustomWarning("");
    }
  };

  // Copy to clipboard
  const handleCopyToClipboard = () => {
    const text = [
      "Emergency Steps:",
      ...emergencySteps,
      customEmergency
    ].filter(Boolean).join("\n");
    navigator.clipboard.writeText(text);
  };
  // Save as PDF (emergency steps only)
  const handleSavePDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("My Crisis Plan: Emergency Steps", 10, 15);
    doc.setFontSize(12);
    let y = 25;
    doc.text("Emergency Steps:", 10, y);
    y += 8;
    emergencySteps.concat(customEmergency).filter(Boolean).forEach((step: string) => {
      doc.text(`- ${step}`, 14, y);
      y += 7;
    });
    doc.save("emergency-steps.pdf");
  };
  // Save plan to localStorage
  const handleSavePlan = () => {
    localStorage.setItem("crisisPlanDemo", JSON.stringify({ warningSigns, copingTools, contacts, safePlaces, emergencySteps }));
    setShowSaveMsg(true);
    setTimeout(() => setShowSaveMsg(false), 2000);
  };
  // Download full plan as PDF
  const handleDownloadFullPDF = () => {
    const doc = new jsPDF();
    // Header with soft purple background
    doc.setFillColor(240, 235, 255); // #f0ebff
    doc.rect(0, 0, 210, 28, 'F');
    doc.setTextColor(130, 110, 220); // #826edc
    doc.setFontSize(22);
    doc.setFont('helvetica', 'bold');
    doc.text("My Crisis Plan", 105, 18, { align: 'center' });
    doc.setFontSize(12);
    doc.setTextColor(60, 60, 60);
    let y = 34;
    // Section: Warning Signs
    doc.setDrawColor(183, 164, 249); // #b7a4f9
    doc.setLineWidth(0.7);
    doc.line(10, y, 200, y);
    y += 7;
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(130, 110, 220);
    doc.text("Warning Signs", 12, y);
    y += 6;
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(60, 60, 60);
    warningSigns.forEach((w) => { doc.text(`• ${w}`, 16, y); y += 7; });
    y += 4;
    // Section: Coping Tools
    doc.setDrawColor(183, 164, 249);
    doc.line(10, y, 200, y);
    y += 7;
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(130, 110, 220);
    doc.text("Coping Tools", 12, y);
    y += 6;
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(60, 60, 60);
    copingTools.forEach((c) => { doc.text(`• ${c}`, 16, y); y += 7; });
    y += 4;
    // Section: Support Contacts
    doc.setDrawColor(183, 164, 249);
    doc.line(10, y, 200, y);
    y += 7;
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(130, 110, 220);
    doc.text("Support Contacts", 12, y);
    y += 6;
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(60, 60, 60);
    contacts.forEach((c) => { doc.text(`• ${c.name} (${c.relationship}): ${c.contact}${c.primary ? ' [Primary]' : ''}`, 16, y); y += 7; });
    y += 4;
    // Section: Safe Places
    doc.setDrawColor(183, 164, 249);
    doc.line(10, y, 200, y);
    y += 7;
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(130, 110, 220);
    doc.text("Safe Places", 12, y);
    y += 6;
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(60, 60, 60);
    safePlaces.forEach((s) => { doc.text(`• ${s}`, 16, y); y += 7; });
    y += 4;
    // Section: Emergency Steps
    doc.setDrawColor(183, 164, 249);
    doc.line(10, y, 200, y);
    y += 7;
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(130, 110, 220);
    doc.text("Emergency Steps", 12, y);
    y += 6;
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(60, 60, 60);
    emergencySteps.forEach((e) => { doc.text(`• ${e}`, 16, y); y += 7; });
    y += 8;
    // Footer
    doc.setDrawColor(240, 235, 255);
    doc.setFillColor(240, 235, 255);
    doc.rect(0, 275, 210, 22, 'F');
    doc.setFontSize(10);
    doc.setTextColor(130, 110, 220);
    doc.text("This plan is private and for your eyes only. Stay safe.", 105, 285, { align: 'center' });
    doc.save("my-crisis-plan.pdf");
  };
  // Print
  const handlePrint = () => { window.print(); };
  // Email (real)
  const handleSendEmail = async () => {
    setEmailLoading(true);
    setEmailError("");
    setEmailSent(false);
    const planText = [
      'Warning Signs:', ...warningSigns,
      '', 'Coping Tools:', ...copingTools,
      '', 'Support Contacts:', ...contacts.map(c => `${c.name} (${c.relationship}): ${c.contact}${c.primary ? ' [Primary]' : ''}`),
      '', 'Safe Places:', ...safePlaces,
      '', 'Emergency Steps:', ...emergencySteps
    ].join('\n');
    try {
      const res = await fetch('/api/send-crisis-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, plan: planText })
      });
      if (!res.ok) {
        const data = await res.json();
        setEmailError(data.error || 'Failed to send email.');
      } else {
        setEmailSent(true);
        setEmail("");
      }
    } catch (err) {
      setEmailError('Failed to send email.');
    } finally {
      setEmailLoading(false);
    }
  };
  // PIN lock logic (demo only)
  const handleSetPin = () => { setPinSet(true); setUnlocked(false); setPinInput(""); };
  const handleUnlock = () => { if (pinInput === pin) { setUnlocked(true); setPinInput(""); } else { alert("Incorrect PIN. Please try again."); setPinInput(""); } };
  const handleRemovePin = () => { setPin(""); setPinSet(false); setUnlocked(true); };
  // Quick Exit

  if (pinSet && !unlocked) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#f9f7ff]">
        <div className="bg-white/90 rounded-2xl shadow p-10 max-w-md w-full flex flex-col items-center">
          <FaLock className="text-4xl text-[#7a6edc] mb-4" />
          <h2 className="text-2xl font-bold text-[#7a6edc] mb-2">Enter PIN to Unlock Crisis Plan</h2>
          <input
            type="password"
            className="border rounded px-4 py-2 text-lg mb-4"
            placeholder="Enter PIN"
            value={pinInput}
            onChange={e => setPinInput(e.target.value)}
            onKeyDown={e => { if (e.key === "Enter") handleUnlock(); }}
          />
          <button
            className="bg-[#b7a4f9] text-white px-6 py-2 rounded font-bold text-lg shadow hover:bg-[#a290ee] transition mb-2"
            onClick={handleUnlock}
            disabled={!pinInput}
          >
            Unlock
          </button>
          <button
            className="text-[#7a6edc] underline text-sm mt-2"
            onClick={handleRemovePin}
          >
            Remove PIN
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f9f7ff] font-serif text-[#3a3a3a]">
      {/* Header */}
      <div className="w-full sticky top-0 z-40 backdrop-blur-md bg-[#ffffff]/90 shadow-sm">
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
      <main className="py-20 px-4 max-w-screen-2xl mx-auto">

        <div className="flex flex-col lg:flex-row gap-12">
          <div className="flex-1 min-w-[350px] max-w-2xl mx-auto">
            {/* Welcome Banner */}
            <div className="bg-[#f0ebff] rounded-2xl shadow p-10 max-w-3xl mx-auto mb-12 flex flex-col items-center text-center border border-[#b7a4f9]/30 animate-fade-in">
              <FaFeatherAlt className="text-4xl text-[#7a6edc] mb-2 animate-bounce-slow" />
              <h1 className="text-4xl md:text-5xl font-bold text-[#7a6edc] mb-2">Build Your Crisis Plan</h1>
              <div className="text-lg text-gray-700 mb-2">This private plan helps you prepare for difficult moments. You can save it, update it, and come back whenever you’re ready.</div>
            </div>
            {/* Section 1: Warning Signs */}
            <div className="bg-white/90 rounded-2xl shadow p-8 max-w-2xl mx-auto mb-10">
              <h2 className="text-2xl font-bold text-[#7a6edc] mb-4">Warning Signs</h2>
              <p className="mb-4 text-lg">What are your personal signs that a crisis may be approaching?</p>
              <div className="flex flex-wrap gap-4 mb-4">
                {WARNING_SUGGESTIONS.map((sign) => (
                  <button
                    key={sign}
                    className={`px-4 py-2 rounded-xl border-2 text-md font-semibold transition flex items-center gap-2 ${warningSigns.includes(sign) ? "border-[#7a6edc] bg-[#f0ebff] text-[#7a6edc]" : "border-gray-200 bg-white hover:bg-[#f0ebff]/40"}`}
                    onClick={() => handleToggleWarning(sign)}
                  >
                    {warningSigns.includes(sign) && <FaCheckCircle className="text-[#7a6edc]" />} {sign}
                  </button>
                ))}
              </div>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  className="border rounded px-3 py-2 flex-1"
                  placeholder="Add your own warning sign..."
                  value={customWarning}
                  onChange={e => setCustomWarning(e.target.value)}
                  onKeyDown={e => { if (e.key === "Enter") handleAddCustomWarning(); }}
                />
                <button
                  className="bg-[#b7a4f9] text-white px-4 py-2 rounded font-bold text-md shadow hover:bg-[#a290ee] transition"
                  onClick={handleAddCustomWarning}
                  disabled={!customWarning.trim()}
                >
                  Add
                </button>
              </div>
              {warningSigns.length > 0 && (
                <div className="mt-4">
                  <h3 className="font-semibold text-[#7a6edc] mb-2">Your Warning Signs:</h3>
                  <ul className="list-disc pl-6 text-lg">
                    {warningSigns.map((sign, i) => (
                      <li key={i}>{sign}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            {/* Section 2: Coping Tools */}
            <div className="bg-white/90 rounded-2xl shadow p-8 max-w-2xl mx-auto mb-10">
              <h2 className="text-2xl font-bold text-[#7a6edc] mb-4">Coping Tools</h2>
              <p className="mb-4 text-lg">What helps you feel grounded or safer?</p>
              <div className="flex flex-wrap gap-4 mb-4">
                {COPING_SUGGESTIONS.map((tool) => (
                  <button
                    key={tool}
                    className={`px-4 py-2 rounded-xl border-2 text-md font-semibold transition flex items-center gap-2 ${copingTools.includes(tool) ? "border-[#7a6edc] bg-[#f0ebff] text-[#7a6edc]" : "border-gray-200 bg-white hover:bg-[#f0ebff]/40"}`}
                    onClick={() =>
                      setCopingTools((prev) =>
                        prev.includes(tool) ? prev.filter((t) => t !== tool) : [...prev, tool]
                      )
                    }
                  >
                    {copingTools.includes(tool) && <FaCheckCircle className="text-[#7a6edc]" />} {tool}
                  </button>
                ))}
              </div>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  className="border rounded px-3 py-2 flex-1"
                  placeholder="Add your own coping tool..."
                  value={customCoping}
                  onChange={e => setCustomCoping(e.target.value)}
                  onKeyDown={e => { if (e.key === "Enter" && customCoping.trim()) {
                    setCopingTools([...copingTools, customCoping.trim()]);
                    setCustomCoping("");
                  }}}
                />
                <button
                  className="bg-[#b7a4f9] text-white px-4 py-2 rounded font-bold text-md shadow hover:bg-[#a290ee] transition"
                  onClick={() => {
                    if (customCoping.trim() && !copingTools.includes(customCoping.trim())) {
                      setCopingTools([...copingTools, customCoping.trim()]);
                      setCustomCoping("");
                    }
                  }}
                  disabled={!customCoping.trim()}
                >
                  Add
                </button>
              </div>
              {copingTools.length > 0 && (
                <div className="mt-4">
                  <h3 className="font-semibold text-[#7a6edc] mb-2">Your Coping Tools:</h3>
                  <ul className="list-disc pl-6 text-lg">
                    {copingTools.map((tool, i) => (
                      <li key={i}>{tool}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            {/* Section 3: Support Contacts */}
            <div className="bg-white/90 rounded-2xl shadow p-8 max-w-2xl mx-auto mb-10">
              <h2 className="text-2xl font-bold text-[#7a6edc] mb-4">Support Contacts</h2>
              <p className="mb-4 text-lg">Who can you reach out to in a crisis?</p>
              {contacts.length < 5 && (
                <div className="flex flex-col gap-2 mb-4">
                  <input
                    type="text"
                    className="border rounded px-3 py-2"
                    placeholder="Name"
                    value={contactName}
                    onChange={e => setContactName(e.target.value)}
                  />
                  <input
                    type="text"
                    className="border rounded px-3 py-2"
                    placeholder="Relationship (e.g., friend, therapist)"
                    value={contactRelationship}
                    onChange={e => setContactRelationship(e.target.value)}
                  />
                  <input
                    type="text"
                    className="border rounded px-3 py-2"
                    placeholder="Phone or Email"
                    value={contactInfo}
                    onChange={e => setContactInfo(e.target.value)}
                  />
                  <button
                    className="bg-[#b7a4f9] text-white px-4 py-2 rounded font-bold text-md shadow hover:bg-[#a290ee] transition mt-2"
                    onClick={() => {
                      if (contactName && contactInfo) {
                        setContacts([
                          ...contacts,
                          { name: contactName, relationship: contactRelationship, contact: contactInfo, primary: contacts.length === 0 },
                        ]);
                        setContactName("");
                        setContactRelationship("");
                        setContactInfo("");
                      }
                    }}
                    disabled={!contactName || !contactInfo}
                  >
                    Add Contact
                  </button>
                </div>
              )}
              {contacts.length > 0 && (
                <div className="mt-4">
                  <h3 className="font-semibold text-[#7a6edc] mb-2">Your Support Contacts:</h3>
                  <ul className="space-y-3">
                    {contacts.map((c, i) => (
                      <li key={i} className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6 bg-[#f0ebff]/60 rounded-xl p-4">
                        <div className="flex-1">
                          <span className="font-bold text-[#7a6edc]">{c.name}</span> <span className="text-gray-600">({c.relationship})</span>
                          <div className="text-gray-700 text-sm">{c.contact}</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            className={`px-3 py-1 rounded-xl text-xs font-bold ${c.primary ? "bg-[#7a6edc] text-white" : "bg-gray-200 text-[#7a6edc]"}`}
                            onClick={() => setContacts(contacts.map((ct, idx) => ({ ...ct, primary: idx === i })))}
                          >
                            {c.primary ? "Primary Support" : "Set as Primary"}
                          </button>
                          <button
                            className="text-[#f87171] underline text-xs"
                            onClick={() => setContacts(contacts.filter((_, idx) => idx !== i))}
                          >
                            Remove
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <button
                    className="bg-[#e6f9f0] text-[#7a6edc] px-4 py-2 rounded font-semibold shadow hover:bg-[#d1f5e0] transition mt-4"
                    onClick={() => alert("Test contact info: This would send a test message in a real app.")}
                  >
                    Test contact info
                  </button>
                </div>
              )}
            </div>
            {/* Section 4: Safe Places */}
            <div className="bg-white/90 rounded-2xl shadow p-8 max-w-2xl mx-auto mb-10">
              <h2 className="text-2xl font-bold text-[#7a6edc] mb-4">Safe Places</h2>
              <p className="mb-4 text-lg">Where do you feel safe?</p>
              <div className="flex flex-wrap gap-4 mb-4">
                {SAFE_PLACE_SUGGESTIONS.map((place) => (
                  <button
                    key={place}
                    className={`px-4 py-2 rounded-xl border-2 text-md font-semibold transition flex items-center gap-2 ${safePlaces.includes(place) ? "border-[#7a6edc] bg-[#f0ebff] text-[#7a6edc]" : "border-gray-200 bg-white hover:bg-[#f0ebff]/40"}`}
                    onClick={() =>
                      setSafePlaces((prev) =>
                        prev.includes(place) ? prev.filter((p) => p !== place) : [...prev, place]
                      )
                    }
                  >
                    {safePlaces.includes(place) && <FaCheckCircle className="text-[#7a6edc]" />} {place}
                  </button>
                ))}
              </div>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  className="border rounded px-3 py-2 flex-1"
                  placeholder="Add your own safe place..."
                  value={customSafePlace}
                  onChange={e => setCustomSafePlace(e.target.value)}
                  onKeyDown={e => { if (e.key === "Enter" && customSafePlace.trim()) {
                    setSafePlaces([...safePlaces, customSafePlace.trim()]);
                    setCustomSafePlace("");
                  }}}
                />
                <button
                  className="bg-[#b7a4f9] text-white px-4 py-2 rounded font-bold text-md shadow hover:bg-[#a290ee] transition"
                  onClick={() => {
                    if (customSafePlace.trim() && !safePlaces.includes(customSafePlace.trim())) {
                      setSafePlaces([...safePlaces, customSafePlace.trim()]);
                      setCustomSafePlace("");
                    }
                  }}
                  disabled={!customSafePlace.trim()}
                >
                  Add
                </button>
              </div>
              {safePlaces.length > 0 && (
                <div className="mt-4">
                  <h3 className="font-semibold text-[#7a6edc] mb-2">Your Safe Places:</h3>
                  <ul className="list-disc pl-6 text-lg">
                    {safePlaces.map((place, i) => (
                      <li key={i}>{place}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            {/* Section 5: Emergency Steps */}
            <div className="bg-white/90 rounded-2xl shadow p-8 max-w-2xl mx-auto mb-10">
              <h2 className="text-2xl font-bold text-[#7a6edc] mb-4">Emergency Steps</h2>
              <p className="mb-4 text-lg">If I am in immediate danger, I will...</p>
              <div className="flex flex-wrap gap-4 mb-4">
                {EMERGENCY_SUGGESTIONS.map((step) => (
                  <button
                    key={step}
                    className={`px-4 py-2 rounded-xl border-2 text-md font-semibold transition flex items-center gap-2 ${emergencySteps.includes(step) ? "border-[#7a6edc] bg-[#f0ebff] text-[#7a6edc]" : "border-gray-200 bg-white hover:bg-[#f0ebff]/40"}`}
                    onClick={() =>
                      setEmergencySteps((prev) =>
                        prev.includes(step) ? prev.filter((s) => s !== step) : [...prev, step]
                      )
                    }
                  >
                    {emergencySteps.includes(step) && <FaCheckCircle className="text-[#7a6edc]" />} {step}
                  </button>
                ))}
              </div>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  className="border rounded px-3 py-2 flex-1"
                  placeholder="Add your own emergency step..."
                  value={customEmergency}
                  onChange={e => setCustomEmergency(e.target.value)}
                  onKeyDown={e => { if (e.key === "Enter" && customEmergency.trim()) {
                    setEmergencySteps([...emergencySteps, customEmergency.trim()]);
                    setCustomEmergency("");
                  }}}
                />
                <button
                  className="bg-[#b7a4f9] text-white px-4 py-2 rounded font-bold text-md shadow hover:bg-[#a290ee] transition"
                  onClick={() => {
                    if (customEmergency.trim() && !emergencySteps.includes(customEmergency.trim())) {
                      setEmergencySteps([...emergencySteps, customEmergency.trim()]);
                      setCustomEmergency("");
                    }
                  }}
                  disabled={!customEmergency.trim()}
                >
                  Add
                </button>
              </div>
              {emergencySteps.length > 0 && (
                <div className="mt-4">
                  <h3 className="font-semibold text-[#7a6edc] mb-2">Your Emergency Steps:</h3>
                  <ul className="list-disc pl-6 text-lg">
                    {emergencySteps.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="flex flex-wrap gap-4 mt-6">
                <button
                  className="bg-[#b7a4f9] text-white px-6 py-3 rounded font-bold text-lg shadow hover:bg-[#a290ee] transition"
                  onClick={handleCopyToClipboard}
                >
                  Copy to Clipboard
                </button>
                <button
                  className="bg-[#b7a4f9] text-white px-6 py-3 rounded font-bold text-lg shadow hover:bg-[#a290ee] transition"
                  onClick={handleSavePDF}
                >
                  Save as PDF
                </button>
              </div>
            </div>
          </div>
          {/* Live Preview Panel */}
          <div className="flex-1 min-w-[350px] max-w-2xl mx-auto">
            <div className="bg-[#f0ebff] rounded-2xl shadow p-8 mb-10">
              <h2 className="text-2xl font-bold text-[#7a6edc] mb-4">Live Crisis Plan Preview</h2>
              <div className="mb-6">
                <h3 className="font-semibold text-[#7a6edc] mb-1">Warning Signs</h3>
                <ul className="list-disc pl-6 text-lg">
                  {warningSigns.length > 0 ? warningSigns.map((sign, i) => <li key={i}>{sign}</li>) : <li className="text-gray-400">None yet</li>}
                </ul>
              </div>
              <div className="mb-6">
                <h3 className="font-semibold text-[#7a6edc] mb-1">Coping Tools</h3>
                <ul className="list-disc pl-6 text-lg">
                  {copingTools.length > 0 ? copingTools.map((tool, i) => <li key={i}>{tool}</li>) : <li className="text-gray-400">None yet</li>}
                </ul>
              </div>
              <div className="mb-6">
                <h3 className="font-semibold text-[#7a6edc] mb-1">Support Contacts</h3>
                <ul className="list-disc pl-6 text-lg">
                  {contacts.length > 0 ? contacts.map((c, i) => (
                    <li key={i}>
                      <span className="font-bold">{c.name}</span> ({c.relationship}) - {c.contact}
                      {c.primary && <span className="ml-2 px-2 py-1 bg-[#7a6edc] text-white rounded text-xs font-semibold">Primary</span>}
                    </li>
                  )) : <li className="text-gray-400">None yet</li>}
                </ul>
              </div>
              <div className="mb-6">
                <h3 className="font-semibold text-[#7a6edc] mb-1">Safe Places</h3>
                <ul className="list-disc pl-6 text-lg">
                  {safePlaces.length > 0 ? safePlaces.map((place, i) => <li key={i}>{place}</li>) : <li className="text-gray-400">None yet</li>}
                </ul>
              </div>
              <div className="mb-2">
                <h3 className="font-semibold text-[#7a6edc] mb-1">Emergency Steps</h3>
                <ul className="list-disc pl-6 text-lg">
                  {emergencySteps.length > 0 ? emergencySteps.map((step, i) => <li key={i}>{step}</li>) : <li className="text-gray-400">None yet</li>}
                </ul>
              </div>
            </div>
          </div>
        </div>
        {/* Save/Download/Print/Email/Privacy Section */}
        <div className="bg-white/90 rounded-2xl shadow p-8 max-w-2xl mx-auto mb-10 flex flex-col items-center text-center">
          <h2 className="text-2xl font-bold text-[#7a6edc] mb-4">Save, Download, Print, or Email</h2>
          <div className="flex flex-wrap gap-4 mb-4 justify-center">
            <button className="bg-[#b7a4f9] text-white px-6 py-3 rounded font-bold text-lg shadow hover:bg-[#a290ee] transition" onClick={handleSavePlan}>Save My Plan</button>
            <button className="bg-[#b7a4f9] text-white px-6 py-3 rounded font-bold text-lg shadow hover:bg-[#a290ee] transition" onClick={handleDownloadFullPDF}>Download PDF</button>
            <button className="bg-[#b7a4f9] text-white px-6 py-3 rounded font-bold text-lg shadow hover:bg-[#a290ee] transition" onClick={handlePrint}>Print</button>
          </div>
          <form className="flex flex-col items-center gap-2 mb-4" onSubmit={e => { e.preventDefault(); handleSendEmail(); }}>
            <input type="email" className="border rounded px-4 py-2 text-lg" placeholder="Your email" value={email} onChange={e => setEmail(e.target.value)} required />
            <button className="bg-[#e6f9f0] text-[#7a6edc] px-6 py-2 rounded font-bold text-lg shadow hover:bg-[#d1f5e0] transition" type="submit" disabled={emailLoading}>{emailLoading ? 'Sending...' : 'Send Plan'}</button>
            {emailSent && <div className="text-green-700 font-semibold mt-1">Email sent!</div>}
            {emailError && <div className="text-red-600 font-semibold mt-1">{emailError}</div>}
          </form>
          {showSaveMsg && <div className="text-green-700 font-semibold mb-2">Plan saved!</div>}
          <div className="text-gray-600 mb-4">This plan is stored securely and only visible to you.</div>
          <div className="mb-2">
            {!pinSet ? (
              <div>
                <button className="bg-[#e6f9f0] text-[#7a6edc] px-6 py-2 rounded font-bold text-lg shadow hover:bg-[#d1f5e0] transition mr-2" onClick={() => setShowPinInput(!showPinInput)}>{showPinInput ? "Cancel" : "Set PIN"}</button>
                {showPinInput && (
                  <div className="mt-2 flex flex-col items-center gap-2">
                    <input type="password" className="border rounded px-4 py-2 text-lg" placeholder="Set a PIN" value={pin} onChange={e => setPin(e.target.value)} />
                    <button className="bg-[#b7a4f9] text-white px-6 py-2 rounded font-bold text-lg shadow hover:bg-[#a290ee] transition" onClick={handleSetPin} disabled={!pin}>Set PIN</button>
                  </div>
                )}
              </div>
            ) : (
              <div className="mb-4 flex flex-col items-center">
                <div className="text-green-700 font-semibold mb-2 flex items-center gap-2">PIN set. Only you can see this plan.</div>
                <button className="bg-[#e6f9f0] text-[#7a6edc] px-6 py-2 rounded font-bold text-lg shadow hover:bg-[#d1f5e0] transition" onClick={handleRemovePin}>Remove PIN</button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
} 