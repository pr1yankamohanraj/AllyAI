'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';

export default function StorySummaryReview() {
  const router = useRouter();
  const [summary, setSummary] = useState('');
  const [status, setStatus] = useState<'processing' | 'ANALYSIS_COMPLETE' | 'EMERGENCY_PROTOCOL_ACTIVATED' | 'error'>('processing');
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [userCorrections, setUserCorrections] = useState('');
  const [contentNotice, setContentNotice] = useState('');
  const [caseId, setCaseId] = useState('');
  const [error, setError] = useState<{ title: string; message: string } | null>(null);
  const [correctionHistory, setCorrectionHistory] = useState<string[]>([]);
  const [isCorrectionApplied, setIsCorrectionApplied] = useState(false);
  const retryCount = useRef(0);
  const [nextStep, setNextStep] = useState<string | null>(null);

  const fetchSummary = async (isRetry = false, corrections = '') => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000);

    try {
      const story = sessionStorage.getItem('survivorStory');
      if (!story) {
        throw { title: 'Missing Information', message: 'No story found in session storage' };
      }

      const response = await fetch('/api/generate-summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          experience: story,
          format: 'text',
          userCorrections: corrections,
          previousSummary: corrections ? summary : null, // Include previous summary when making corrections
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        let errorObj = { title: 'Server Error', message: `Status ${response.status}` };
        try {
          const data = await response.json();
          errorObj = { title: data.error || 'Server Error', message: data.message || `Status ${response.status}` };
        } catch {
          const text = await response.text();
          errorObj = { title: 'Server Error', message: text || `Status ${response.status}` };
        }
        console.error('API error:', response.status, errorObj);
        throw errorObj;
      }

      const data = await response.json();

      if (data.status === 'EMERGENCY' || data.status === 'EMERGENCY_PROTOCOL_ACTIVATED') {
        setStatus('EMERGENCY_PROTOCOL_ACTIVATED');
        setCaseId(data.caseId || '');
        setError({
          title: 'Emergency Protocol Activated',
          message: 'Your story triggered our emergency safety protocol. Immediate support resources are available. If you are in danger, please contact emergency services or a trusted person right away.'
        });
        return;
      }

      if (!data.legalAnalysis) {
        throw { title: 'No Analysis Returned', message: 'The server did not return any summary.' };
      }

      setSummary(data.legalAnalysis);
      setStatus('ANALYSIS_COMPLETE');
      setContentNotice(data.securityNotice || '');
      setError(null);
      retryCount.current = 0;

      // Track successful corrections
      if (corrections) {
        setCorrectionHistory(prev => [...prev, corrections]);
        setIsCorrectionApplied(true);
      }
    } catch (err) {
      if (err instanceof Error) {
        console.error('Summary generation error:', err.message, err.stack);
      } else {
        console.error('Summary generation error:', err);
      }
      setStatus('error');
      setError(err && typeof err === 'object' && 'title' in err && 'message' in err
        ? { title: String((err as any).title), message: String((err as any).message) }
        : { title: 'Error', message: (err as any)?.message || 'An unknown error occurred.' });
      if (!isRetry && retryCount.current < 2) {
        retryCount.current += 1;
        setTimeout(() => fetchSummary(true, corrections), 1000 * retryCount.current);
      }
    } finally {
      setIsRegenerating(false);
    }
  };

  useEffect(() => {
    fetchSummary();
  }, []);

  const handleApprove = () => {
    const finalVersion = userCorrections
      ? `${summary}\n\nUser Corrections:\n${userCorrections}`
      : summary;
    console.log('Starting AI-guided reporting journey. Saving summary:', finalVersion);
    sessionStorage.setItem('finalSummary', finalVersion);
    sessionStorage.setItem('reportingJourneyStarted', 'true');
    router.push('/next-steps');
  };

  const handleRegenerate = () => {
    if (!userCorrections.trim()) {
      setError({
        title: 'No Corrections',
        message: 'Please provide corrections before requesting a revision.'
      });
      return;
    }

    setIsRegenerating(true);
    setStatus('processing');
    setError(null);
    fetchSummary(false, userCorrections);
  };

  const handleContactSupport = () => {
    router.push('/contact?urgent=true');
  };

  const handleCorrectionExample = () => {
    setUserCorrections(prev => prev + 
      (prev ? '\n\nExample correction: "The date was March 15th, not March 20th."' : 
      'Example correction: "The date was March 15th, not March 20th."'));
  };

  const handleClearCorrections = () => {
    setUserCorrections('');
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#f9f7ff] text-[#3a3a3a] font-serif relative">
      {/* Visual Effect Background */}
      <div
        className="fixed inset-0 -z-10 pointer-events-none"
        style={{
          background: `radial-gradient(circle at top left, #ffffff 15%, transparent 40%), radial-gradient(circle at bottom right, #c6b8ff 15%, transparent 40%)`,
          mixBlendMode: 'soft-light',
          opacity: 0.35,
        }}
      />

      {/* Navigation */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/90 shadow-sm">
        <nav className="max-w-[1600px] mx-auto flex justify-between items-center px-24 py-6">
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
              className={`font-semibold transition duration-300 ${
                isButton
                  ? 'bg-[#b7a4f9] text-white px-6 py-3 rounded-md shadow-md hover:bg-[#f0ebff]'
                  : 'hover:underline px-4 py-2'
              }`}
            >
              {label}
            </button>
          ))}
        </nav>
      </header>

      {/* Main Content */}
      <main className="max-w-screen-xl mx-auto px-6 py-20 space-y-16">
        <section className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#8f81d6] mb-4">
            {status === 'EMERGENCY_PROTOCOL_ACTIVATED'
              ? 'Special Handling Required'
              : status === 'ANALYSIS_COMPLETE'
              ? 'Review Your Legal Analysis'
              : status === 'error'
              ? 'Something Went Wrong'
              : 'Processing Your Story'}
          </h1>
          <p className="text-xl text-gray-700 max-w-4xl mx-auto">
            {status === 'EMERGENCY_PROTOCOL_ACTIVATED'
              ? 'Our team has escalated your case and will contact you shortly.'
              : status === 'ANALYSIS_COMPLETE'
              ? 'Here is a legal summary of your experience generated with trauma-informed AI. When you\'re ready, click "Start AI-Guided Journey" to begin your personalized reporting process with step-by-step guidance.'
              : status === 'error'
              ? error?.message
              : 'Analyzing your experience with care and confidentiality.'}
          </p>
        </section>

        {/* Conditional UI Blocks */}
        {status === 'EMERGENCY_PROTOCOL_ACTIVATED' ? (
          <section className="bg-white p-10 rounded-xl shadow-xl max-w-5xl mx-auto space-y-6 text-center">
            <div className="text-green-600 text-2xl font-semibold">✓ Crisis Support Activated</div>
            <p>You'll receive a confidential outreach from a support specialist shortly.</p>
            {caseId && (
              <div className="bg-gray-100 inline-block px-4 py-2 rounded-md font-mono">
                Case ID: {caseId}
              </div>
            )}
            <button
              onClick={handleContactSupport}
              className="bg-[#b7a4f9] hover:bg-[#f0ebff] text-white px-8 py-3 rounded-md font-semibold shadow-md transition"
            >
              Contact Support Now
            </button>
          </section>
        ) : (
          <section className="bg-white p-10 rounded-xl shadow-xl max-w-5xl mx-auto space-y-10">
            <div>
              <h2 className="text-xl font-semibold mb-3">Legal Summary</h2>
              <div className="bg-gray-50 border border-gray-300 p-6 rounded-md min-h-[220px]">
                {status === 'processing' ? (
                  <div className="flex items-center gap-3 text-gray-500">
                    <div className="h-5 w-5 border-b-2 border-[#8f81d6] rounded-full animate-spin" />
                    <span>Analyzing...</span>
                  </div>
                ) : status === 'error' ? (
                  <div className="text-red-600">
                    <p className="font-bold">{error?.title}</p>
                    <p>{error?.message}</p>
                  </div>
                ) : (
                  <>
                    <pre className="whitespace-pre-wrap">{summary}</pre>
                    {contentNotice && (
                      <p className="text-sm text-gray-500 mt-4 italic">
                        ⚠️ {contentNotice}
                      </p>
                    )}
                    {isCorrectionApplied && (
                      <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-md">
                        <p className="text-green-700 font-medium">✓ Your corrections have been applied to this version.</p>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>

            {status === 'ANALYSIS_COMPLETE' && (
              <>
                {/* Next Steps Menu and Panel removed; now on /next-steps */}
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <h2 className="text-xl font-semibold">Your Comments or Corrections</h2>
                    <div className="flex gap-2">
                      <button 
                        onClick={handleCorrectionExample}
                        className="text-sm text-[#8f81d6] hover:underline"
                      >
                        Need help formatting?
                      </button>
                      <button 
                        onClick={handleClearCorrections}
                        className="text-sm text-gray-500 hover:underline"
                      >
                        Clear
                      </button>
                    </div>
                  </div>
                  <textarea
                    value={userCorrections}
                    onChange={(e) => {
                      setUserCorrections(e.target.value);
                      setIsCorrectionApplied(false);
                    }}
                    rows={4}
                    className="w-full p-4 border border-gray-300 rounded-md"
                    placeholder="Add specific corrections (e.g., 'The date was March 15th, not March 20th')"
                  />
                  {correctionHistory.length > 0 && (
                    <details className="mt-2">
                      <summary className="text-sm text-gray-500 cursor-pointer">Previous corrections</summary>
                      <ul className="text-sm text-gray-600 mt-1 space-y-1">
                        {correctionHistory.map((correction, i) => (
                          <li key={i} className="pl-2 border-l-2 border-gray-200">
                            {correction}
                          </li>
                        ))}
                      </ul>
                    </details>
                  )}
                </div>
                <div className="flex flex-wrap justify-between items-center gap-4">
                  <div className="space-x-4">
                    <button
                      onClick={handleRegenerate}
                      disabled={isRegenerating || !userCorrections.trim()}
                      className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-3 rounded-md transition font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isRegenerating ? 'Regenerating...' : 'Apply Corrections'}
                    </button>
                    {error && error.title === 'No Corrections' && (
                      <span className="text-red-500 text-sm">{error.message}</span>
                    )}
                  </div>
                  <button
                    onClick={handleApprove}
                    disabled={isRegenerating}
                    className="bg-[#b7a4f9] hover:bg-[#f0ebff] text-white px-8 py-3 rounded-lg font-semibold shadow-md transition disabled:opacity-50"
                  >
                    Start AI-Guided Journey
                  </button>
                </div>
              </>
            )}
          </section>
        )}
      </main>
    </div>
  );
}