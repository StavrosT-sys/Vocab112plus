export interface Lesson {
  id: number;
  level?: string; // CEFR level: A1, A2, B1, B2
  day?: number; // Legacy field
  week?: number; // Legacy field
  title: string;
  description?: string;
  words?: string[]; // Oxford 3000 structure
  new_words: string[];
  phrases: string[];
  word_count?: number; // Oxford 3000 structure
  new_words_count: number;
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
