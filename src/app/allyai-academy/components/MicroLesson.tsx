import React, { useState, useRef } from 'react';

interface MicroLessonProps {
  title: string;
  content: React.ReactNode;
  children?: React.ReactNode;
  onComplete?: () => void;
  completed?: boolean;
}

export default function MicroLesson({ title, content, children, onComplete, completed }: MicroLessonProps) {
  const [speaking, setSpeaking] = useState(false);
  const synthRef = useRef<SpeechSynthesisUtterance | null>(null);

  const handleListen = () => {
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    const utter = new window.SpeechSynthesisUtterance(
      `${title}. ${typeof content === 'string' ? content : getTextFromReactNode(content)}`
    );
    synthRef.current = utter;
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utter);
  };

  // Helper to extract text from ReactNode
  function getTextFromReactNode(node: React.ReactNode): string {
    if (typeof node === 'string') return node;
    if (Array.isArray(node)) return node.map(getTextFromReactNode).join(' ');
    if (React.isValidElement(node)) {
      // Type guard for ReactElement
      const el = node as React.ReactElement<any, any>;
      return getTextFromReactNode(el.props.children);
    }
    return '';
  }

  return (
    <section className="p-6 bg-[#f9f7ff] rounded-lg shadow mb-6">
      <div className="flex items-center gap-2 mb-2">
        <h2 className="text-2xl font-semibold">{title}</h2>
        <button
          onClick={handleListen}
          className={`px-3 py-1 rounded text-sm font-medium ${speaking ? 'bg-[#b7a4f9] text-white' : 'bg-white border border-[#b7a4f9] text-[#5c4db0]'}`}
          aria-label={speaking ? 'Stop audio' : 'Listen to lesson'}
        >
          {speaking ? 'Stop' : 'Listen'}
        </button>
      </div>
      <div className="mb-4 text-base text-gray-700">{content}</div>
      {children && <div className="mb-4">{children}</div>}
      {onComplete && (
        <button
          className={`px-6 py-2 rounded transition font-semibold ${completed ? 'bg-green-200 text-green-800 cursor-default' : 'bg-[#b7a4f9] text-white hover:bg-[#f0ebff] hover:text-[#5c4db0] cursor-pointer'}`}
          onClick={completed ? undefined : onComplete}
          disabled={completed}
        >
          {completed ? 'Completed' : 'Mark Complete'}
        </button>
      )}
    </section>
  );
} 