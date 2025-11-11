import { useLessons } from '@/hooks/useLessons';
import { useProgress } from '@/hooks/useProgress';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Link } from 'wouter';
import { CheckCircle2, Circle, Lock } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

export default function Lessons() {
  const { lessons, loading } = useLessons();
  const { progress, isLessonCompleted } = useProgress();

  if (loading) {
    return (
      <div className="p-8 space-y-6">
        <Skeleton className="h-12 w-64" />
        {[...Array(3)].map((_, i) => (
          <div key={i} className="space-y-4">
            <Skeleton className="h-8 w-32" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[...Array(7)].map((_, j) => (
                <Skeleton key={j} className="h-40" />
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Group lessons by CEFR level
  const levelGroups = lessons.reduce((acc, lesson) => {
    const level = lesson.level || 'A1';
    if (!acc[level]) acc[level] = [];
    acc[level].push(lesson);
    return acc;
  }, {} as Record<string, typeof lessons>);

  // CEFR level order
  const levelOrder = ['A1', 'A2', 'B1', 'B2'];
  const levelNames = {
    A1: 'Beginner',
    A2: 'Elementary',
    B1: 'Intermediate',
    B2: 'Upper Intermediate'
  };

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-foreground mb-2">
          All Lessons
        </h1>
        <p className="text-lg text-muted-foreground">
          102 lessons organized by CEFR levels (A1 to B2)
        </p>
      </div>

      {/* CEFR Levels */}
      {levelOrder.map(level => {
        const levelLessons = levelGroups[level] || [];
        if (levelLessons.length === 0) return null;
        
        const completedInLevel = levelLessons.filter(l => isLessonCompleted(l.id)).length;

        return (
          <div key={level} className="space-y-4">
            {/* Level Header */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-foreground flex items-center gap-3">
                  {level} - {levelNames[level as keyof typeof levelNames]}
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  {completedInLevel} of {levelLessons.length} lessons completed
                </p>
              </div>
              <Badge variant="outline" className="text-sm">
                {levelLessons.length} lessons
              </Badge>
            </div>

            {/* Lesson Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {levelLessons.map(lesson => {
                const completed = isLessonCompleted(lesson.id);
                const isReview = lesson.new_words_count === 0;

                return (
                  <Link key={lesson.id} href={`/lesson/${lesson.id}`}>
                    <Card
                      className={cn(
                        'transition-all hover:shadow-lg cursor-pointer h-full',
                        completed && 'bg-muted/30'
                      )}
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1">
                            <CardTitle className="text-sm font-semibold text-muted-foreground mb-1">
                              Lesson {lesson.id}
                            </CardTitle>
                            <CardDescription className="text-base font-semibold text-foreground line-clamp-2">
                              {lesson.title}
                            </CardDescription>
                          </div>
                          <div>
                            {completed ? (
                              <CheckCircle2 className="w-5 h-5 text-secondary" />
                            ) : (
                              <Circle className="w-5 h-5 text-muted-foreground" />
                            )}
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        {isReview ? (
                          <Badge variant="outline" className="text-xs">
                            Review Lesson
                          </Badge>
                        ) : (
                          <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <span className="font-semibold text-primary">
                                {lesson.new_words_count}
                              </span>
                              new words
                            </span>
                            <span>•</span>
                            <span>{lesson.phrases.length} phrases</span>
                          </div>
                        )}

                      </CardContent>
                    </Card>
                  </Link>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
