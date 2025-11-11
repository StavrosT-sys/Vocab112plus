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
        setLessons(data.lessons || data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return { lessons, loading, error };
}
