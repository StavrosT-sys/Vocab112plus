import { useMemo, useState } from 'react';
import { useLessons } from '@/hooks/useLessons';
import { useProgress } from '@/hooks/useProgress';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Search, BookMarked, TrendingUp } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function Vocabulary() {
  const { lessons, loading } = useLessons();
  const { progress } = useProgress();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterWeek, setFilterWeek] = useState<string>('all');

  // Get all learned words
  const learnedWords = useMemo(() => {
    const words: Array<{ word: string; day: number; week: number; lesson: string }> = [];
    
    lessons.forEach(lesson => {
      // For Oxford 3000 structure, show all lessons (no day restriction)
      // For legacy structure, check day
      const shouldInclude = lesson.day ? lesson.day <= progress.currentDay : true;
      
      if (shouldInclude && lesson.new_words.length > 0) {
        lesson.new_words.forEach(word => {
          words.push({
            word,
            day: lesson.day || lesson.id,
            week: lesson.week || 0,
            lesson: lesson.title,
          });
        });
      }
    });

    return words;
  }, [lessons, progress.currentDay]);

  // Filter words
  const filteredWords = useMemo(() => {
    let filtered = learnedWords;

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(item =>
        item.word.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by week
    if (filterWeek !== 'all') {
      const weekNum = parseInt(filterWeek);
      filtered = filtered.filter(item => item.week === weekNum);
    }

    return filtered;
  }, [learnedWords, searchQuery, filterWeek]);

  // Get unique weeks
  const weeks = useMemo(() => {
    const uniqueWeeks = new Set(learnedWords.map(w => w.week));
    return Array.from(uniqueWeeks).sort((a, b) => a - b);
  }, [learnedWords]);

  if (loading) {
    return (
      <div className="p-8 space-y-6">
        <Skeleton className="h-12 w-64" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
        <Skeleton className="h-96" />
      </div>
    );
  }

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-foreground mb-2">
          Vocabulary Bank
        </h1>
        <p className="text-lg text-muted-foreground">
          Review all the words you've learned so far
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Words Learned
            </CardTitle>
            <BookMarked className="w-4 h-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">
              {learnedWords.length}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {((learnedWords.length / 4025) * 100).toFixed(1)}% of total
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Words This Week
            </CardTitle>
            <TrendingUp className="w-4 h-4 text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">
              {learnedWords.filter(w => w.week === Math.ceil(progress.currentDay / 7)).length}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Week {Math.ceil(progress.currentDay / 7)}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Average per Lesson
            </CardTitle>
            <BookMarked className="w-4 h-4 text-accent-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">
              {progress.completedLessons.length > 0
                ? Math.round(learnedWords.length / progress.completedLessons.length)
                : 0}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              words per lesson
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card>
        <CardHeader>
          <CardTitle>Search Vocabulary</CardTitle>
          <CardDescription>
            Find and review specific words from your lessons
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search words..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterWeek} onValueChange={setFilterWeek}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Filter by week" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Weeks</SelectItem>
                {weeks.map(week => (
                  <SelectItem key={week} value={week.toString()}>
                    Week {week}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="text-sm text-muted-foreground">
            Showing {filteredWords.length} of {learnedWords.length} words
          </div>
        </CardContent>
      </Card>

      {/* Word List */}
      <Card>
        <CardHeader>
          <CardTitle>Your Vocabulary ({filteredWords.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {filteredWords.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              {searchQuery || filterWeek !== 'all' ? (
                <p>No words found matching your filters</p>
              ) : (
                <p>Start learning lessons to build your vocabulary!</p>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {filteredWords.map((item, index) => (
                <div
                  key={`${item.day}-${index}`}
                  className="group relative p-3 rounded-lg border border-border bg-card hover:bg-muted/50 transition-colors"
                >
                  <div className="font-medium text-foreground mb-1">
                    {item.word}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Day {item.day}
                  </div>
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Badge variant="outline" className="text-xs">
                      Week {item.week}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
