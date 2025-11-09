import { useMemo } from 'react';
import { useProgress } from '@/hooks/useProgress';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Trophy, Star, Zap, Target, Award, Flame, Download, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { generateCertificate, downloadAsTextFile } from '@/lib/exportUtils';
import { generateAchievementShareText } from '@/lib/shareUtils';
import ShareButton from '@/components/ShareButton';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { celebrateAchievement } from '@/lib/celebrations';
import { useEffect, useRef } from 'react';

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'lessons' | 'words' | 'streak' | 'special';
  requirement: number;
  unlocked: boolean;
}

export default function Achievements() {
  const { progress } = useProgress();
  const previousUnlockedCount = useRef(0);

  const achievements = useMemo<Achievement[]>(() => {
    const { completedLessons, totalWordsLearned, streak } = progress;

    return [
      // Lesson Achievements
      {
        id: 'first-step',
        title: 'First Step',
        description: 'Complete your first lesson',
        icon: '🎯',
        category: 'lessons',
        requirement: 1,
        unlocked: completedLessons.length >= 1,
      },
      {
        id: 'week-warrior',
        title: 'Week Warrior',
        description: 'Complete your first week',
        icon: '📅',
        category: 'lessons',
        requirement: 7,
        unlocked: completedLessons.length >= 7,
      },
      {
        id: 'month-master',
        title: 'Month Master',
        description: 'Complete 4 weeks of lessons',
        icon: '🎉',
        category: 'lessons',
        requirement: 28,
        unlocked: completedLessons.length >= 28,
      },
      {
        id: 'halfway-hero',
        title: 'Halfway Hero',
        description: 'Complete 56 lessons',
        icon: '⭐',
        category: 'lessons',
        requirement: 56,
        unlocked: completedLessons.length >= 56,
      },
      {
        id: 'final-stretch',
        title: 'Final Stretch',
        description: 'Reach the last week',
        icon: '🚀',
        category: 'lessons',
        requirement: 106,
        unlocked: completedLessons.length >= 106,
      },
      {
        id: 'graduate',
        title: 'Graduate',
        description: 'Complete all 112 lessons',
        icon: '🎓',
        category: 'lessons',
        requirement: 112,
        unlocked: completedLessons.length >= 112,
      },

      // Word Achievements
      {
        id: 'word-collector',
        title: 'Word Collector',
        description: 'Learn 100 words',
        icon: '📚',
        category: 'words',
        requirement: 100,
        unlocked: totalWordsLearned >= 100,
      },
      {
        id: 'vocabulary-builder',
        title: 'Vocabulary Builder',
        description: 'Learn 500 words',
        icon: '📖',
        category: 'words',
        requirement: 500,
        unlocked: totalWordsLearned >= 500,
      },
      {
        id: 'word-master',
        title: 'Word Master',
        description: 'Learn 1000 words',
        icon: '🏆',
        category: 'words',
        requirement: 1000,
        unlocked: totalWordsLearned >= 1000,
      },
      {
        id: 'vocabulary-expert',
        title: 'Vocabulary Expert',
        description: 'Learn 2000 words',
        icon: '💎',
        category: 'words',
        requirement: 2000,
        unlocked: totalWordsLearned >= 2000,
      },
      {
        id: 'word-genius',
        title: 'Word Genius',
        description: 'Learn 3000 words',
        icon: '👑',
        category: 'words',
        requirement: 3000,
        unlocked: totalWordsLearned >= 3000,
      },
      {
        id: 'vocabulary-legend',
        title: 'Vocabulary Legend',
        description: 'Learn all 4025 words',
        icon: '🌟',
        category: 'words',
        requirement: 4025,
        unlocked: totalWordsLearned >= 4025,
      },

      // Streak Achievements
      {
        id: 'getting-started',
        title: 'Getting Started',
        description: 'Study for 3 days in a row',
        icon: '🔥',
        category: 'streak',
        requirement: 3,
        unlocked: streak >= 3,
      },
      {
        id: 'committed',
        title: 'Committed',
        description: 'Study for 7 days in a row',
        icon: '💪',
        category: 'streak',
        requirement: 7,
        unlocked: streak >= 7,
      },
      {
        id: 'dedicated',
        title: 'Dedicated',
        description: 'Study for 14 days in a row',
        icon: '⚡',
        category: 'streak',
        requirement: 14,
        unlocked: streak >= 14,
      },
      {
        id: 'unstoppable',
        title: 'Unstoppable',
        description: 'Study for 30 days in a row',
        icon: '🌟',
        category: 'streak',
        requirement: 30,
        unlocked: streak >= 30,
      },
      {
        id: 'legendary',
        title: 'Legendary',
        description: 'Study for 60 days in a row',
        icon: '👑',
        category: 'streak',
        requirement: 60,
        unlocked: streak >= 60,
      },
      {
        id: 'ultimate',
        title: 'Ultimate Dedication',
        description: 'Study for 100 days in a row',
        icon: '💫',
        category: 'streak',
        requirement: 100,
        unlocked: streak >= 100,
      },
    ];
  }, [progress]);

  const categoryIcons = {
    lessons: <Target className="w-5 h-5" />,
    words: <Trophy className="w-5 h-5" />,
    streak: <Flame className="w-5 h-5" />,
    special: <Star className="w-5 h-5" />,
  };

  const categoryNames = {
    lessons: 'Lesson Milestones',
    words: 'Vocabulary Achievements',
    streak: 'Streak Achievements',
    special: 'Special Achievements',
  };

  const unlockedCount = achievements.filter(a => a.unlocked).length;
  const totalCount = achievements.length;

  useEffect(() => {
    // Celebrate when new achievement is unlocked
    if (unlockedCount > previousUnlockedCount.current && previousUnlockedCount.current > 0) {
      celebrateAchievement();
    }
    previousUnlockedCount.current = unlockedCount;
  }, [unlockedCount]);

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Conquistas
          </h1>
          <p className="text-lg text-muted-foreground">
            Acompanhe suas realizações e desbloqueie badges
          </p>
        </div>
        {progress.completedLessons.length >= 112 && (
          <Button
            onClick={() => {
              const certificate = generateCertificate(progress);
              downloadAsTextFile(certificate, `vocab112-certificado-${new Date().toISOString().split('T')[0]}.txt`);
              toast.success('Certificado baixado! 🎓');
            }}
          >
            <Download className="w-4 h-4 mr-2" />
            Baixar Certificado
          </Button>
        )}
      </div>

      {/* Overview */}
      <Card className="border-2 border-primary">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="w-6 h-6 text-primary" />
            Your Progress
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-lg font-semibold text-foreground">
                {unlockedCount} of {totalCount} Achievements Unlocked
              </span>
              <Badge variant="default" className="text-lg px-4 py-1">
                {((unlockedCount / totalCount) * 100).toFixed(0)}%
              </Badge>
            </div>
            <div className="h-3 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-500"
                style={{ width: `${(unlockedCount / totalCount) * 100}%` }}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Achievement Categories */}
      {(['lessons', 'words', 'streak'] as const).map(category => {
        const categoryAchievements = achievements.filter(a => a.category === category);
        const unlockedInCategory = categoryAchievements.filter(a => a.unlocked).length;

        return (
          <Card key={category}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {categoryIcons[category]}
                {categoryNames[category]}
              </CardTitle>
              <CardDescription>
                {unlockedInCategory} of {categoryAchievements.length} unlocked
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {categoryAchievements.map(achievement => (
                  <div
                    key={achievement.id}
                    className={cn(
                      'p-4 rounded-lg border-2 transition-all',
                      achievement.unlocked
                        ? 'border-secondary bg-secondary/10 hover:bg-secondary/20'
                        : 'border-border bg-muted/30 opacity-60'
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <div className="text-4xl">{achievement.icon}</div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground mb-1">
                          {achievement.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-2">
                          {achievement.description}
                        </p>
                        {achievement.unlocked ? (
                          <div className="flex items-center gap-2">
                            <Badge variant="secondary" className="text-xs">
                              <Zap className="w-3 h-3 mr-1" />
                              Desbloqueado!
                            </Badge>
                            <ShareButton
                              title="Vocab112 - Conquista Desbloqueada!"
                              text={generateAchievementShareText(achievement)}
                              variant="ghost"
                              size="icon"
                              showLabel={false}
                            />
                          </div>
                        ) : (
                          <Badge variant="outline" className="text-xs">
                            {achievement.category === 'lessons' && `${progress.completedLessons.length}/${achievement.requirement}`}
                            {achievement.category === 'words' && `${progress.totalWordsLearned}/${achievement.requirement}`}
                            {achievement.category === 'streak' && `${progress.streak}/${achievement.requirement}`}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
