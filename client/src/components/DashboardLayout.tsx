import { ReactNode } from 'react';
import { Link, useLocation } from 'wouter';
import { BookOpen, Home, Award, BarChart3, BookMarked, Brain } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useProgress } from '@/hooks/useProgress';

interface DashboardLayoutProps {
  children: ReactNode;
}

const navigation = [
  { name: 'Dashboard', href: '/', icon: Home },
  { name: 'Lessons', href: '/lessons', icon: BookOpen },
  { name: 'Vocabulary', href: '/vocabulary', icon: BookMarked },
  { name: 'Quiz', href: '/quiz', icon: Brain },
  { name: 'Progress', href: '/progress', icon: BarChart3 },
  { name: 'Achievements', href: '/achievements', icon: Award },
];

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [location] = useLocation();
  const { progress } = useProgress();

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-50 w-64 bg-card border-r border-border">
        <div className="flex flex-col h-full">
          {/* Logo/Header */}
          <div className="p-6 border-b border-border">
            <h1 className="text-2xl font-bold text-primary">Vocab112</h1>
            <p className="text-sm text-muted-foreground mt-1">112 dias para a fluência</p>
          </div>

          {/* Progress Summary */}
          <div className="p-6 bg-muted/30">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Progress</span>
                <span className="font-semibold text-foreground">
                  Day {progress.currentDay}/112
                </span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-500"
                  style={{ width: `${(progress.currentDay / 112) * 100}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{progress.completedLessons.length} lessons</span>
                <span>{progress.totalWordsLearned} words</span>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1">
            {navigation.map((item) => {
              const isActive = location === item.href;
              return (
                <Link key={item.name} href={item.href}>
                  <a
                    className={cn(
                      'flex items-center gap-3 px-4 py-3 rounded-lg transition-colors',
                      isActive
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                    )}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="font-medium">{item.name}</span>
                  </a>
                </Link>
              );
            })}
          </nav>

          {/* Streak Counter */}
          {progress.streak > 0 && (
            <div className="p-6 border-t border-border">
              <div className="flex items-center gap-3 text-accent-foreground bg-accent px-4 py-3 rounded-lg">
                <span className="text-2xl">🔥</span>
                <div>
                  <div className="font-semibold">{progress.streak} Day Streak!</div>
                  <div className="text-xs opacity-80">Keep it up!</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className="pl-64">
        <div className="min-h-screen">
          {children}
        </div>
      </main>
    </div>
  );
}
