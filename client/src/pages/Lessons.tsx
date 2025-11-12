import { useLessons } from '@/hooks/useLessons';
import { useProgress } from '@/hooks/useProgress';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Link } from 'wouter';
import { CheckCircle2, Circle, Lock, BookOpen, RefreshCw } from 'lucide-react';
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

  // Group lessons by week
  const weekGroups = lessons.reduce((acc, lesson) => {
    const week = lesson.week || 1;
    if (!acc[week]) acc[week] = [];
    acc[week].push(lesson);
    return acc;
  }, {} as Record<number, typeof lessons>);

  // Sort weeks
  const sortedWeeks = Object.keys(weekGroups)
    .map(Number)
    .sort((a, b) => a - b);

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-foreground mb-2">
          All Lessons
        </h1>
        <p className="text-lg text-muted-foreground">
          112 lessons organized by grammar progression over 16 weeks
        </p>
      </div>

      {/* Weeks */}
      {sortedWeeks.map(week => {
        const weekLessons = weekGroups[week] || [];
        if (weekLessons.length === 0) return null;
        
        const completedInWeek = weekLessons.filter(l => isLessonCompleted(l.id)).length;
        const totalWords = weekLessons.reduce((sum, l) => sum + (l.new_words_count || 0), 0);

        return (
          <div key={week} className="space-y-4">
            {/* Week Header */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-foreground flex items-center gap-3">
                  Week {week}
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  {completedInWeek} of {weekLessons.length} lessons completed • {totalWords} new words
                </p>
              </div>
              <Badge variant="outline" className="text-sm">
                {weekLessons.length} lessons
              </Badge>
            </div>

            {/* Lesson Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {weekLessons.map(lesson => {
                const completed = isLessonCompleted(lesson.id);
                const isReview = lesson.is_review || lesson.new_words_count === 0;

                return (
                  <Link key={lesson.id} href={`/lesson/${lesson.id}`}>
                    <Card
                      className={cn(
                        'transition-all hover:shadow-lg cursor-pointer h-full',
                        completed && 'bg-muted/30',
                        isReview && 'border-secondary/50'
                      )}
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-xs font-medium text-muted-foreground">
                                Day {lesson.day}
                              </span>
                              {isReview && (
                                <Badge variant="secondary" className="text-xs">
                                  <RefreshCw className="w-3 h-3 mr-1" />
                                  Review
                                </Badge>
                              )}
                            </div>
                            <CardTitle className="text-base leading-tight">
                              {lesson.title}
                            </CardTitle>
                          </div>
                          {completed ? (
                            <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                          ) : (
                            <Circle className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                          )}
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2 text-sm">
                          {!isReview && (
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <BookOpen className="w-4 h-4" />
                              <span>{lesson.new_words_count} new words</span>
                            </div>
                          )}
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <span className="text-xs">
                              {lesson.phrases_count || 0} phrases
                            </span>
                          </div>
                        </div>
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
