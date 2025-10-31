'use client';

import React, { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { FaMicrophone } from 'react-icons/fa';

export default function LearnAboutSexualAssault() {
  const router = useRouter();
  const [storyText, setStoryText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(null);
  const [audioURL, setAudioURL] = useState<string | null>(null);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [error, setError] = useState<string | null>(null);
  const audioChunks = useRef<Blob[]>([]);

  const bgColor = '#ffffff';
  const pastelPurpleLight = '#c6b8ff';
  const headerBgColor = '#f9f7ff';

  const handleVoiceRecording = async () => {
    if (!isRecording) {
      // Start recording
      try {
        setError(null);
        const stream = await navigator.mediaDevices.getUserMedia({ 
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            sampleRate: 44100
          } 
        });
        
        // Try different MIME types for better browser compatibility
        const mimeTypes = [
          'audio/webm;codecs=opus',
          'audio/webm',
          'audio/mp4',
          'audio/ogg;codecs=opus',
          'audio/wav'
        ];
        
        let selectedMimeType = '';
        for (const mimeType of mimeTypes) {
          if (MediaRecorder.isTypeSupported(mimeType)) {
            selectedMimeType = mimeType;
            break;
          }
        }
        
        if (!selectedMimeType) {
          throw new Error('No supported audio format found');
        }
        
        console.log('Using MIME type:', selectedMimeType);
        
        const recorder = new MediaRecorder(stream, { mimeType: selectedMimeType });
        setMediaRecorder(recorder);
        audioChunks.current = [];
        
        recorder.ondataavailable = (e) => {
          console.log('Data available:', e.data.size, 'bytes');
          if (e.data.size > 0) {
            audioChunks.current.push(e.data);
          }
        };
        
        recorder.onstop = () => {
          console.log('Recording stopped, chunks:', audioChunks.current.length);
          const blob = new Blob(audioChunks.current, { type: selectedMimeType });
          console.log('Created blob:', blob.size, 'bytes');
          setAudioBlob(blob);
          const url = URL.createObjectURL(blob);
          setAudioURL(url);
          
          // Stop all tracks to release microphone
          stream.getTracks().forEach(track => track.stop());
        };
        
        recorder.onerror = (event) => {
          console.error('MediaRecorder error:', event);
          setError('Recording error occurred');
          setIsRecording(false);
        };
        
        recorder.start(1000); // Collect data every second
        setIsRecording(true);
        console.log('Recording started');
        
      } catch (err) {
        console.error('Recording error:', err);
        setError(err instanceof Error ? err.message : 'Failed to start recording');
        alert(`Microphone access denied or not available: ${err instanceof Error ? err.message : 'Unknown error'}`);
      }
    } else {
      // Stop recording
      try {
        if (mediaRecorder && mediaRecorder.state !== 'inactive') {
          mediaRecorder.stop();
        }
        setIsRecording(false);
        console.log('Stopping recording');
      } catch (err) {
        console.error('Error stopping recording:', err);
        setError('Error stopping recording');
        setIsRecording(false);
      }
    }
  };

  const handleDeleteRecording = () => {
    if (audioURL) {
      URL.revokeObjectURL(audioURL);
    }
    setAudioURL(null);
    setAudioBlob(null);
    audioChunks.current = [];
    setError(null);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (storyText.trim()) {
      sessionStorage.setItem('survivorStory', storyText);
    }
    if (audioBlob) {
      const reader = new FileReader();
      reader.onloadend = () => {
        sessionStorage.setItem('survivorStoryAudio', reader.result as string);
        router.push('/story-summary-review');
      };
      reader.readAsDataURL(audioBlob);
      return;
    }
    router.push('/story-summary-review');
  };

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
          {[
            { label: 'Home', route: '/' },
            { label: 'Knowledge Hub', route: '/knowledge-hub' },
            { label: 'Support Hub', route: '/support-hub' },
            { label: 'Contact', route: '/contact' },
            { label: 'Aid Provider Login', route: '/provider-login', isButton: true },
          ].map(({ label, route, isButton }) => (
            <button
              key={label}
              onClick={() => router.push(route)}
              className={`transition duration-300 font-semibold ${
                isButton
                  ? 'bg-[#b7a4f9] text-white hover:bg-[#f0ebff] px-6 py-3 rounded-md shadow-md'
                  : 'hover:underline px-4 py-2'
              }`}
            >
              {label}
            </button>
          ))}
        </nav>
      </div>

      <main className="px-6 py-20 max-w-[1400px] mx-auto space-y-20">
        <section className="text-center">
          <h1 className="text-6xl font-bold text-[#8f81d6] mb-8">
            Victim Intake Form
          </h1>
          <p className="text-3xl text-gray-700 leading-relaxed max-w-6xl mx-auto px-10">
            Sharing your story can help others who are also struggling. Use text or voice-to-text to describe what happened.
          </p>
        </section>

        <section className="flex flex-col justify-center items-center -translate-y-8">
          <div className="bg-white rounded-2xl shadow-2xl p-16 w-full max-w-[1000px] text-left text-[#3a3a3a]">
            <form onSubmit={handleSubmit} className="space-y-14">
              <div>
                <label htmlFor="story" className="block text-2xl font-semibold mb-3">
                  Your story (text)
                </label>
                <textarea
                  id="story"
                  name="story"
                  rows={8}
                  value={storyText}
                  onChange={(e) => setStoryText(e.target.value)}
                  className="w-full text-xl border border-gray-300 rounded-md px-6 py-4 resize-none"
                  required
                />
              </div>

              <div className="flex flex-col items-center gap-4">
                <label className="text-2xl font-semibold mb-2">Your story (voice)</label>
                <button
                  type="button"
                  onClick={handleVoiceRecording}
                  className={`${isRecording ? 'bg-red-500' : 'bg-[#9b8ae0]'} hover:bg-[#b7a4f9] px-16 py-5 rounded-md shadow-md transition flex items-center justify-center gap-3 text-white text-2xl font-semibold`}
                  disabled={false}
                >
                  <FaMicrophone size={32} />
                  {isRecording ? 'Stop Recording' : 'Record Voice'}
                </button>
                {isRecording && (
                  <p className="text-gray-500">Recording... Click again to stop.</p>
                )}
                {error && (
                  <p className="text-red-500 text-sm">{error}</p>
                )}
                {audioURL && !isRecording && (
                  <div className="flex flex-col items-center gap-2 mt-2 w-full">
                    <audio src={audioURL} controls className="w-full max-w-md" />
                    <button
                      type="button"
                      onClick={handleDeleteRecording}
                      className="text-red-600 underline text-sm mt-1"
                    >
                      Delete Recording
                    </button>
                  </div>
                )}
              </div>

              <div className="text-center pt-6">
                <button
                  type="submit"
                  disabled={!storyText.trim()}
                  className="bg-[#b7a4f9] text-white hover:bg-[#f0ebff] px-14 py-4 rounded-md shadow-md hover:underline transition cursor-pointer text-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue to Summary
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}