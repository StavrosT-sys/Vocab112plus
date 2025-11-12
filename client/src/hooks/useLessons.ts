import { useEffect, useState } from 'react';
import type { Lesson } from '@/types/lesson';

export function useLessons() {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/lessons_oxford.json')
      .then(res => {
        if (!res.ok) throw new Error('Failed to load lessons');
        return res.json();
      })
      .then(data => {
        // Extract lessons array from Oxford data structure
        const lessonsData = data.lessons || data;
        
        // Map Oxford data structure to expected Lesson type
        const mappedLessons = lessonsData.map((lesson: any) => ({
          ...lesson,
          new_words_count: lesson.word_count || lesson.new_words?.length || 0,
        }));
        
        setLessons(mappedLessons);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return { lessons, loading, error };
}
