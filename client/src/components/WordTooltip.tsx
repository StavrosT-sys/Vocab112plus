import { useState } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { getWordInfo } from "@/data/wordDictionary";
import { Volume2 } from "lucide-react";

interface WordTooltipProps {
  word: string;
  children: React.ReactNode;
}

export function WordTooltip({ word, children }: WordTooltipProps) {
  const [wordInfo] = useState(() => getWordInfo(word));

  const handleSpeak = (e: React.MouseEvent) => {
    e.stopPropagation();
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(word);
      utterance.lang = 'en-US';
      utterance.rate = 0.8; // Slower for learners
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <TooltipProvider delayDuration={200}>
      <Tooltip>
        <TooltipTrigger asChild>
          <span className="inline-block">
            {children}
          </span>
        </TooltipTrigger>
        <TooltipContent 
          side="top" 
          className="max-w-xs p-3 bg-card border-2 border-primary/20"
        >
          <div className="space-y-2">
            {/* Word header */}
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-lg text-primary">
                {wordInfo.word}
              </span>
              <button
                onClick={handleSpeak}
                className="p-1 hover:bg-accent rounded transition-colors"
                title="Ouvir pronúncia"
              >
                <Volume2 className="h-4 w-4" />
              </button>
            </div>

            {/* Pronunciation */}
            <div className="text-sm text-muted-foreground">
              <span className="font-mono">/{wordInfo.pronunciation}/</span>
            </div>

            {/* Pronunciation guide */}
            {wordInfo.ipa && (
              <div className="text-sm text-muted-foreground">
                <span className="font-semibold">IPA:</span>{" "}
                <span className="font-mono">{wordInfo.ipa}</span>
              </div>
            )}

            {/* English definition */}
            <div className="text-sm">
              <span className="font-semibold">English:</span>{" "}
              <span className="text-foreground/90">{wordInfo.definition}</span>
            </div>

            {/* Portuguese translation */}
            <div className="text-sm">
              <span className="font-semibold">Português:</span>{" "}
              <span className="text-foreground/90">{wordInfo.translation}</span>
            </div>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
