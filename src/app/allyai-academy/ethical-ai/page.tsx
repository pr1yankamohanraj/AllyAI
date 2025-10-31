'use client';

import React, { useState, useEffect } from 'react';
import SlideLesson from '../components/SlideLesson';
import BadgeEarnedModal from '../components/BadgeEarnedModal';
import AIEthicsAssessmentTool from '../components/AIEthicsAssessmentTool';
import BiasDetectionWorkshop from '../components/BiasDetectionWorkshop';
import TraumaInformedDesignWorkshop from '../components/TraumaInformedDesignWorkshop';
import PrivacyProtectionLab from '../components/PrivacyProtectionLab';
import ConsentDesignWorkshop from '../components/ConsentDesignWorkshop';
import CrisisResponseSimulation from '../components/CrisisResponseSimulation';
import TrustBuildingWorkshop from '../components/TrustBuildingWorkshop';
import CommunitySupportDesignLab from '../components/CommunitySupportDesignLab';
import AIEvaluationWorkshop from '../components/AIEvaluationWorkshop';
import FutureAIDesignChallenge from '../components/FutureAIDesignChallenge';
import { ethicalAIMinilessons } from '../data/ethicalAILessons';

const PROGRESS_KEY = 'allyai-progress';
const TRACK_KEY = 'ethical';

// Component mapping for interactive activities
const componentMap: { [key: string]: React.ComponentType<{ onComplete?: () => void }> } = {
  'AIEthicsAssessmentTool': AIEthicsAssessmentTool,
  'BiasDetectionWorkshop': BiasDetectionWorkshop,
  'TraumaInformedDesignWorkshop': TraumaInformedDesignWorkshop,
  'PrivacyProtectionLab': PrivacyProtectionLab,
  'ConsentDesignWorkshop': ConsentDesignWorkshop,
  'CrisisResponseSimulation': CrisisResponseSimulation,
  'TrustBuildingWorkshop': TrustBuildingWorkshop,
  'CommunitySupportDesignLab': CommunitySupportDesignLab,
  'AIEvaluationWorkshop': AIEvaluationWorkshop,
  'FutureAIDesignChallenge': FutureAIDesignChallenge,
};

export default function EthicalAITrack() {
  const [completedLessons, setCompletedLessons] = useState<boolean[]>(Array(ethicalAIMinilessons.length).fill(false));
  const [showCongrats, setShowCongrats] = useState(false);

  // Helper function to update progress with activity dates
  const updateProgressWithActivity = (progress: any, trackKey: string, lessonIndex: number, completed: boolean) => {
    const trackProgress = progress[trackKey] || Array(ethicalAIMinilessons.length).fill(false);
    trackProgress[lessonIndex] = completed;
    progress[trackKey] = trackProgress;
    
    // Add activity date if completing a lesson
    if (completed) {
      const today = new Date().toDateString();
      const dates = progress.dates || [];
      if (!dates.includes(today)) {
        dates.push(today);
        progress.dates = dates;
      }
    }
    
    return progress;
  };

  // Handler to mark a lesson complete
  const handleComplete = (idx: number) => {
    setCompletedLessons(prev => {
      const updated = [...prev];
      updated[idx] = true;
      if (typeof window !== 'undefined') {
        const saved = localStorage.getItem(PROGRESS_KEY);
        const progress = saved ? JSON.parse(saved) : {};
        const updatedProgress = updateProgressWithActivity(progress, TRACK_KEY, idx, true);
        localStorage.setItem(PROGRESS_KEY, JSON.stringify(updatedProgress));
      }
      return updated;
    });
  };

  // Handler to uncomplete a lesson
  const handleUncomplete = (idx: number) => {
    setCompletedLessons(prev => {
      const updated = [...prev];
      updated[idx] = false;
      if (typeof window !== 'undefined') {
        const saved = localStorage.getItem(PROGRESS_KEY);
        const progress = saved ? JSON.parse(saved) : {};
        const updatedProgress = updateProgressWithActivity(progress, TRACK_KEY, idx, false);
        localStorage.setItem(PROGRESS_KEY, JSON.stringify(updatedProgress));
      }
      return updated;
    });
  };

  // Process minilessons to replace string references with actual components
  const processedMinilessons = ethicalAIMinilessons.map(lesson => ({
    ...lesson,
    slides: lesson.slides.map(slide => ({
      ...slide,
      content: typeof slide.content === 'string' && componentMap[slide.content] 
        ? React.createElement(componentMap[slide.content], { onComplete: () => {
            // Find the lesson index and mark it complete
            const lessonIndex = ethicalAIMinilessons.findIndex(l => l.lessonKey === lesson.lessonKey);
            if (lessonIndex !== -1) {
              handleComplete(lessonIndex);
            }
          }})
        : slide.content
    }))
  }));

  // Load completion state from localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(PROGRESS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        const ethicalProgress = parsed[TRACK_KEY] || [];
        setCompletedLessons(Array(processedMinilessons.length).fill(false).map((_, i) => !!ethicalProgress[i]));
      }
    }
  }, []);

  // Show congratulations modal when all lessons are complete
  useEffect(() => {
    if (completedLessons.every(Boolean) && completedLessons.length === processedMinilessons.length) {
      setShowCongrats(true);
    }
  }, [completedLessons]);



  return (
    <div className="min-h-screen bg-[#f9f7ff] font-serif text-[#3a3a3a] px-4 py-12">
      {showCongrats && (
        <BadgeEarnedModal
          badgeName="Ethical AI for Sexual Assault Survivor Support Completed!"
          description="Congratulations on completing all 10 minilessons and building your ethical AI skills! You're now equipped to create and use technology that truly supports and protects sexual assault survivors."
          onClose={() => setShowCongrats(false)}
        />
      )}
      <div className="max-w-[1400px] mx-auto space-y-16">
        <section>
          <h1 className="text-5xl font-bold text-[#8f81d6] mb-4">Ethical AI for Sexual Assault Survivor Support</h1>
          <p className="text-xl mb-6">Learn how to build and use trauma-informed, survivor-centered technology. This journey is packed with interactive tools, real-world scenarios, and practical skills for anyone creating or using tech to support sexual assault survivors.</p>
        </section>
        <section className="space-y-8">
          {processedMinilessons.map((lesson, idx) => (
            <SlideLesson
              key={lesson.lessonKey}
              slides={lesson.slides}
              lessonKey={lesson.lessonKey}
              completed={completedLessons[idx]}
              onComplete={() => handleComplete(idx)}
              onUncomplete={() => handleUncomplete(idx)}
            />
          ))}
        </section>
      </div>
    </div>
  );
} 