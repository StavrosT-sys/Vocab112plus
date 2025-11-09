export interface Lesson {
  day: number;
  week: number;
  title: string;
  new_words: string[];
  phrases: string[];
  new_words_count: number;
  cumulative_count: number;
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
