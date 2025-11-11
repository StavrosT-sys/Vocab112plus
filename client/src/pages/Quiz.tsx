import { useState, useMemo, useEffect } from 'react';
import { useLessons } from '@/hooks/useLessons';
import { useProgress } from '@/hooks/useProgress';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Brain, Check, X, RotateCcw, Trophy, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

type QuizMode = 'flashcard' | 'multiple-choice' | 'typing';
type QuizState = 'setup' | 'quiz' | 'results';

interface QuizQuestion {
  word: string;
  day: number;
  lesson: string;
  options?: string[];
  correctAnswer?: string;
}

export default function Quiz() {
  const { lessons, loading } = useLessons();
  const { progress } = useProgress();
  
  const [quizState, setQuizState] = useState<QuizState>('setup');
  const [quizMode, setQuizMode] = useState<QuizMode>('flashcard');
  const [questionCount, setQuestionCount] = useState(10);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [showAnswer, setShowAnswer] = useState(false);
  const [score, setScore] = useState({ correct: 0, incorrect: 0 });
  const [userAnswer, setUserAnswer] = useState('');

  // Get all learned words
  const learnedWords = useMemo(() => {
    const words: QuizQuestion[] = [];
    
    lessons.forEach(lesson => {
      // For Oxford 3000 structure, show all lessons (no day restriction)
      const shouldInclude = lesson.day ? lesson.day <= progress.currentDay : true;
      
      if (shouldInclude && lesson.new_words.length > 0) {
        lesson.new_words.forEach(word => {
          words.push({
            word,
            day: lesson.day || lesson.id,
            lesson: lesson.title,
          });
        });
      }
    });

    return words;
  }, [lessons, progress.currentDay]);

  // Shuffle and select random questions
  const generateQuiz = () => {
    if (learnedWords.length === 0) {
      toast.error('Complete some lessons first!');
      return;
    }

    const shuffled = [...learnedWords].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, Math.min(questionCount, learnedWords.length));

    // For multiple choice, add wrong options
    if (quizMode === 'multiple-choice') {
      const questionsWithOptions = selected.map(q => {
        const wrongOptions = learnedWords
          .filter(w => w.word !== q.word)
          .sort(() => Math.random() - 0.5)
          .slice(0, 3)
          .map(w => w.word);
        
        const allOptions = [q.word, ...wrongOptions].sort(() => Math.random() - 0.5);
        
        return {
          ...q,
          options: allOptions,
          correctAnswer: q.word,
        };
      });
      setQuestions(questionsWithOptions);
    } else {
      setQuestions(selected);
    }

    setQuizState('quiz');
    setCurrentQuestionIndex(0);
    setScore({ correct: 0, incorrect: 0 });
    setShowAnswer(false);
    setUserAnswer('');
  };

  const handleFlashcardAnswer = (isCorrect: boolean) => {
    setScore(prev => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      incorrect: prev.incorrect + (isCorrect ? 0 : 1),
    }));

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setShowAnswer(false);
    } else {
      setQuizState('results');
    }
  };

  const handleMultipleChoice = (selectedWord: string) => {
    const isCorrect = selectedWord === questions[currentQuestionIndex].correctAnswer;
    
    setScore(prev => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      incorrect: prev.incorrect + (isCorrect ? 0 : 1),
    }));

    toast[isCorrect ? 'success' : 'error'](
      isCorrect ? 'Correct! 🎉' : `Incorrect. The answer was: ${questions[currentQuestionIndex].correctAnswer}`
    );

    setTimeout(() => {
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
      } else {
        setQuizState('results');
      }
    }, 1500);
  };

  const resetQuiz = () => {
    setQuizState('setup');
    setCurrentQuestionIndex(0);
    setQuestions([]);
    setShowAnswer(false);
    setScore({ correct: 0, incorrect: 0 });
    setUserAnswer('');
  };

  if (loading) {
    return (
      <div className="p-8 space-y-6">
        <Skeleton className="h-12 w-64" />
        <Skeleton className="h-96" />
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const totalQuestions = questions.length;
  const scorePercentage = totalQuestions > 0 
    ? Math.round((score.correct / totalQuestions) * 100) 
    : 0;

  // Setup State
  if (quizState === 'setup') {
    return (
      <div className="p-8 space-y-8">
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Teste seu Vocabulário 🧠
          </h1>
          <p className="text-lg text-muted-foreground">
            Pratique e teste seu conhecimento das palavras aprendidas
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Configurar Quiz</CardTitle>
            <CardDescription>
              Você aprendeu {learnedWords.length} palavras até agora
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Quiz Mode Selection */}
            <div className="space-y-3">
              <label className="text-sm font-semibold text-foreground">
                Modo de Quiz
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button
                  onClick={() => setQuizMode('flashcard')}
                  className={cn(
                    'p-4 rounded-lg border-2 transition-all text-left',
                    quizMode === 'flashcard'
                      ? 'border-primary bg-primary/10'
                      : 'border-border hover:border-primary/50'
                  )}
                >
                  <div className="font-semibold text-foreground mb-1">
                    Flashcards
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Veja a palavra e avalie seu conhecimento
                  </div>
                </button>

                <button
                  onClick={() => setQuizMode('multiple-choice')}
                  className={cn(
                    'p-4 rounded-lg border-2 transition-all text-left',
                    quizMode === 'multiple-choice'
                      ? 'border-primary bg-primary/10'
                      : 'border-border hover:border-primary/50'
                  )}
                >
                  <div className="font-semibold text-foreground mb-1">
                    Múltipla Escolha
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Escolha a palavra correta entre opções
                  </div>
                </button>

                <button
                  onClick={() => setQuizMode('typing')}
                  disabled
                  className="p-4 rounded-lg border-2 border-border opacity-50 text-left cursor-not-allowed"
                >
                  <div className="font-semibold text-foreground mb-1">
                    Digitação
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Em breve
                  </div>
                </button>
              </div>
            </div>

            {/* Question Count */}
            <div className="space-y-3">
              <label className="text-sm font-semibold text-foreground">
                Número de Perguntas
              </label>
              <div className="flex gap-2">
                {[5, 10, 20, 30].map(count => (
                  <Button
                    key={count}
                    variant={questionCount === count ? 'default' : 'outline'}
                    onClick={() => setQuestionCount(count)}
                    disabled={count > learnedWords.length}
                  >
                    {count}
                  </Button>
                ))}
              </div>
            </div>

            <Button
              size="lg"
              onClick={generateQuiz}
              disabled={learnedWords.length === 0}
              className="w-full"
            >
              <Brain className="mr-2 w-5 h-5" />
              Iniciar Quiz
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Quiz State
  if (quizState === 'quiz' && currentQuestion) {
    return (
      <div className="p-8 space-y-6 max-w-3xl mx-auto">
        {/* Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Pergunta {currentQuestionIndex + 1} de {totalQuestions}</span>
            <span>
              ✅ {score.correct} | ❌ {score.incorrect}
            </span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all"
              style={{ width: `${((currentQuestionIndex + 1) / totalQuestions) * 100}%` }}
            />
          </div>
        </div>

        {/* Flashcard Mode */}
        {quizMode === 'flashcard' && (
          <Card className="border-2 border-primary">
            <CardContent className="pt-12 pb-12 text-center space-y-8">
              <div>
                <Badge variant="outline" className="mb-4">
                  Day {currentQuestion.day}
                </Badge>
                <h2 className="text-5xl font-bold text-foreground mb-4">
                  {currentQuestion.word}
                </h2>
                <p className="text-muted-foreground">
                  {currentQuestion.lesson}
                </p>
              </div>

              {!showAnswer ? (
                <Button
                  size="lg"
                  onClick={() => setShowAnswer(true)}
                  className="w-full max-w-sm"
                >
                  Mostrar Contexto
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              ) : (
                <div className="space-y-4">
                  <p className="text-lg text-foreground">
                    Você conhece esta palavra?
                  </p>
                  <div className="flex gap-4 justify-center">
                    <Button
                      size="lg"
                      variant="outline"
                      onClick={() => handleFlashcardAnswer(false)}
                      className="w-32"
                    >
                      <X className="mr-2 w-5 h-5" />
                      Não
                    </Button>
                    <Button
                      size="lg"
                      onClick={() => handleFlashcardAnswer(true)}
                      className="w-32"
                    >
                      <Check className="mr-2 w-5 h-5" />
                      Sim
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Multiple Choice Mode */}
        {quizMode === 'multiple-choice' && currentQuestion.options && (
          <Card className="border-2 border-primary">
            <CardHeader>
              <CardTitle className="text-center text-2xl">
                Qual é a palavra correta?
              </CardTitle>
              <CardDescription className="text-center">
                {currentQuestion.lesson} • Day {currentQuestion.day}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-3">
                {currentQuestion.options.map((option, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="lg"
                    onClick={() => handleMultipleChoice(option)}
                    className="h-auto py-4 text-lg justify-start"
                  >
                    {option}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    );
  }

  // Results State
  if (quizState === 'results') {
    return (
      <div className="p-8 space-y-8 max-w-3xl mx-auto">
        <Card className="border-2 border-secondary">
          <CardHeader className="text-center">
            <div className="text-6xl mb-4">
              {scorePercentage >= 80 ? '🎉' : scorePercentage >= 60 ? '👍' : '💪'}
            </div>
            <CardTitle className="text-3xl">Quiz Completo!</CardTitle>
            <CardDescription className="text-lg">
              Aqui estão seus resultados
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center">
              <div className="text-6xl font-bold text-primary mb-2">
                {scorePercentage}%
              </div>
              <p className="text-muted-foreground">
                {score.correct} corretas de {totalQuestions} perguntas
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Card className="bg-secondary/10">
                <CardContent className="pt-6 text-center">
                  <div className="text-3xl font-bold text-secondary mb-1">
                    {score.correct}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Corretas
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-destructive/10">
                <CardContent className="pt-6 text-center">
                  <div className="text-3xl font-bold text-destructive mb-1">
                    {score.incorrect}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Incorretas
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="flex gap-4">
              <Button
                variant="outline"
                size="lg"
                onClick={resetQuiz}
                className="flex-1"
              >
                <RotateCcw className="mr-2 w-5 h-5" />
                Novo Quiz
              </Button>
              <Button
                size="lg"
                onClick={generateQuiz}
                className="flex-1"
              >
                <Trophy className="mr-2 w-5 h-5" />
                Tentar Novamente
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return null;
}
