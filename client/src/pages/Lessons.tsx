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

  // Group lessons by week
  const weekGroups = lessons.reduce((acc, lesson) => {
    const week = lesson.week;
    if (!acc[week]) acc[week] = [];
    acc[week].push(lesson);
    return acc;
  }, {} as Record<number, typeof lessons>);

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-foreground mb-2">
          All Lessons
        </h1>
        <p className="text-lg text-muted-foreground">
          112 days of structured English learning
        </p>
      </div>

      {/* Weeks */}
      {Object.entries(weekGroups).map(([week, weekLessons]) => {
        const weekNum = parseInt(week);
        const completedInWeek = weekLessons.filter(l => isLessonCompleted(l.day)).length;
        const isCurrentWeek = Math.ceil(progress.currentDay / 7) === weekNum;

        return (
          <div key={week} className="space-y-4">
            {/* Week Header */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-foreground flex items-center gap-3">
                  Week {week}
                  {isCurrentWeek && (
                    <Badge variant="default" className="text-xs">
                      Current Week
                    </Badge>
                  )}
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  {completedInWeek} of {weekLessons.length} lessons completed
                </p>
              </div>
              <div className="text-sm text-muted-foreground">
                Days {weekLessons[0].day}-{weekLessons[weekLessons.length - 1].day}
              </div>
            </div>

            {/* Lesson Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {weekLessons.map(lesson => {
                const completed = isLessonCompleted(lesson.day);
                const isCurrent = lesson.day === progress.currentDay;
                const isLocked = lesson.day > progress.currentDay;
                const isReview = lesson.new_words_count === 0;

                return (
                  <Link key={lesson.day} href={isLocked ? '#' : `/lesson/${lesson.day}`}>
                    <Card
                      className={cn(
                        'transition-all hover:shadow-lg cursor-pointer h-full',
                        isCurrent && 'border-2 border-primary',
                        completed && 'bg-muted/30',
                        isLocked && 'opacity-50 cursor-not-allowed'
                      )}
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1">
                            <CardTitle className="text-sm font-semibold text-muted-foreground mb-1">
                              Day {lesson.day}
                            </CardTitle>
                            <CardDescription className="text-base font-semibold text-foreground line-clamp-2">
                              {lesson.title}
                            </CardDescription>
                          </div>
                          <div>
                            {completed ? (
                              <CheckCircle2 className="w-5 h-5 text-secondary" />
                            ) : isLocked ? (
                              <Lock className="w-5 h-5 text-muted-foreground" />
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
                        {isCurrent && (
                          <Badge className="text-xs">Continue Here</Badge>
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
