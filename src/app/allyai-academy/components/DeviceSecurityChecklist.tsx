"use client";
import React, { useState } from "react";

const checklist = [
  {
    label: "Change all device passwords to something only you know",
    explanation: "Abusers may know or guess your old passwords. Choose new, strong passwords that are hard to guess."
  },
  {
    label: "Enable two-factor authentication (2FA) on all important accounts",
    explanation: "2FA helps protect your accounts even if someone knows your password. Use an authenticator app if possible."
  },
  {
    label: "Update your device’s operating system and apps",
    explanation: "Updates fix security holes that abusers could exploit."
  },
  {
    label: "Review and remove any apps you don’t recognize or trust",
    explanation: "Abusers may install spyware or stalkerware. Remove anything suspicious."
  },
  {
    label: "Check device settings for unknown Bluetooth or Wi-Fi connections",
    explanation: "Abusers can use these to connect to your device. Remove any you don’t recognize."
  },
  {
    label: "Set a new PIN, password, or biometric lock on your device",
    explanation: "If you think someone knows your old code, change it as soon as it’s safe."
  },
  {
    label: "Back up important data to a secure, private location",
    explanation: "If your device is lost or compromised, you’ll still have your important information."
  },
  {
    label: "Log out of accounts and clear browsing history if you share your device",
    explanation: "This helps prevent others from accessing your private information."
  },
  {
    label: "Set up account recovery options only you control",
    explanation: "Use a backup email or phone number that an abuser can’t access."
  },
  {
    label: "Ask for help from a trusted friend, advocate, or tech support if you’re unsure",
    explanation: "You don’t have to do this alone—support is available."
  }
];

export default function DeviceSecurityChecklist({ onComplete }: { onComplete?: () => void }) {
  const [checked, setChecked] = useState(Array(checklist.length).fill(false));

  const handleCheck = (idx: number) => {
    setChecked(prev => {
      const updated = [...prev];
      updated[idx] = !updated[idx];
      return updated;
    });
  };

  const allChecked = checked.every(Boolean);

  return (
    <div className="bg-[#f9f7ff] rounded-lg shadow p-6">
      <h3 className="text-lg font-bold mb-2">Device Security Checklist for Survivors</h3>
      <p className="mb-4">Use this checklist to make your devices safer from anyone who might want to monitor, control, or harm you. Each step is designed with sexual assault survivors in mind.</p>
      <ul className="mb-4 space-y-3">
        {checklist.map((item, idx) => (
          <li key={idx} className="flex items-start gap-3">
            <input
              type="checkbox"
              checked={checked[idx]}
              onChange={() => handleCheck(idx)}
              className="mt-1 accent-[#5c4db0]"
              id={`device-check-${idx}`}
            />
            <label htmlFor={`device-check-${idx}`}
              className={checked[idx] ? "line-through text-gray-500" : "text-[#3a3a3a]"}
            >
              <span className="font-semibold">{item.label}</span>
              <br />
              <span className="text-sm text-[#5c4db0]">{item.explanation}</span>
            </label>
          </li>
        ))}
      </ul>
      {allChecked && (
        <div className="mt-4 p-3 bg-green-50 border-l-4 border-green-400 rounded text-green-800 font-semibold text-center">
          Checklist complete! You can now mark this lesson complete below.
        </div>
      )}
    </div>
  );
} 