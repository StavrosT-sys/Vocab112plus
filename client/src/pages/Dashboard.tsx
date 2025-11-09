import { useProgress } from '@/hooks/useProgress';
import { useLessons } from '@/hooks/useLessons';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import { ArrowRight, BookOpen, Trophy, Flame, Target, Brain, Share2 } from 'lucide-react';
import { generateProgressShareText } from '@/lib/shareUtils';
import ShareButton from '@/components/ShareButton';
import { Skeleton } from '@/components/ui/skeleton';

export default function Dashboard() {
  const { progress } = useProgress();
  const { lessons, loading } = useLessons();

  if (loading) {
    return (
      <div className="p-8 space-y-6">
        <Skeleton className="h-12 w-64" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
      </div>
    );
  }

  const currentLesson = lessons.find(l => l.day === progress.currentDay);
  const completionRate = ((progress.completedLessons.length / 112) * 100).toFixed(1);
  const currentWeek = Math.ceil(progress.currentDay / 7);

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Bem-vindo de volta! 👋
          </h1>
          <p className="text-lg text-muted-foreground">
            Pronto para continuar sua jornada de aprendizado?
          </p>
        </div>
        {progress.completedLessons.length > 0 && (
          <ShareButton
            title="Vocab112 - Meu Progresso"
            text={generateProgressShareText({
              completedLessons: progress.completedLessons.length,
              totalWordsLearned: progress.totalWordsLearned,
              streak: progress.streak,
            })}
            variant="outline"
          />
        )}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Current Day
            </CardTitle>
            <Target className="w-4 h-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">
              {progress.currentDay}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Week {currentWeek} of 16
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Lessons Completed
            </CardTitle>
            <BookOpen className="w-4 h-4 text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">
              {progress.completedLessons.length}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {completionRate}% complete
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Words Learned
            </CardTitle>
            <Trophy className="w-4 h-4 text-accent-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">
              {progress.totalWordsLearned}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              of 4,025 total
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Current Streak
            </CardTitle>
            <Flame className="w-4 h-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">
              {progress.streak}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              days in a row
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Continue Learning */}
      {currentLesson && (
        <Card className="border-2 border-primary">
          <CardHeader>
            <CardTitle>Continue Aprendendo</CardTitle>
            <CardDescription>
              Continue de onde parou
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="text-sm text-muted-foreground mb-1">
                Day {currentLesson.day} • Week {currentLesson.week}
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-2">
                {currentLesson.title}
              </h3>
              <div className="flex gap-4 text-sm text-muted-foreground">
                <span>{currentLesson.phrases.length} phrases</span>
                <span>•</span>
                <span>{currentLesson.new_words_count} new words</span>
                <span>•</span>
                <span>{currentLesson.cumulative_count} total words</span>
              </div>
            </div>
            <Link href={`/lesson/${currentLesson.day}`}>
              <Button size="lg" className="w-full sm:w-auto">
                Start Lesson
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      )}

      {/* Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="hover:border-primary transition-colors cursor-pointer">
          <Link href="/lessons">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                Todas as Lições
              </CardTitle>
              <CardDescription>
                112 lições organizadas por semana
              </CardDescription>
            </CardHeader>
          </Link>
        </Card>

        <Card className="hover:border-primary transition-colors cursor-pointer">
          <Link href="/quiz">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="w-5 h-5" />
                Testar Vocabulário
              </CardTitle>
              <CardDescription>
                Quiz e flashcards interativos
              </CardDescription>
            </CardHeader>
          </Link>
        </Card>

        <Card className="hover:border-primary transition-colors cursor-pointer">
          <Link href="/vocabulary">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="w-5 h-5" />
                Revisar Palavras
              </CardTitle>
              <CardDescription>
                Banco de vocabulário completo
              </CardDescription>
            </CardHeader>
          </Link>
        </Card>
      </div>
    </div>
  );
}
