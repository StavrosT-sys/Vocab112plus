import { useMemo } from 'react';
import { generateProgressReport, generateCertificate, downloadAsTextFile, printContent } from '@/lib/exportUtils';
import { generateProgressShareText } from '@/lib/shareUtils';
import ShareButton from '@/components/ShareButton';
import { useLessons } from '@/hooks/useLessons';
import { useProgress } from '@/hooks/useProgress';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { TrendingUp, Calendar, Award, Target, Download, Printer } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

export default function Progress() {
  const { lessons, loading } = useLessons();
  const { progress } = useProgress();

  // Calculate weekly progress
  const weeklyProgress = useMemo(() => {
    const weeks: Array<{
      week: number;
      totalLessons: number;
      completedLessons: number;
      totalWords: number;
      learnedWords: number;
    }> = [];

    // For Oxford 3000, group by CEFR level instead of week
    const levels = ['A1', 'A2', 'B1', 'B2'];
    
    levels.forEach((level, index) => {
      const levelLessons = lessons.filter(l => l.level === level);
      const completed = levelLessons.filter(l => progress.completedLessons.includes(l.id));
      const totalWords = levelLessons.reduce((sum, l) => sum + l.new_words_count, 0);
      const learnedWords = completed.reduce((sum, l) => sum + l.new_words_count, 0);
      const week = index + 1; // Use level index as week number for display

      weeks.push({
        week,
        totalLessons: levelLessons.length,
        completedLessons: completed.length,
        totalWords,
        learnedWords,
      });
    });

    return weeks;
  }, [lessons, progress.completedLessons]);

  const currentWeek = Math.ceil(progress.currentDay / 7);
  const completionRate = ((progress.completedLessons.length / 112) * 100).toFixed(1);

  if (loading) {
    return (
      <div className="p-8 space-y-6">
        <Skeleton className="h-12 w-64" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-64" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Seu Progresso
          </h1>
          <p className="text-lg text-muted-foreground">
            Acompanhe sua jornada de aprendizado
          </p>
        </div>
        <div className="flex gap-2">
          <ShareButton
            title="Vocab112 - Meu Progresso"
            text={generateProgressShareText({
              completedLessons: progress.completedLessons.length,
              totalWordsLearned: progress.totalWordsLearned,
              streak: progress.streak,
            })}
            variant="outline"
          />
          <Button
            variant="outline"
            onClick={() => {
              const report = generateProgressReport(progress, lessons);
              downloadAsTextFile(report, `vocab112-relatorio-${new Date().toISOString().split('T')[0]}.txt`);
              toast.success('Relatório baixado!');
            }}
          >
            <Download className="w-4 h-4 mr-2" />
            Baixar Relatório
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              const report = generateProgressReport(progress, lessons);
              printContent(report);
            }}
          >
            <Printer className="w-4 h-4 mr-2" />
            Imprimir
          </Button>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Overall Progress
            </CardTitle>
            <Target className="w-4 h-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground mb-2">
              {completionRate}%
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all"
                style={{ width: `${completionRate}%` }}
              />
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              {progress.completedLessons.length} of 112 lessons
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Current Week
            </CardTitle>
            <Calendar className="w-4 h-4 text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">
              Week {currentWeek}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              of 16 weeks total
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Study Streak
            </CardTitle>
            <Award className="w-4 h-4 text-accent-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">
              {progress.streak}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              consecutive days
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Vocabulary Growth
            </CardTitle>
            <TrendingUp className="w-4 h-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">
              {progress.totalWordsLearned}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              words learned
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Weekly Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Weekly Progress</CardTitle>
          <CardDescription>
            Your completion status for each week
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {weeklyProgress.map(week => {
              const completionPercent = (week.completedLessons / week.totalLessons) * 100;
              const isCurrentWeek = week.week === currentWeek;
              const isCompleted = week.completedLessons === week.totalLessons;
              const isLocked = week.week > currentWeek;

              return (
                <div
                  key={week.week}
                  className={cn(
                    'p-4 rounded-lg border transition-colors',
                    isCurrentWeek && 'border-primary bg-primary/5',
                    isCompleted && 'border-secondary bg-secondary/5',
                    isLocked && 'opacity-50'
                  )}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <h3 className="font-semibold text-foreground">
                        Week {week.week}
                      </h3>
                      {isCurrentWeek && (
                        <Badge variant="default">Current</Badge>
                      )}
                      {isCompleted && (
                        <Badge variant="secondary">Completed</Badge>
                      )}
                      {isLocked && (
                        <Badge variant="outline">Locked</Badge>
                      )}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {week.completedLessons}/{week.totalLessons} lessons
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Lesson Progress</span>
                      <span className="font-semibold text-foreground">
                        {completionPercent.toFixed(0)}%
                      </span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className={cn(
                          'h-full transition-all',
                          isCompleted ? 'bg-secondary' : 'bg-primary'
                        )}
                        style={{ width: `${completionPercent}%` }}
                      />
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                    <span>{week.learnedWords} words learned</span>
                    <span>{week.totalWords} total words</span>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Milestones */}
      <Card>
        <CardHeader>
          <CardTitle>Milestones</CardTitle>
          <CardDescription>
            Key achievements in your learning journey
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { milestone: 'First Lesson', target: 1, icon: '🎯' },
              { milestone: 'Week 1 Complete', target: 7, icon: '📅' },
              { milestone: '500 Words', target: 500, icon: '📚', type: 'words' },
              { milestone: 'Month 1 Complete', target: 28, icon: '🎉' },
              { milestone: '1000 Words', target: 1000, icon: '🏆', type: 'words' },
              { milestone: 'Halfway There', target: 56, icon: '⭐' },
              { milestone: '2000 Words', target: 2000, icon: '💎', type: 'words' },
              { milestone: 'Final Week', target: 106, icon: '🚀' },
              { milestone: 'Course Complete', target: 112, icon: '🎓' },
            ].map((item, index) => {
              const achieved = item.type === 'words'
                ? progress.totalWordsLearned >= item.target
                : progress.completedLessons.length >= item.target;

              return (
                <div
                  key={index}
                  className={cn(
                    'flex items-center gap-4 p-3 rounded-lg border',
                    achieved ? 'bg-secondary/10 border-secondary' : 'bg-muted/30'
                  )}
                >
                  <div className="text-3xl">{item.icon}</div>
                  <div className="flex-1">
                    <div className="font-semibold text-foreground">
                      {item.milestone}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {item.type === 'words'
                        ? `Learn ${item.target} words`
                        : `Complete ${item.target} lessons`}
                    </div>
                  </div>
                  {achieved && (
                    <Badge variant="secondary">Achieved!</Badge>
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
