"use client";

import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  FaSmile,
  FaMeh,
  FaFrown,
  FaAngry,
  FaTired,
  FaHeart,
  FaFeatherAlt,
  FaQuoteLeft,
  FaLock,
  FaDownload,
  FaCloudUploadAlt,
  FaChartLine,
  FaTag,
  FaStar,
  FaChevronDown,
  FaChevronUp,
  FaCalendarAlt,
  FaMicrophone,
  FaCamera,
  FaCheckCircle,
  FaTimesCircle,
  FaLeaf,
  FaUserShield,
  FaBookOpen,
  FaLightbulb,
  FaMusic,
  FaWind,
  FaPauseCircle,
  FaRedoAlt,
} from "react-icons/fa";
import type { JSX } from "react";
import UserProfileHeader from '../components/UserProfileHeader';

const AFFIRMATIONS = [
  "You are enough, just as you are.",
  "Every feeling is valid.",
  "Healing is not linear.",
  "You are resilient, even on hard days.",
  "Your story matters.",
  "Small steps are still progress.",
  "You are not alone.",
  "You deserve kindness—from others and yourself.",
];

const QUOTES = [
  "Courage doesn’t always roar. Sometimes courage is the quiet voice at the end of the day saying, ‘I will try again tomorrow.’ – Mary Anne Radmacher",
  "The wound is the place where the Light enters you. – Rumi",
  "You are not what happened to you. You are what you choose to become. – Carl Jung",
  "Owning our story and loving ourselves through that process is the bravest thing we’ll ever do. – Brené Brown",
  "No feeling is final. – Rainer Maria Rilke",
  "You are allowed to be both a masterpiece and a work in progress. – Sophia Bush",
  "Sometimes the bravest and most important thing you can do is just show up. – Brené Brown",
];

type Mood = { icon: JSX.Element; label: string; color: string };
type Entry = {
  date: string;
  mood: { label: string; color: string } | null; // Simplified mood without JSX
  intensity: number;
  text: string;
  tags: string[];
  photo: File | null;
  voice: File | null;
  milestone: boolean;
};

const MOODS: Mood[] = [
  { icon: <FaFrown />, label: "Sad", color: "#60a5fa" },
  { icon: <FaAngry />, label: "Angry", color: "#f87171" },
  { icon: <FaTired />, label: "Tired", color: "#a3a3a3" },
  { icon: <FaMeh />, label: "Disconnected", color: "#fbbf24" },
  { icon: <FaSmile />, label: "Hopeful", color: "#34d399" },
  { icon: <FaHeart />, label: "Safe", color: "#f472b6" },
];

const TAGS: string[] = [
  "Flashback",
  "Progress",
  "Setback",
  "Support",
  "Milestone",
  "Gratitude",
  "Trigger",
  "Growth",
];

const GROUNDING_TOOLS = [
  {
    title: "5-4-3-2-1 Exercise",
    desc: "Notice 5 things you see, 4 you can touch, 3 you hear, 2 you smell, 1 you taste.",
    icon: <FaLeaf className="text-2xl text-[#7a6edc]" />,
  },
  {
    title: "Deep Breathing",
    desc: "Inhale for 4, hold for 4, exhale for 6. Repeat.",
    icon: <FaWind className="text-2xl text-[#7a6edc]" />,
  },
  {
    title: "Listen to Calming Music",
    desc: "Play a favorite song or calming sounds.",
    icon: <FaMusic className="text-2xl text-[#7a6edc]" />,
  },
  {
    title: "Pause & Ground",
    desc: "Put your feet on the floor, notice your body, take a slow breath.",
    icon: <FaPauseCircle className="text-2xl text-[#7a6edc]" />,
  },
];

function getToday() {
  return new Date().toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function randomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getDailyItem<T>(arr: T[], date: Date): T {
  // Use date as seed for consistent daily selection
  const dateString = date.toDateString(); // e.g., "Mon Aug 13 2025"
  const seed = dateString.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const index = seed % arr.length;
  return arr[index];
}

// Helper function to get mood icon based on label
function getMoodIcon(label: string): JSX.Element {
  const mood = MOODS.find(m => m.label === label);
  return mood ? mood.icon : <FaMeh />;
}

export default function TraumaJournalPage() {
  const router = useRouter();
  const [mood, setMood] = useState<Mood | null>(null);
  const [intensity, setIntensity] = useState<number>(5);
  const [entry, setEntry] = useState<string>("");
  const [tags, setTags] = useState<string[]>([]);
  const [customTag, setCustomTag] = useState<string>("");
  const [photo, setPhoto] = useState<File | null>(null);
  const [voice, setVoice] = useState<File | null>(null);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [showGrounding, setShowGrounding] = useState<boolean>(false);
  const [showEntry, setShowEntry] = useState<number | null>(null);
  const [showGrowth, setShowGrowth] = useState<boolean>(false);
  const [pin, setPin] = useState<string>("");
  const [pinSet, setPinSet] = useState<boolean>(false);
  const [showReflect, setShowReflect] = useState<boolean>(false);
  const [affirmation] = useState<string>(getDailyItem(AFFIRMATIONS, new Date()));
  const [quote] = useState<string>(getDailyItem(QUOTES, new Date()));
  const fileInputRef = useRef<HTMLInputElement>(null);
  const voiceInputRef = useRef<HTMLInputElement>(null);
  
  // Voice recording state
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [recordingTime, setRecordingTime] = useState<number>(0);
  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(null);
  const [audioChunks, setAudioChunks] = useState<Blob[]>([]);
  const recordingIntervalRef = useRef<number | null>(null);
  
  // Audio playback state
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [playingEntryId, setPlayingEntryId] = useState<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [pinInput, setPinInput] = useState<string>("");
  const [unlocked, setUnlocked] = useState<boolean>(!pinSet);

  // Load entries from localStorage on component mount
  useEffect(() => {
    // Check if we're in the browser environment
    if (typeof window !== 'undefined') {
      try {
        const savedEntries = localStorage.getItem('traumaJournalEntries');
        console.log('Loading entries from localStorage:', savedEntries);
        if (savedEntries) {
          const parsedEntries = JSON.parse(savedEntries);
          console.log('Parsed entries:', parsedEntries);
          // For now, just load the entries without converting files back
          // This ensures basic persistence works
          setEntries(parsedEntries);
        }

        // Load PIN settings from localStorage
        const savedPin = localStorage.getItem('traumaJournalPin');
        const savedPinSet = localStorage.getItem('traumaJournalPinSet');
        if (savedPin && savedPinSet === 'true') {
          setPin(savedPin);
          setPinSet(true);
          setUnlocked(false);
        }
      } catch (error) {
        console.error('Error loading from localStorage:', error);
      }
    }
  }, []);

  // Save entries to localStorage whenever entries change
  useEffect(() => {
    // Check if we're in the browser environment
    if (typeof window !== 'undefined') {
      console.log('Saving entries to localStorage:', entries);
      localStorage.setItem('traumaJournalEntries', JSON.stringify(entries));
    }
  }, [entries]);

  // Save PIN settings to localStorage
  useEffect(() => {
    // Check if we're in the browser environment
    if (typeof window !== 'undefined') {
      if (pinSet) {
        localStorage.setItem('traumaJournalPin', pin);
        localStorage.setItem('traumaJournalPinSet', 'true');
      } else {
        localStorage.removeItem('traumaJournalPin');
        localStorage.removeItem('traumaJournalPinSet');
      }
    }
  }, [pin, pinSet]);

  // Save PIN to local state and lock journal
  const handleSetPin = () => {
    setPinSet(true);
    setUnlocked(false);
    setPinInput("");
  };

  // Unlock journal with PIN
  const handleUnlock = () => {
    if (pinInput === pin) {
      setUnlocked(true);
      setPinInput("");
    } else {
      alert("Incorrect PIN. Please try again.");
      setPinInput("");
    }
  };

  // Remove PIN
  const handleRemovePin = () => {
    setPin("");
    setPinSet(false);
    setUnlocked(true);
  };

  // Voice recording functions
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      const chunks: Blob[] = [];

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunks.push(e.data);
        }
      };

      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/wav' });
        const file = new File([blob], `voice-note-${Date.now()}.wav`, { type: 'audio/wav' });
        setVoice(file);
        setAudioChunks([]);
        stream.getTracks().forEach(track => track.stop());
      };

      recorder.start();
      setMediaRecorder(recorder);
      setAudioChunks(chunks);
      setIsRecording(true);
      setRecordingTime(0);

      // Start timer
      recordingIntervalRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } catch (error) {
      console.error('Error starting recording:', error);
      alert('Could not access microphone. Please check permissions.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorder && isRecording) {
      mediaRecorder.stop();
      setIsRecording(false);
      if (recordingIntervalRef.current) {
        clearInterval(recordingIntervalRef.current);
        recordingIntervalRef.current = null;
      }
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Audio playback functions
  const playAudio = (entryId?: number, voiceFile?: File) => {
    const fileToPlay = voiceFile || voice;
    const entryToPlay = entryId !== undefined ? entryId : null;
    
    if (fileToPlay && !audioUrl) {
      const url = URL.createObjectURL(fileToPlay);
      setAudioUrl(url);
      setPlayingEntryId(entryToPlay);
      if (audioRef.current) {
        audioRef.current.src = url;
        audioRef.current.play();
        setIsPlaying(true);
      }
    } else if (audioUrl && audioRef.current) {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const pauseAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
      setPlayingEntryId(null);
    }
  };

  // Clean up audio URL when component unmounts or voice changes
  React.useEffect(() => {
    return () => {
      if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
      }
    };
  }, [audioUrl]);

  // Handle audio ended
  React.useEffect(() => {
    if (audioRef.current) {
      audioRef.current.onended = () => {
        setIsPlaying(false);
      };
    }
  }, []);

  // If PIN is set and not unlocked, show PIN entry screen
  if (pinSet && !unlocked) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#f9f7ff]">
        <div className="bg-white/90 rounded-2xl shadow p-10 max-w-md w-full flex flex-col items-center">
          <FaLock className="text-4xl text-[#7a6edc] mb-4" />
          <h2 className="text-2xl font-bold text-[#7a6edc] mb-2">Enter PIN to Unlock Journal</h2>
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

  // Convert File to base64 for localStorage storage
  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });
  };

  // Convert base64 back to File object
  const base64ToFile = (base64: string, filename: string, mimeType: string): File => {
    const arr = base64.split(',');
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    return new File([u8arr], filename, { type: mimeType });
  };

  // Save entry
  const saveEntry = () => {
    if (!entry.trim()) return;

    const newEntry = {
      date: getToday(),
      mood: mood ? { label: mood.label, color: mood.color } : null, // Only save label and color, not JSX
      intensity,
      text: entry,
      tags,
      photo: null, // For now, don't save files to localStorage
      voice: null, // For now, don't save files to localStorage
      milestone: false,
    };

    console.log('Creating new entry:', newEntry);
    console.log('Current entries before adding:', entries);
    setEntries([newEntry, ...entries]);
    setEntry("");
    setTags([]);
    setPhoto(null);
    setVoice(null);
    setMood(null);
    setIntensity(5);
  };

  // Export as TXT
  const exportTxt = () => {
    const txt = entries
      .map(
        (e) =>
          `Date: ${e.date}\nMood: ${e.mood?.label || "-"} (${e.intensity || "-"})\nTags: ${e.tags?.join(", ") || "-"}\n${e.text}\n---\n`
      )
      .join("\n");
    const blob = new Blob([txt], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "my-healing-journal.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  // Growth insights
  const moodCounts = MOODS.map((m) =>
    entries.filter((e) => e.mood && e.mood.label === m.label).length
  );
  const tagCounts = TAGS.map((t) =>
    entries.filter((e) => e.tags && e.tags.includes(t)).length
  );
  const mostCommonMood = MOODS[moodCounts.indexOf(Math.max(...moodCounts))]?.label;
  const mostUsedTag = TAGS[tagCounts.indexOf(Math.max(...tagCounts))];

  // Reflect Back
  const thisMonth = new Date().toLocaleString("default", { month: "long" });
  const monthEntries = entries.filter((e) =>
    new Date(e.date).toLocaleString("default", { month: "long" }) === thisMonth
  );
  const monthMoodCounts = MOODS.map((m) =>
    monthEntries.filter((e) => e.mood && e.mood.label === m.label).length
  );
  const monthCommonMood = MOODS[monthMoodCounts.indexOf(Math.max(...monthMoodCounts))]?.label;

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
            Trauma Journal
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Your private space to process feelings, track your healing journey, and celebrate your growth. Every entry matters.
          </p>
        </section>
        {/* Welcome Banner */}
        <div className="bg-[#e6f9f0] rounded-2xl shadow p-10 max-w-[95%] mx-auto mb-12 flex flex-col items-center text-center">
          <FaFeatherAlt className="text-4xl text-[#7a6edc] mb-2" />
          <h2 className="text-3xl font-bold text-[#7a6edc] mb-2">Today's Reflection</h2>
          <div className="text-lg text-gray-700 mb-2">This is your space. Whether it’s one word or many, every feeling matters.</div>
          <div className="flex flex-wrap gap-6 justify-center items-center mb-2">
            <span className="flex items-center gap-2 text-[#7a6edc] font-semibold"><FaCalendarAlt /> {getToday()}</span>
            <span className="flex items-center gap-2 text-[#7a6edc] font-semibold"><FaLightbulb /> {affirmation}</span>
          </div>
          <div className="italic text-gray-500 flex items-center gap-2"><FaQuoteLeft /> {quote}</div>
        </div>

        {/* Mood Selector + Log */}
        <div className="bg-white/90 rounded-2xl shadow p-8 max-w-[95%] mx-auto mb-10 flex flex-col items-center">
          <h2 className="text-2xl font-bold text-[#7a6edc] mb-4">How are you feeling today?</h2>
          <div className="flex flex-wrap gap-6 mb-4">
            {MOODS.map((m, i) => (
              <button
                key={m.label}
                className={`flex flex-col items-center px-4 py-2 rounded-xl border-2 transition text-lg font-semibold ${mood?.label === m.label ? "border-[#7a6edc] bg-[#f0ebff]" : "border-gray-200 bg-white hover:bg-[#f0ebff]/40"}`}
                style={{ color: m.color }}
                onClick={() => setMood(m)}
              >
                <span className="text-3xl mb-1">{m.icon}</span>
                {m.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4 mb-2">
            <span className="text-gray-600">How strongly are you feeling this?</span>
            <input
              type="range"
              min={1}
              max={10}
              value={intensity}
              onChange={e => setIntensity(Number(e.target.value))}
              className="accent-[#7a6edc] w-40"
            />
            <span className="font-bold text-[#7a6edc]">{intensity}</span>
          </div>
        </div>

        {/* Journal Entry Composer */}
        <div className="bg-[#f0ebff]/60 rounded-2xl shadow p-10 max-w-[95%] mx-auto mb-10">
          <h2 className="text-2xl font-bold text-[#7a6edc] mb-4">Write what you’re carrying today...</h2>
          <textarea
            className="w-full border rounded p-4 text-lg mb-4 min-h-[120px]"
            placeholder="Write what you’re carrying today..."
            value={entry}
            onChange={e => setEntry(e.target.value)}
          />
          <div className="flex flex-wrap gap-4 mb-4 items-center">
            <span className="font-semibold text-[#7a6edc]">Tags:</span>
            {TAGS.map(tag => (
              <button
                key={tag}
                className={`px-4 py-2 rounded-xl border-2 text-sm font-semibold transition ${tags.includes(tag) ? "border-[#7a6edc] bg-[#e6f9f0]" : "border-gray-200 bg-white hover:bg-[#f0ebff]/40"}`}
                onClick={() =>
                  setTags(tags.includes(tag) ? tags.filter(t => t !== tag) : [...tags, tag])
                }
              >
                <FaTag className="inline mr-1" /> {tag}
              </button>
            ))}
            <input
              type="text"
              placeholder="Custom tag"
              className="border rounded px-2 py-1 text-sm ml-2"
              value={customTag}
              onChange={e => setCustomTag(e.target.value)}
              onKeyDown={e => {
                if (e.key === "Enter" && customTag.trim()) {
                  setTags([...tags, customTag.trim()]);
                  setCustomTag("");
                }
              }}
            />
          </div>
          <div className="flex flex-wrap gap-6 mb-4 items-center">
            <label className="flex items-center gap-2 cursor-pointer">
              <FaCamera />
              <input
                type="file"
                accept="image/*"
                className="hidden"
                ref={fileInputRef}
                onChange={e => setPhoto(e.target.files?.[0] || null)}
              />
              {photo ? <span className="text-green-600">Photo attached</span> : <span>Add photo</span>}
            </label>
            <div className="flex items-center gap-2">
              <FaMicrophone />
              {!isRecording && !voice ? (
                <button
                  onClick={startRecording}
                  className="text-[#7a6edc] hover:text-[#5c4db0] transition"
                >
                  Start recording
                </button>
              ) : isRecording ? (
                <div className="flex items-center gap-2">
                  <button
                    onClick={stopRecording}
                    className="text-red-500 hover:text-red-700 transition"
                  >
                    Stop recording ({formatTime(recordingTime)})
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <span className="text-green-600">Voice note attached</span>
                  <button
                    onClick={isPlaying ? pauseAudio : () => playAudio()}
                    className="text-[#7a6edc] hover:text-[#5c4db0] text-sm"
                  >
                    {isPlaying ? 'Pause' : 'Play'}
                  </button>
                  <button
                    onClick={stopAudio}
                    className="text-gray-500 hover:text-gray-700 text-sm"
                  >
                    Stop
                  </button>
                  <button
                    onClick={() => {
                      setVoice(null);
                      stopAudio();
                      if (audioUrl) {
                        URL.revokeObjectURL(audioUrl);
                        setAudioUrl(null);
                      }
                    }}
                    className="text-red-500 hover:text-red-700 text-sm"
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>
          </div>
          <div className="flex flex-wrap gap-4 items-center mb-2">
            <button
              className="bg-[#b7a4f9] text-white px-8 py-3 rounded font-bold text-lg shadow hover:bg-[#a290ee] transition"
              onClick={saveEntry}
            >
              Save Entry
            </button>
            <button
              className="bg-[#f0ebff] text-[#7a6edc] px-4 py-2 rounded font-semibold shadow hover:bg-[#e3d7fa] transition ml-4"
              onClick={() => {
                console.log('Current entries:', entries);
                console.log('localStorage content:', localStorage.getItem('traumaJournalEntries'));
              }}
            >
              Debug localStorage
            </button>
            <button
              className="bg-[#e6f9f0] text-[#7a6edc] px-8 py-3 rounded font-bold text-lg shadow hover:bg-[#d1f5e0] transition"
              onClick={() => setShowGrounding(true)}
            >
              I’m Feeling Overwhelmed
            </button>
          </div>
          <div className="text-gray-500 text-sm">Auto-saved locally. Only you can see this.</div>
        </div>

        {/* Grounding Tools Modal */}
        {showGrounding && (
          <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center">
            <div className="bg-white rounded-2xl shadow-lg p-10 max-w-4xl w-full relative">
              <button
                className="absolute top-4 right-4 text-gray-400 hover:text-[#7a6edc] text-2xl"
                onClick={() => setShowGrounding(false)}
              >
                <FaTimesCircle />
              </button>
              <h2 className="text-2xl font-bold text-[#7a6edc] mb-4">Grounding Tools</h2>
              <ul className="space-y-4 mb-6">
                {GROUNDING_TOOLS.map((tool, i) => (
                  <li key={i} className="flex items-center gap-4">
                    {tool.icon}
                    <div>
                      <div className="font-semibold text-[#7a6edc]">{tool.title}</div>
                      <div className="text-gray-700 text-sm">{tool.desc}</div>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-4 justify-center">
                <a
                  href="/ai-assistant"
                  className="bg-[#f0ebff] text-[#7a6edc] px-6 py-3 rounded-xl font-semibold shadow hover:bg-[#e3d7fa] transition"
                >
                  AI Support Chatbot
                </a>
                <a
                  href="/crisis-plan"
                  className="bg-[#f0ebff] text-[#7a6edc] px-6 py-3 rounded-xl font-semibold shadow hover:bg-[#e3d7fa] transition"
                >
                  Crisis Plan
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Past Journal Entries Timeline */}
        <div className="bg-white/90 rounded-2xl shadow p-10 max-w-[95%] mx-auto mb-10">
          <h2 className="text-3xl font-bold text-[#7a6edc] mb-6 flex items-center gap-2"><FaBookOpen /> Your Journal History</h2>
          <div className="flex flex-wrap gap-4 mb-6">
            <input
              type="date"
              className="border rounded px-3 py-2 text-sm"
              onChange={e => {
                const d = e.target.value;
                setShowEntry(null);
                setEntries(entries.filter(en => en.date === d));
              }}
              placeholder="Filter by date"
            />
            <select
              className="border rounded px-3 py-2 text-sm"
              onChange={e => {
                const m = e.target.value;
                setShowEntry(null);
                setEntries(entries.filter(en => en.mood && en.mood.label === m));
              }}
              defaultValue=""
            >
              <option value="">Filter by mood</option>
              {MOODS.map(m => (
                <option key={m.label} value={m.label}>{m.label}</option>
              ))}
            </select>
            <select
              className="border rounded px-3 py-2 text-sm"
              onChange={e => {
                const t = e.target.value;
                setShowEntry(null);
                setEntries(entries.filter(en => en.tags && en.tags.includes(t)));
              }}
              defaultValue=""
            >
              <option value="">Filter by tag</option>
              {TAGS.map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
            <button
              className="bg-[#e6f9f0] text-[#7a6edc] px-4 py-2 rounded font-semibold shadow hover:bg-[#d1f5e0] transition"
              onClick={() => setEntries([...entries])}
            >
              Clear Filters
            </button>
          </div>
          <div className="flex flex-col gap-6">
            {entries.length === 0 && <div className="text-gray-500">No entries yet.</div>}
            {entries.map((e, i) => (
              <div key={i} className="bg-[#f0ebff]/60 rounded-xl p-6 flex flex-col md:flex-row items-center gap-6 shadow">
                <div className="flex flex-col items-center gap-2 min-w-[120px]">
                  <span className="text-3xl" style={{ color: e.mood?.color }}>{e.mood ? getMoodIcon(e.mood.label) : <FaMeh />}</span>
                  <span className="font-semibold text-[#7a6edc]">{e.mood?.label}</span>
                  <span className="text-xs text-gray-500">Level: {e.intensity}</span>
                  <span className="text-xs text-gray-500">{e.date}</span>
                  <button
                    className={`mt-2 px-3 py-1 rounded-xl text-xs font-bold ${e.milestone ? "bg-[#7a6edc] text-white" : "bg-gray-200 text-[#7a6edc]"}`}
                    onClick={() => {
                      const updated = [...entries];
                      updated[i].milestone = !updated[i].milestone;
                      setEntries(updated);
                    }}
                  >
                    {e.milestone ? <><FaStar className="inline mr-1" /> Milestone</> : "Mark as Milestone"}
                  </button>
                </div>
                <div className="flex-1">
                  <div className="mb-2 text-gray-700 line-clamp-3">{e.text}</div>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {e.tags?.map((t, j) => (
                      <span key={j} className="bg-[#e6f9f0] text-[#7a6edc] px-2 py-1 rounded text-xs font-semibold flex items-center gap-1"><FaTag /> {t}</span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      className="text-[#7a6edc] underline text-sm font-semibold"
                      onClick={() => setShowEntry(i)}
                    >
                      View Full Entry
                    </button>
                    {e.voice && (
                      <button
                        onClick={() => e.voice && playAudio(i, e.voice)}
                        className="text-[#7a6edc] hover:text-[#5c4db0] text-sm flex items-center gap-1"
                      >
                        <FaMicrophone />
                        {isPlaying && playingEntryId === i ? 'Pause' : 'Play'} Voice
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* View Full Entry Modal */}
        {showEntry !== null && entries[showEntry] && (
          <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center">
            <div className="bg-white rounded-2xl shadow-lg p-10 max-w-4xl w-full relative">
              <button
                className="absolute top-4 right-4 text-gray-400 hover:text-[#7a6edc] text-2xl"
                onClick={() => setShowEntry(null)}
              >
                <FaTimesCircle />
              </button>
              <h2 className="text-2xl font-bold text-[#7a6edc] mb-2">Full Journal Entry</h2>
              <div className="mb-2 text-gray-700 whitespace-pre-line">{entries[showEntry].text}</div>
              <div className="flex flex-wrap gap-2 mb-2">
                {entries[showEntry].tags?.map((t, j) => (
                  <span key={j} className="bg-[#e6f9f0] text-[#7a6edc] px-2 py-1 rounded text-xs font-semibold flex items-center gap-1"><FaTag /> {t}</span>
                ))}
              </div>
              <div className="text-xs text-gray-500 mb-2">{entries[showEntry].date}</div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl" style={{ color: entries[showEntry].mood?.color }}>{entries[showEntry].mood ? getMoodIcon(entries[showEntry].mood.label) : <FaMeh />}</span>
                <span className="font-semibold text-[#7a6edc]">{entries[showEntry].mood?.label}</span>
                <span className="text-xs text-gray-500">Level: {entries[showEntry].intensity}</span>
              </div>
              {entries[showEntry].photo && <div className="mb-2 text-xs text-gray-500">Photo attached</div>}
              {entries[showEntry].voice && (
                <div className="mb-2 flex items-center gap-2">
                  <span className="text-xs text-gray-500">Voice note attached</span>
                  <button
                    onClick={() => entries[showEntry].voice && playAudio(showEntry, entries[showEntry].voice)}
                    className="text-[#7a6edc] hover:text-[#5c4db0] text-sm flex items-center gap-1"
                  >
                    <FaMicrophone />
                    {isPlaying && playingEntryId === showEntry ? 'Pause' : 'Play'} Voice
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Growth & Insights Dashboard */}
        <div className="bg-white/90 rounded-2xl shadow p-10 max-w-[95%] mx-auto mb-10">
          <h2 className="text-3xl font-bold text-[#7a6edc] mb-6 flex items-center gap-2"><FaChartLine /> Your Growth Journey</h2>
          <div className="flex flex-wrap gap-8 mb-6">
            <div className="flex flex-col items-center">
              <span className="font-semibold text-[#7a6edc] mb-1">Most Common Mood</span>
              <span className="text-2xl" style={{ color: MOODS.find(m => m.label === mostCommonMood)?.color }}>{MOODS.find(m => m.label === mostCommonMood)?.icon}</span>
              <span className="text-lg font-bold">{mostCommonMood || "-"}</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-semibold text-[#7a6edc] mb-1">Most Used Tag</span>
              <span className="text-2xl"><FaTag /></span>
              <span className="text-lg font-bold">{mostUsedTag || "-"}</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-semibold text-[#7a6edc] mb-1">Entries This Month</span>
              <span className="text-2xl"><FaCalendarAlt /></span>
              <span className="text-lg font-bold">{monthEntries.length}</span>
            </div>
          </div>
          <div className="w-full h-32 bg-[#f0ebff]/60 rounded-xl flex items-end gap-2 p-4 mb-4">
            {MOODS.map((m, i) => (
              <div key={m.label} className="flex-1 flex flex-col items-center">
                <div
                  className="w-6 rounded-t-xl"
                  style={{
                    height: `${moodCounts[i] * 16}px`,
                    background: m.color,
                    minHeight: 8,
                  }}
                ></div>
                <span className="text-xs mt-1" style={{ color: m.color }}>{m.label}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 mb-2">
            <span className="font-semibold text-[#7a6edc]">Tag Cloud:</span>
            {TAGS.map((t, i) => (
              <span key={t} className="text-sm px-2 py-1 rounded bg-[#e6f9f0] text-[#7a6edc] font-semibold" style={{ opacity: tagCounts[i] ? 1 : 0.3 }}>{t}</span>
            ))}
          </div>
          <div className="text-gray-600 mt-4 text-sm">
            {entries.length > 0 && (
              <>
                You’ve shown {new Set(entries.map(e => e.mood?.label)).size} different emotions in your journal. Keep exploring your feelings and growth!
              </>
            )}
          </div>
          <button
            className="bg-[#e6f9f0] text-[#7a6edc] px-8 py-3 rounded font-bold text-lg shadow hover:bg-[#d1f5e0] transition mt-6"
            onClick={() => setShowReflect(true)}
          >
            Reflect Back Mode
          </button>
        </div>

        {/* Reflect Back Mode */}
        {showReflect && (
          <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center">
            <div className="bg-white rounded-2xl shadow-lg p-10 max-w-4xl w-full relative">
              <button
                className="absolute top-4 right-4 text-gray-400 hover:text-[#7a6edc] text-2xl"
                onClick={() => setShowReflect(false)}
              >
                <FaTimesCircle />
              </button>
              <h2 className="text-2xl font-bold text-[#7a6edc] mb-4">Reflect Back</h2>
              <div className="mb-2 text-gray-700">This month you journaled <span className="font-bold text-[#7a6edc]">{monthEntries.length}</span> times.</div>
              <div className="mb-2 text-gray-700">Most common emotion: <span className="font-bold text-[#7a6edc]">{monthCommonMood || "-"}</span></div>
              <div className="mb-2 text-gray-700">Most used tag: <span className="font-bold text-[#7a6edc]">{mostUsedTag || "-"}</span></div>
              <textarea
                className="w-full border rounded p-3 text-lg mt-4"
                placeholder="Write a monthly reflection..."
                rows={4}
              />
              <div className="text-xs text-gray-500 mt-2">This is just for you. Reflect, celebrate, or set intentions for next month.</div>
            </div>
          </div>
        )}

        {/* Privacy + Export Controls */}
        <div className="bg-white/90 rounded-2xl shadow p-10 max-w-[95%] mx-auto mb-10 flex flex-col items-center text-center">
          <h2 className="text-3xl font-bold text-[#7a6edc] mb-4 flex items-center gap-2"><FaLock /> Privacy & Data Control</h2>
          {!pinSet ? (
            <div className="mb-4">
              <input
                type="password"
                className="border rounded px-4 py-2 text-lg mb-2"
                placeholder="Set a PIN to protect your journal"
                value={pin}
                onChange={e => setPin(e.target.value)}
              />
              <button
                className="bg-[#b7a4f9] text-white px-6 py-2 rounded font-bold text-lg shadow hover:bg-[#a290ee] transition ml-2"
                onClick={handleSetPin}
                disabled={!pin}
              >
                Set PIN
              </button>
            </div>
          ) : (
            <div className="mb-4 flex flex-col items-center">
              <div className="text-green-700 font-semibold mb-2 flex items-center gap-2"><FaCheckCircle /> PIN set. Only you can see this journal.</div>
              <button
                className="bg-[#e6f9f0] text-[#7a6edc] px-6 py-2 rounded font-bold text-lg shadow hover:bg-[#d1f5e0] transition"
                onClick={handleRemovePin}
              >
                Remove PIN
              </button>
            </div>
          )}
          <div className="text-gray-600 mb-4">Your journal is private and stored only on this device. For extra safety, set a PIN.</div>
          <button
            className="bg-[#b7a4f9] text-white px-8 py-3 rounded font-bold text-lg shadow hover:bg-[#a290ee] transition mb-2"
            onClick={exportTxt}
          >
            <FaDownload className="inline mr-2" /> Download as TXT
          </button>
          <div className="text-xs text-gray-500">(Optional encrypted cloud sync coming soon)</div>
        </div>
        
        {/* Hidden audio element for voice note playback */}
        <audio ref={audioRef} style={{ display: 'none' }} />
      </main>
    </div>
  );
} 