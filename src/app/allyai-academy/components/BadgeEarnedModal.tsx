import React from 'react';

interface BadgeEarnedModalProps {
  badgeName: string;
  description: string;
  onClose: () => void;
}

export default function BadgeEarnedModal({ badgeName, description, onClose }: BadgeEarnedModalProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-sm w-full text-center">
        <div className="text-5xl mb-4" role="img" aria-label="Trophy icon: badge earned">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="56" height="56" className="mx-auto" aria-hidden="true" focusable="false">
            <g>
              <rect x="24" y="48" width="16" height="8" rx="2" fill="#b7a4f9" />
              <rect x="20" y="56" width="24" height="4" rx="2" fill="#8f81d6" />
              <ellipse cx="32" cy="44" rx="12" ry="6" fill="#f9d85c" />
              <path d="M16 12v10c0 8.84 7.16 16 16 16s16-7.16 16-16V12H16z" fill="#f9d85c" stroke="#b7a4f9" strokeWidth="2" />
              <circle cx="32" cy="28" r="6" fill="#fffbe6" />
              <path d="M8 16c0 7.18 3.13 13.5 8 16.5V16H8zM56 16c0 7.18-3.13 13.5-8 16.5V16h8z" fill="#f9d85c" stroke="#b7a4f9" strokeWidth="2" />
            </g>
          </svg>
        </div>
        <h2 className="text-2xl font-bold mb-2">Badge Earned!</h2>
        <div className="text-xl font-semibold text-[#8f81d6] mb-2">{badgeName}</div>
        <p className="mb-6 text-gray-700">{description}</p>
        <button className="bg-[#b7a4f9] text-white px-6 py-2 rounded hover:bg-[#f0ebff] hover:text-[#5c4db0] transition" onClick={onClose}>Close</button>
      </div>
    </div>
  );
} 