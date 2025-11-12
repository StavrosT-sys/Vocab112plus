export interface Lesson {
  id: number;
  day: number;
  week: number;
  title: string;
  new_words: string[];
  new_words_count: number;
  total_words_learned: number;
  phrases: string[];
  phrases_count: number;
  is_review: boolean;
  // Legacy fields for backward compatibility
  level?: string;
  description?: string;
  words?: string[];
  word_count?: number;
  cumulative_count?: number;
  oxford_assigned?: number;
  oxford_used?: number;
  oxford_missing?: string[];
  error?: string;
}

export interface UserProgress {
  completedLessons: number[];
  currentDay: number;
  lastStudiedDate: string;
  streak: number;
  totalWordsLearned: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedDate?: string;
}
