import React from 'react';

const languages = [
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Español' },
  // Add more languages as needed
];

export default function AccessibilityBar({
  onContrast,
  onFont,
  onLanguage,
  contrast,
  dyslexiaFont,
  language
}: {
  onContrast: () => void;
  onFont: () => void;
  onLanguage: (lang: string) => void;
  contrast: boolean;
  dyslexiaFont: boolean;
  language: string;
}) {
  return (
    <div
      className="flex gap-4 items-center bg-[#f9f7ff] border-b border-[#e5e3f7] px-4 py-2 text-sm"
      role="region"
      aria-label="Accessibility settings bar"
    >
      <button
        onClick={onContrast}
        className={`px-3 py-1 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b7a4f9] ${contrast ? 'bg-[#b7a4f9] text-white' : 'bg-white border border-[#b7a4f9] text-[#5c4db0]'}`}
        aria-pressed={contrast}
        aria-label={contrast ? 'Turn off high contrast mode' : 'Turn on high contrast mode'}
      >
        {contrast ? 'High Contrast: On' : 'High Contrast: Off'}
      </button>
      <button
        onClick={onFont}
        className={`px-3 py-1 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b7a4f9] ${dyslexiaFont ? 'bg-[#b7a4f9] text-white' : 'bg-white border border-[#b7a4f9] text-[#5c4db0]'}`}
        aria-pressed={dyslexiaFont}
        aria-label={dyslexiaFont ? 'Turn off dyslexia-friendly font' : 'Turn on dyslexia-friendly font'}
      >
        {dyslexiaFont ? 'Dyslexia Font: On' : 'Dyslexia Font: Off'}
      </button>
      <label className="flex items-center gap-1" htmlFor="language-select">
        <span>Language:</span>
        <select
          id="language-select"
          value={language}
          onChange={e => onLanguage(e.target.value)}
          className="border border-[#b7a4f9] rounded px-2 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b7a4f9]"
          aria-label="Select language"
        >
          {languages.map(lang => (
            <option key={lang.code} value={lang.code}>{lang.label}</option>
          ))}
        </select>
      </label>
    </div>
  );
} 