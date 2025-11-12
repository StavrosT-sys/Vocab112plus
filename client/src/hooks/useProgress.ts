import { useEffect, useState } from 'react';
import type { UserProgress } from '@/types/lesson';

const STORAGE_KEY = 'vocab112_progress';

const defaultProgress: UserProgress = {
  completedLessons: [],
  currentDay: 1,
  lastStudiedDate: new Date().toISOString(),
  streak: 0,
  totalWordsLearned: 0,
};

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(defaultProgress);

  // Load progress from localStorage
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setProgress(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse progress:', e);
      }
    }
  }, []);

  // Save progress to localStorage
  const saveProgress = (newProgress: Partial<UserProgress>) => {
    setProgress(prev => {
      const updated = { ...prev, ...newProgress };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  const completeLesson = (day: number, wordsLearned: number) => {
    // Don't complete if already completed
    if (progress.completedLessons.includes(day)) {
      return;
    }

    const today = new Date().toISOString().split('T')[0];
    const lastStudied = progress.lastStudiedDate.split('T')[0];
    
    // Calculate streak
    let newStreak = progress.streak;
    if (today !== lastStudied) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split('T')[0];
      
      if (lastStudied === yesterdayStr) {
        newStreak += 1;
      } else {
        newStreak = 1;
      }
    }

    saveProgress({
      completedLessons: Array.from(new Set([...progress.completedLessons, day])),
      currentDay: Math.max(day + 1, progress.currentDay),
      lastStudiedDate: new Date().toISOString(),
      streak: newStreak,
      totalWordsLearned: progress.totalWordsLearned + wordsLearned,
    });
  };

  const resetProgress = () => {
    localStorage.removeItem(STORAGE_KEY);
    setProgress(defaultProgress);
  };

  const getTotalCompletedLessons = () => {
    return progress.completedLessons.length;
  };

  const getCurrentWeek = () => {
    return Math.floor(progress.completedLessons.length / 7) + 1;
  };

  return {
    progress,
    completeLesson,
    resetProgress,
    isLessonCompleted: (day: number) => progress.completedLessons.includes(day),
    getTotalCompletedLessons,
    getCurrentWeek,
  };
}
