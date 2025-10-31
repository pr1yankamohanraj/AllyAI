"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { FaFeatherAlt, FaMagic, FaBrain, FaHeart, FaChevronRight, FaChevronLeft, FaLock, FaDownload, FaCopy, FaHistory, FaEye, FaEyeSlash, FaUniversalAccess, FaRegFileAlt, FaHandsHelping, FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import UserProfileHeader from '../components/UserProfileHeader';

export default function LiveDocumentGeneratorPage() {
  const router = useRouter();

  const [showGrounding, setShowGrounding] = useState(false);
  
  // Document simplification states
  const [documentText, setDocumentText] = useState("");
  const [simplifiedDocument, setSimplifiedDocument] = useState("");
  const [isSimplifying, setIsSimplifying] = useState(false);
  const [simplificationError, setSimplificationError] = useState("");
  const [showSimplifiedResult, setShowSimplifiedResult] = useState(false);
  
  // File upload states
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [fileName, setFileName] = useState("");

  // File upload handler
  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    const allowedTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!allowedTypes.includes(file.type)) {
      setUploadError("Please upload a PDF or DOCX file.");
      return;
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      setUploadError("File size must be less than 10MB.");
      return;
    }

    setIsUploading(true);
    setUploadError("");
    setFileName(file.name);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/upload-document', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to upload document');
      }

      setDocumentText(data.extractedText);
      setUploadError("");
    } catch (error) {
      console.error('File upload error:', error);
      setUploadError(error instanceof Error ? error.message : 'Failed to upload document. Please try again.');
      setFileName("");
    } finally {
      setIsUploading(false);
    }
  };

  // Document simplification handler
  const handleSimplifyDocument = async () => {
    if (!documentText.trim()) {
      setSimplificationError("Please paste a document to simplify.");
      return;
    }

    setIsSimplifying(true);
    setSimplificationError("");
    setShowSimplifiedResult(false);

    try {
      const response = await fetch('/api/simplify-document', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ documentText: documentText.trim() }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to simplify document');
      }

      setSimplifiedDocument(data.simplifiedDocument);
      setShowSimplifiedResult(true);
    } catch (error) {
      console.error('Document simplification error:', error);
      setSimplificationError(error instanceof Error ? error.message : 'Failed to simplify document. Please try again.');
    } finally {
      setIsSimplifying(false);
    }
  };

  // Placeholder for PDF download handler
  const handleDownloadPDF = () => {
    alert('PDF download coming soon!');
  };
  const handleStartOver = () => {
    setDocumentText("");
    setSimplifiedDocument("");
    setShowSimplifiedResult(false);
    setSimplificationError("");
    setFileName("");
    setUploadError("");
  };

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
      <main className="py-20 px-4 max-w-[2000px] mx-auto">
        <div className="max-w-[1800px] w-full mx-auto py-20 px-4 lg:px-8 flex flex-col items-center">
          <div className="mb-16 w-full flex flex-col items-center max-w-[1600px]">
            <h1 className="text-5xl font-bold text-[#7a6edc] mb-3">Trauma-Informed Document Simplifier</h1>
            <h2 className="text-2xl text-gray-700 mb-6 max-w-[1200px]">Break down complex legal documents related to sexual assault, harassment, and abuse. We translate confusing legal language into clear, understandable terms while being sensitive to your experience.</h2>
            <div className="bg-white/90 rounded-2xl shadow p-16 w-full max-w-[1400px] mx-auto mb-12">
              <h3 className="text-2xl font-bold text-[#7a6edc] mb-2">How it works</h3>
              <p className="text-lg text-gray-700">Paste or upload a legal document to get a plain-language summary, translation, and helpful guidance. We’ll help you understand your rights, next steps, and what the document means for you.</p>
            </div>
            <div className="bg-white/90 rounded-2xl shadow p-16 w-full max-w-[1400px] mx-auto mb-20 flex flex-col gap-8 items-center">
              <label htmlFor="legalDoc" className="text-xl font-semibold text-[#7a6edc] mb-2">Paste Your Legal Document</label>
              <textarea 
                id="legalDoc" 
                className="w-full min-h-[260px] border border-[#b7a4f9] rounded-xl p-8 text-lg mb-2" 
                placeholder="Paste police reports, court documents, restraining orders, school/employment letters, or any other legal documents you've received..." 
                value={documentText}
                onChange={(e) => setDocumentText(e.target.value)}
              />
              {simplificationError && (
                <div className="w-full text-red-600 text-center mb-4 font-semibold">
                  {simplificationError}
                </div>
              )}
              {uploadError && (
                <div className="w-full text-red-600 text-center mb-4 font-semibold">
                  {uploadError}
                </div>
              )}
              {fileName && (
                <div className="w-full text-green-600 text-center mb-4 font-semibold flex items-center justify-center gap-2">
                  <span>✓ Uploaded: {fileName}</span>
                  <button 
                    onClick={() => {
                      setFileName("");
                      setDocumentText("");
                    }}
                    className="text-red-500 hover:text-red-700 text-sm underline"
                  >
                    Clear
                  </button>
                </div>
              )}
              <div className="flex flex-wrap gap-6 items-center justify-center w-full">
                <label className="cursor-pointer">
                  <input
                    type="file"
                    accept=".pdf,.docx"
                    onChange={handleFileUpload}
                    className="hidden"
                    disabled={isUploading}
                  />
                  <button 
                    className={`px-8 py-3 rounded-xl font-bold text-lg shadow transition ${
                      isUploading 
                        ? 'bg-gray-400 text-white cursor-not-allowed' 
                        : 'bg-[#e6f9f0] text-[#7a6edc] hover:bg-[#d1f5e0]'
                    }`}
                    disabled={isUploading}
                  >
                    {isUploading ? 'Uploading...' : 'Upload Document (PDF, DOCX)'}
                  </button>
                </label>
                <button 
                  className={`px-10 py-3 rounded-xl font-bold text-lg shadow transition ${
                    isSimplifying 
                      ? 'bg-gray-400 text-white cursor-not-allowed' 
                      : 'bg-[#b7a4f9] text-white hover:bg-[#a290ee]'
                  }`}
                  onClick={handleSimplifyDocument}
                  disabled={isSimplifying}
                >
                  {isSimplifying ? 'Simplifying...' : 'Simplify Document'}
                </button>
              </div>
              
              {/* Simplified Document Result */}
              {showSimplifiedResult && simplifiedDocument && (
                <div className="w-full max-w-[1400px] mx-auto mb-20">
                  <div className="bg-white/90 rounded-2xl shadow p-16">
                    <h3 className="text-2xl font-bold text-[#7a6edc] mb-6 flex items-center gap-2">
                      <FaMagic className="text-xl" />
                      Simplified Document
                    </h3>
                    <div className="bg-[#f8f9ff] rounded-xl p-8 border border-[#e6e6f7]">
                      <div className="whitespace-pre-wrap text-lg leading-relaxed text-gray-800">
                        {simplifiedDocument}
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-4 mt-6 justify-center">
                      <button 
                        className="bg-[#e6f9f0] text-[#7a6edc] px-6 py-3 rounded-xl font-bold shadow hover:bg-[#d1f5e0] transition flex items-center gap-2"
                        onClick={() => navigator.clipboard.writeText(simplifiedDocument)}
                      >
                        <FaCopy className="text-sm" />
                        Copy Simplified Text
                      </button>
                      <button 
                        className="bg-[#b7a4f9] text-white px-6 py-3 rounded-xl font-bold shadow hover:bg-[#a290ee] transition flex items-center gap-2"
                        onClick={() => {
                          const blob = new Blob([simplifiedDocument], { type: 'text/plain' });
                          const url = URL.createObjectURL(blob);
                          const a = document.createElement('a');
                          a.href = url;
                          a.download = 'simplified-document.txt';
                          a.click();
                          URL.revokeObjectURL(url);
                        }}
                      >
                        <FaDownload className="text-sm" />
                        Download as Text
                      </button>
                      <button 
                        className="bg-[#f87171] text-white px-6 py-3 rounded-xl font-bold shadow hover:bg-[#ef4444] transition"
                        onClick={() => {
                          setShowSimplifiedResult(false);
                          setSimplifiedDocument("");
                          setDocumentText("");
                        }}
                      >
                        Start Over
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
          {/* Grounding Tools Modal (placeholder) */}
          {showGrounding && (
            <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center">
              <div className="bg-white rounded-2xl shadow-lg p-10 max-w-md w-full relative flex flex-col items-center text-center">
                <FaHeart className="text-4xl text-[#7a6edc] mb-4" />
                <h2 className="text-2xl font-bold text-[#7a6edc] mb-2">Grounding Tools</h2>
                <ul className="space-y-3 mb-6">
                  <li>Breathing exercises</li>
                  <li>5–4–3–2–1 method</li>
                  <li>Affirmations</li>
                  <li><button className="text-[#b7a4f9] underline" onClick={() => router.push('/ai-assistant')}>AI Support Chatbot</button></li>
                  <li><button className="text-[#b7a4f9] underline" onClick={() => router.push('/crisis-plan')}>Crisis Plan</button></li>
                </ul>
                <button
                  className="bg-[#b7a4f9] text-white px-6 py-2 rounded font-bold text-lg shadow hover:bg-[#a290ee] transition"
                  onClick={() => setShowGrounding(false)}
                >
                  Close
                </button>
              </div>
            </div>
          )}
          {/* Safety Notice */}
          <div className="w-full max-w-[1400px] mx-auto mb-8">
            <div className="bg-[#fff3cd] border border-[#ffeaa7] rounded-xl p-6 text-center">
              <h3 className="text-lg font-bold text-[#856404] mb-2">Safety First</h3>
              <p className="text-[#856404]">If you're in immediate danger, please call 911 or your local emergency services. You can also contact the National Sexual Assault Hotline at 800.656.HOPE (4673) for confidential support.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
} 