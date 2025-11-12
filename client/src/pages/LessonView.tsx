import { useEffect, useState } from 'react';
import { useRoute, useLocation } from 'wouter';
import { useLessons } from '@/hooks/useLessons';
import { useProgress } from '@/hooks/useProgress';
import { highlightPhrase } from '@/lib/phraseHighlighter';
import { WordTooltip } from '@/components/WordTooltip';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowLeft, ArrowRight, CheckCircle2, BookOpen, Trophy } from 'lucide-react';
import { toast } from 'sonner';
import { celebrateLessonComplete } from '@/lib/celebrations';
import { cn } from '@/lib/utils';

export default function LessonView() {
  const [, params] = useRoute('/lesson/:day');
  const [, setLocation] = useLocation();
  const { lessons, loading } = useLessons();
  const { progress, completeLesson, isLessonCompleted } = useProgress();
  const [showCelebration, setShowCelebration] = useState(false);

  const day = parseInt(params?.day || '1');
  // For Oxford 3000, lessons use 'id' field instead of 'day'
  const lesson = lessons.find(l => (l.day || l.id) === day);
  const isCompleted = isLessonCompleted(lesson?.day || day);
  const isReview = lesson?.new_words?.length === 0 || lesson?.is_review;

  const handleCompleteLesson = () => {
    if (!lesson || isCompleted) {
      return;
    }
    completeLesson(lesson.day, lesson.new_words?.length || 0);
    setShowCelebration(true);
    celebrateLessonComplete();
    toast.success('Parabéns! Lição completada! 🎉', {
      description: `Você aprendeu ${lesson.new_words?.length || 0} novas palavras!`,
      duration: 4000,
    });

    setTimeout(() => {
      setShowCelebration(false);
    }, 3000);
  };

  const goToNextLesson = () => {
    if (day < 112) {
      setLocation(`/lesson/${day + 1}`);
      window.scrollTo(0, 0);
    }
  };

  const goToPreviousLesson = () => {
    if (day > 1) {
      setLocation(`/lesson/${day - 1}`);
      window.scrollTo(0, 0);
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [day]);

  if (loading) {
    return (
      <div className="p-8 space-y-6">
        <Skeleton className="h-12 w-3/4" />
        <Skeleton className="h-64" />
        <Skeleton className="h-96" />
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="p-8">
        <Card>
          <CardHeader>
            <CardTitle>Lesson Not Found</CardTitle>
            <CardDescription>The requested lesson could not be found.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => setLocation('/lessons')}>
              <ArrowLeft className="mr-2 w-4 h-4" />
              Back to Lessons
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Celebration Overlay */}
      {showCelebration && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm animate-in fade-in">
          <div className="text-center space-y-4 animate-in zoom-in">
            <div className="text-8xl">🎉</div>
            <h2 className="text-4xl font-bold text-foreground">Great Job!</h2>
            <p className="text-xl text-muted-foreground">
              You completed Day {lesson.day}
            </p>
          </div>
        </div>
      )}

      <div className="p-8 max-w-5xl mx-auto space-y-6">
        {/* Navigation */}
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={() => setLocation('/lessons')}>
            <ArrowLeft className="mr-2 w-4 h-4" />
            All Lessons
          </Button>
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={goToPreviousLesson}
              disabled={day === 1}
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              onClick={goToNextLesson}
              disabled={day === 112}
            >
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Lesson Header */}
        <Card className={cn(
          "border-2",
          isCompleted && "border-secondary"
        )}>
          <CardHeader>
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="outline">Day {lesson.day}</Badge>
                  <Badge variant="outline">Week {lesson.week}</Badge>
                  {isReview && <Badge variant="secondary">Review</Badge>}
                  {isCompleted && (
                    <Badge className="bg-secondary text-secondary-foreground">
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      Completed
                    </Badge>
                  )}
                </div>
                <CardTitle className="text-3xl mb-2">{lesson.title}</CardTitle>
                <CardDescription className="text-base">
                  {isReview ? (
                    <span>Practice and review previously learned material</span>
                  ) : (
                    <span>
                      Learn {lesson.new_words?.length || 0} new words • {lesson.phrases.length} phrases • {lesson.total_words_learned} total words
                    </span>
                  )}
                </CardDescription>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* New Words */}
        {!isReview && lesson.new_words.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-accent-foreground" />
                New Words ({lesson.new_words?.length || 0})
              </CardTitle>
              <CardDescription>
                These are the new words you'll learn in this lesson
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {lesson.new_words.map((word, index) => (
                  <WordTooltip key={index} word={word}>
                    <Badge
                      variant="outline"
                      className="text-sm px-3 py-1.5 bg-accent/10 hover:bg-accent/20 transition-colors cursor-help"
                    >
                      {index + 1}. {word}
                    </Badge>
                  </WordTooltip>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Phrases */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" />
              Phrases ({lesson.phrases.length})
            </CardTitle>
            <CardDescription>
              Practice these phrases to master the grammar and vocabulary
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {lesson.phrases.map((phrase, index) => (
                <div
                  key={index}
                  className="flex gap-4 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-semibold">
                    {index + 1}
                  </div>
                  <div className="flex-1 text-base text-foreground leading-relaxed pt-0.5">
                    {highlightPhrase(phrase, lesson.new_words)}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Complete Lesson Button */}
        {!isCompleted && (
          <Card className="border-2 border-primary">
            <CardContent className="pt-6">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h3 className="font-semibold text-lg mb-1">Ready to continue?</h3>
                  <p className="text-sm text-muted-foreground">
                    Mark this lesson as complete and move forward
                  </p>
                </div>
                <Button size="lg" onClick={handleCompleteLesson} className="w-full sm:w-auto">
                  <CheckCircle2 className="mr-2 w-5 h-5" />
                  Complete Lesson
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Navigation Footer */}
        <div className="flex justify-between pt-4">
          <Button
            variant="outline"
            onClick={goToPreviousLesson}
            disabled={day === 1}
          >
            <ArrowLeft className="mr-2 w-4 h-4" />
            Previous Lesson
          </Button>
          <Button
            onClick={goToNextLesson}
            disabled={day === 112}
          >
            Next Lesson
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
