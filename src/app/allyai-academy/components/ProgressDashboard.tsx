import React, { useState, useEffect } from 'react';
import jsPDF from 'jspdf';

const PROGRESS_KEY = 'allyai-progress';
const BADGES_KEY = 'allyai-badges';
const TRACKS = [
  { key: 'trauma', name: 'Trauma-Aware Communication', badge: 'Trauma-Informed Communicator', lessonCount: 10 },
  { key: 'legal', name: 'Medical & Legal Navigation 101', badge: 'Legal/Medical Navigator', lessonCount: 10 },
  { key: 'digital', name: 'Digital Safety & Consent', badge: 'Digital Safety Ally', lessonCount: 10 },
  { key: 'peer', name: 'Peer Support & Active Listening', badge: 'Active Listener', lessonCount: 10 },
  { key: 'ethical', name: 'Ethical AI & Tech for Good', badge: 'AI Ethics Steward', lessonCount: 10 },
];

const BONUS_BADGES = [
  { key: 'reflection', name: 'First Reflection Written', icon: '📝', description: 'You wrote your first reflection journal entry.' },
  { key: 'streak7', name: '7-Day Streak', icon: '🔥', description: 'You engaged with AllyAI Academy 7 days in a row.' },
  { key: 'streak3', name: 'First 3-Day Streak', icon: '🌱', description: 'You kept a 3-day learning streak.' },
  { key: 'shared', name: 'Shared on LinkedIn', icon: '🔗', description: 'You shared your badge on LinkedIn.' },
  { key: 'alltracks', name: 'Completed All Tracks', icon: '🏅', description: 'You completed every track in AllyAI Academy.' },
];

// Add icon components for use instead of emojis
const ICONS = {
  fire: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-orange-500"><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75C16.5 7.5 12 2.25 12 2.25s-4.5 5.25-4.5 10.5a4.5 4.5 0 009 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 21a3.75 3.75 0 003.75-3.75h-7.5A3.75 3.75 0 0012 21z" /></svg>
  ),
  medal: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-yellow-500"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25V21l-3.75-2.25L8.25 21v-3.75m7.5-6a6 6 0 11-12 0 6 6 0 0112 0z" /></svg>
  ),
  pencil: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-blue-400"><path strokeLinecap="round" strokeLinejoin="round" d="M16.862 3.487a2.25 2.25 0 113.182 3.182L7.5 19.212l-4 1 1-4L16.862 3.487z" /></svg>
  ),
  link: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-blue-600"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6.75h2.25A2.25 2.25 0 0118 9v6a2.25 2.25 0 01-2.25 2.25H13.5m-3-12h-2.25A2.25 2.25 0 006 9v6a2.25 2.25 0 002.25 2.25H10.5" /></svg>
  ),
  award: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-yellow-400"><path strokeLinecap="round" strokeLinejoin="round" d="M12 17.25l6.16 3.24-1.18-6.88 5-4.87-6.91-1-3.09-6.26-3.09 6.26-6.91 1 5 4.87-1.18 6.88L12 17.25z" /></svg>
  ),
  check: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-green-600"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" /><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" /></svg>
  ),
  circle: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-gray-400"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" fill="#e5e3f7" /></svg>
  ),
};

export default function ProgressDashboard() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [progress, setProgress] = useState<any>({});
  const [badges, setBadges] = useState<any>({});

  // Load progress and badges from localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(PROGRESS_KEY);
      setProgress(saved ? JSON.parse(saved) : {});
      const badgeSaved = localStorage.getItem(BADGES_KEY);
      setBadges(badgeSaved ? JSON.parse(badgeSaved) : {});
      const handleStorage = (e: StorageEvent) => {
        if (e.key === PROGRESS_KEY) {
          setProgress(e.newValue ? JSON.parse(e.newValue) : {});
        }
        if (e.key === BADGES_KEY) {
          setBadges(e.newValue ? JSON.parse(e.newValue) : {});
        }
      };
      window.addEventListener('storage', handleStorage);
      return () => window.removeEventListener('storage', handleStorage);
    }
  }, []);

  // Calculate streaks (unique days with activity)
  const allDates = (progress.dates || []);
  const today = new Date().toDateString();
  const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toDateString();
  
  // Calculate current streak
  let currentStreak = 0;
  let longestStreak = 0;
  let tempStreak = 0;
  
  // Sort dates and calculate streaks
  const sortedDates = [...allDates].sort((a, b) => new Date(b).getTime() - new Date(a).getTime());
  
  for (let i = 0; i < sortedDates.length; i++) {
    const currentDate = new Date(sortedDates[i]).toDateString();
    const nextDate = i < sortedDates.length - 1 ? new Date(sortedDates[i + 1]).toDateString() : null;
    
    if (i === 0) {
      // Check if most recent activity was today or yesterday
      if (currentDate === today || currentDate === yesterday) {
        tempStreak = 1;
        if (currentDate === today) {
          currentStreak = 1;
        }
      }
    } else {
      // Check if consecutive days
      const daysDiff = Math.floor((new Date(sortedDates[i - 1]).getTime() - new Date(sortedDates[i]).getTime()) / (24 * 60 * 60 * 1000));
      if (daysDiff === 1) {
        tempStreak++;
        if (i === 0 || (i === 1 && (sortedDates[0] === today || sortedDates[0] === yesterday))) {
          currentStreak = tempStreak;
        }
      } else {
        tempStreak = 1;
      }
    }
    
    longestStreak = Math.max(longestStreak, tempStreak);
  }
  
  const streaks = {
    current: currentStreak,
    longest: longestStreak,
  };

  // Calculate total progress
  const totalLessons = TRACKS.reduce((sum, t) => sum + t.lessonCount, 0);
  const totalCompleted = TRACKS.reduce((sum, t) => sum + lessonsCompleted(t.key), 0);
  const totalPercent = Math.round((totalCompleted / totalLessons) * 100);

  // Dynamic bonus badges
  const earnedBonusBadges = BONUS_BADGES.filter(badge => {
    if (badge.key === 'streak7') return streaks.current >= 7;
    if (badge.key === 'streak3') return streaks.current >= 3;
    if (badge.key === 'alltracks') return TRACKS.every(t => isTrackComplete(t.key));
    return badges[badge.key];
  });

  // Compute earned module badges
  const earnedModuleBadges = TRACKS.filter(t => isTrackComplete(t.key)).map(t => ({
    key: t.key,
    name: t.badge,
    icon: ICONS.award,
    description: `Completed the ${t.name} track.`
  }));
  // Combine with earned bonus badges
  const allEarnedBadges = [
    ...earnedModuleBadges,
    ...BONUS_BADGES.filter(badge => {
      if (badge.key === 'streak7') return streaks.current >= 7;
      if (badge.key === 'streak3') return streaks.current >= 3;
      if (badge.key === 'alltracks') return TRACKS.every(t => isTrackComplete(t.key));
      return badges[badge.key];
    }).map(badge => ({
      ...badge,
      icon: badge.key === 'reflection' ? ICONS.pencil : badge.key === 'streak7' || badge.key === 'streak3' ? ICONS.fire : badge.key === 'shared' ? ICONS.link : badge.key === 'alltracks' ? ICONS.award : ICONS.medal
    }))
  ];

  // Leaderboard (demo: just show "You" with your streak)
  const leaderboard = [
    { name: 'You', streak: streaks.current, badges: TRACKS.filter(t => isTrackComplete(t.key)).length },
    { name: 'Alex J.', streak: 12, badges: 6 },
    { name: 'Priya S.', streak: 9, badges: 5 },
    { name: 'Jordan M.', streak: 7, badges: 5 },
    { name: 'Taylor R.', streak: 2, badges: 2 },
  ];

  function isTrackComplete(trackKey: string) {
    const arr = progress[trackKey] || [];
    return arr.length > 0 && arr.every((v: boolean) => v);
  }

  function lessonsCompleted(trackKey: string) {
    const arr = progress[trackKey] || [];
    return arr.filter((v: boolean) => v).length;
  }

  const handleCopy = () => {
    const earned = TRACKS.filter(t => isTrackComplete(t.key));
    const text = earned.map(t => `🏆 ${t.badge} — Earned via AllyAI Academy: ${t.name}`).join('\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleLinkedInShare = () => {
    const earned = TRACKS.filter(t => isTrackComplete(t.key));
    const text = earned.map(t => `🏆 ${t.badge} — Earned via AllyAI Academy: ${t.name}`).join('\n');
    const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent('https://allyai.academy')}`;
    const summary = encodeURIComponent(`I just earned these badges on AllyAI Academy!\n${text}`);
    window.open(`${url}&summary=${summary}`, '_blank', 'noopener,noreferrer');
    // Set shared badge
    if (typeof window !== 'undefined') {
      const badgeSaved = localStorage.getItem(BADGES_KEY);
      const allBadges = badgeSaved ? JSON.parse(badgeSaved) : {};
      allBadges['shared'] = true;
      localStorage.setItem(BADGES_KEY, JSON.stringify(allBadges));
      setBadges(allBadges);
    }
  };

  const handleDownloadCertificate = () => {
    const doc = new jsPDF({ orientation: 'landscape', unit: 'pt', format: 'a4' });
    // Decorative border
    doc.setDrawColor('#8f81d6');
    doc.setLineWidth(4);
    doc.rect(24, 24, doc.internal.pageSize.getWidth() - 48, doc.internal.pageSize.getHeight() - 48, 'S');

    // Title
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(36);
    doc.setTextColor('#5c4db0');
    doc.text('Certificate of Achievement', doc.internal.pageSize.getWidth() / 2, 100, { align: 'center' });

    // Name
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(22);
    doc.setTextColor('#222');
    doc.text('Awarded to:', doc.internal.pageSize.getWidth() / 2, 170, { align: 'center' });
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(28);
    doc.setTextColor('#3a3a3a');
    doc.text(name.trim() ? name : '[Your Name Here]', doc.internal.pageSize.getWidth() / 2, 210, { align: 'center' });

    // Congratulatory message
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(18);
    doc.setTextColor('#444');
    doc.text('For successfully completing the following AllyAI Academy modules:', doc.internal.pageSize.getWidth() / 2, 260, { align: 'center' });

    // List completed modules with badge icon
    let y = 310;
    const completedTracks = TRACKS.filter(t => isTrackComplete(t.key));
    if (completedTracks.length === 0) {
      doc.setFontSize(16);
      doc.setTextColor('#b91c1c');
      doc.text('No modules completed yet.', doc.internal.pageSize.getWidth() / 2, y, { align: 'center' });
    } else {
      completedTracks.forEach((t, i) => {
        // Draw a star icon (simple vector)
        doc.setDrawColor('#facc15');
        doc.setFillColor('#fde68a');
        const starX = doc.internal.pageSize.getWidth() / 2 - 180;
        const starY = y - 12;
        doc.ellipse(starX, starY + 10, 10, 10, 'F');
        // Module name
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(18);
        doc.setTextColor('#5c4db0');
        doc.text(t.badge, starX + 30, y);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(15);
        doc.setTextColor('#222');
        doc.text(t.name, starX + 30, y + 20);
        y += 50;
      });
    }

    // Footer
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(12);
    doc.setTextColor('#888');
    doc.text('Generated by AllyAI Academy', doc.internal.pageSize.getWidth() / 2, doc.internal.pageSize.getHeight() - 40, { align: 'center' });
    doc.save('AllyAI_Academy_Certificate.pdf');
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow space-y-8">
      <h2 className="text-3xl font-bold text-[#8f81d6] mb-4">Your Progress</h2>
      {/* Total Progress Bar */}
      <div className="mb-8">
        <h3 className="text-xl font-bold mb-2">Total Progress</h3>
        <div className="w-full bg-gray-200 rounded h-4 mb-1">
          <div
            className="bg-[#8f81d6] h-4 rounded"
            style={{ width: `${totalPercent}%` }}
            aria-valuenow={totalPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            role="progressbar"
            aria-label={`Total Progress: ${totalPercent}%`}
          ></div>
        </div>
        <div className="text-sm text-gray-700">{totalCompleted} of {totalLessons} lessons completed ({totalPercent}%)</div>
      </div>
      {/* Streaks Section */}
      <div className="flex items-center gap-8 mb-6">
        <div className="flex flex-col items-center">
          {ICONS.fire}
          <span className="font-semibold text-lg">Current Streak</span>
          <span className="text-[#5c4db0] text-xl">{streaks.current} days</span>
        </div>
        <div className="flex flex-col items-center">
          {ICONS.medal}
          <span className="font-semibold text-lg">Longest Streak</span>
          <span className="text-[#5c4db0] text-xl">{streaks.longest} days</span>
        </div>
      </div>
      {/* Badges Section */}
      <div className="mb-8">
        <h3 className="text-xl font-bold mb-2">Badges</h3>
        <ul className="flex flex-wrap gap-4">
          {allEarnedBadges.map(badge => (
            <li key={badge.name} className="flex flex-col items-center bg-[#f9f7ff] border border-[#e5e3f7] rounded p-3 min-w-[120px]">
              <span className="mb-1">{badge.icon}</span>
              <span className="font-semibold text-[#5c4db0] text-sm text-center">{badge.name}</span>
              <span className="text-xs text-gray-600 text-center mt-1">{badge.description}</span>
            </li>
          ))}
        </ul>
      </div>
      {/* Leaderboard Section */}
      <div className="mb-8">
        <h3 className="text-xl font-bold mb-2">Leaderboard</h3>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#f9f7ff]">
              <th className="py-2 px-3 font-semibold">User</th>
              <th className="py-2 px-3 font-semibold">Streak</th>
              <th className="py-2 px-3 font-semibold">Badges</th>
            </tr>
          </thead>
          <tbody>
            {leaderboard.map((user, i) => (
              <tr key={user.name} className={user.name === 'You' ? 'bg-[#e5e3f7]' : ''}>
                <td className="py-2 px-3 font-semibold">{user.name}</td>
                <td className="py-2 px-3">{user.streak}</td>
                <td className="py-2 px-3">{user.badges}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Track Progress Section */}
      <ul className="space-y-8">
        {TRACKS.map((track) => {
          const doneCount = lessonsCompleted(track.key);
          const total = track.lessonCount;
          const percent = Math.round((doneCount / total) * 100);
          
          // Determine status based on progress
          let status = '';
          let statusClass = '';
          if (doneCount === 0) {
            status = 'Not Started';
            statusClass = 'bg-gray-100 text-gray-600';
          } else if (doneCount === total) {
            status = 'Completed';
            statusClass = 'bg-green-100 text-green-800';
          } else {
            status = 'In Progress';
            statusClass = 'bg-blue-100 text-blue-800';
          }
          
          return (
            <li key={track.key} className="">
              <div className="flex items-center gap-4 mb-2">
                <span className="font-semibold text-lg flex-1">{track.name}</span>
                <span className={`px-3 py-1 rounded text-sm font-medium ${statusClass}`}>{status}</span>
                {isTrackComplete(track.key) && (
                  <span className="ml-2">{ICONS.award}</span>
                )}
                {isTrackComplete(track.key) && (
                  <span className="ml-2 text-[#5c4db0] font-semibold">{track.badge}</span>
                )}
              </div>
              <div className="w-full bg-gray-100 rounded h-3 mb-2">
                <div
                  className="bg-[#b7a4f9] h-3 rounded"
                  style={{ width: `${percent}%` }}
                  aria-valuenow={percent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  role="progressbar"
                  aria-label={`Progress: ${percent}%`}
                ></div>
              </div>
              <ul className="ml-4 space-y-1">
                {Array.from({ length: track.lessonCount }).map((_, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm">
                    <span className={`inline-block w-4 text-center ${(progress[track.key] && progress[track.key][i]) ? 'text-green-600' : 'text-gray-400'}`}>{(progress[track.key] && progress[track.key][i]) ? ICONS.check : ICONS.circle}</span>
                    <span className={(progress[track.key] && progress[track.key][i]) ? 'text-gray-800' : 'text-gray-500'}>Lesson {i + 1}</span>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
      {/* Sharing Section as before */}
      <div className="mt-8">
        <h3 className="text-xl font-bold mb-2">Share Your Achievements</h3>
        <p className="mb-2 text-gray-700">Copy your badge or certificate to share on LinkedIn, your resume, or with your community.</p>
        <div className="mb-4 flex flex-col md:flex-row md:items-center gap-2">
          <label htmlFor="certificate-name" className="font-semibold text-[#5c4db0]">Your Name for Certificate:</label>
          <input
            id="certificate-name"
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Enter your name"
            className="border border-[#b7a4f9] rounded px-3 py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b7a4f9]"
            aria-label="Your name for certificate personalization"
          />
        </div>
        <button
          className="bg-[#b7a4f9] text-white px-6 py-2 rounded hover:bg-[#f0ebff] hover:text-[#5c4db0] transition"
          onClick={handleCopy}
          aria-label="Copy earned badges to clipboard"
        >
          Copy Badge to Clipboard
        </button>
        {copied && <span className="ml-4 text-green-700 font-semibold">Copied!</span>}
        <div className="mt-4 flex flex-col gap-3 md:flex-row md:gap-4">
          <button
            className="bg-[#0a66c2] text-white px-6 py-2 rounded hover:bg-[#004182] transition font-semibold"
            onClick={handleLinkedInShare}
            aria-label="Share your badges on LinkedIn"
          >
            Share on LinkedIn
          </button>
          <button
            className="bg-[#5c4db0] text-white px-6 py-2 rounded hover:bg-[#b7a4f9] transition font-semibold"
            onClick={handleDownloadCertificate}
            aria-label="Download certificate as PDF"
          >
            Download Certificate (PDF)
          </button>
        </div>
        <div className="text-xs text-gray-500 mt-2">* Name is optional and used for certificate personalization.</div>
      </div>
    </div>
  );
} 