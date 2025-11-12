import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface ProgressData {
  completedLessons: number[]; // Array of completed lesson day numbers
  learnedWords: string[]; // Array of learned word strings
  lastStudyDate: string | null; // ISO date string
  studyStreak: number; // Consecutive days studied
  startDate: string | null; // ISO date string when user started
}

interface ProgressContextType {
  progress: ProgressData;
  completeLesson: (day: number, words: string[]) => void;
  isLessonCompleted: (day: number) => boolean;
  getTotalCompletedLessons: () => number;
  getTotalLearnedWords: () => number;
  getStudyStreak: () => number;
  getCurrentWeek: () => number;
  resetProgress: () => void;
}

const defaultProgress: ProgressData = {
  completedLessons: [],
  learnedWords: [],
  lastStudyDate: null,
  studyStreak: 0,
  startDate: null,
};

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

const STORAGE_KEY = 'vocab112_progress';

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<ProgressData>(defaultProgress);

  // Load progress from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setProgress(parsed);
      } catch (error) {
        console.error('Failed to parse stored progress:', error);
      }
    }
  }, []);

  // Save progress to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  const completeLesson = (day: number, words: string[]) => {
    setProgress((prev) => {
      // Don't complete if already completed
      if (prev.completedLessons.includes(day)) {
        return prev;
      }

      const today = new Date().toISOString().split('T')[0];
      const lastStudy = prev.lastStudyDate;
      
      // Calculate streak
      let newStreak = prev.studyStreak;
      if (lastStudy) {
        const lastDate = new Date(lastStudy);
        const todayDate = new Date(today);
        const diffDays = Math.floor((todayDate.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));
        
        if (diffDays === 0) {
          // Same day, keep streak
          newStreak = prev.studyStreak;
        } else if (diffDays === 1) {
          // Consecutive day, increment streak
          newStreak = prev.studyStreak + 1;
        } else {
          // Streak broken, reset to 1
          newStreak = 1;
        }
      } else {
        // First lesson ever
        newStreak = 1;
      }

      // Add new words (avoid duplicates)
      const newWords = words.filter(word => !prev.learnedWords.includes(word));

      return {
        completedLessons: [...prev.completedLessons, day].sort((a, b) => a - b),
        learnedWords: [...prev.learnedWords, ...newWords],
        lastStudyDate: today,
        studyStreak: newStreak,
        startDate: prev.startDate || today,
      };
    });
  };

  const isLessonCompleted = (day: number): boolean => {
    return progress.completedLessons.includes(day);
  };

  const getTotalCompletedLessons = (): number => {
    return progress.completedLessons.length;
  };

  const getTotalLearnedWords = (): number => {
    return progress.learnedWords.length;
  };

  const getStudyStreak = (): number => {
    return progress.studyStreak;
  };

  const getCurrentWeek = (): number => {
    const completedCount = progress.completedLessons.length;
    return Math.floor(completedCount / 7) + 1;
  };

  const resetProgress = () => {
    setProgress(defaultProgress);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <ProgressContext.Provider
      value={{
        progress,
        completeLesson,
        isLessonCompleted,
        getTotalCompletedLessons,
        getTotalLearnedWords,
        getStudyStreak,
        getCurrentWeek,
        resetProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (context === undefined) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
}
