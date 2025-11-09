import { WordTooltip } from "@/components/WordTooltip";

/**
 * Highlight new words in a phrase
 * Wraps new words with interactive tooltips
 */
export function highlightPhrase(phrase: string, newWords: string[]): React.ReactNode {
  // Normalize new words for comparison
  const newWordsSet = new Set(newWords.map(w => w.toLowerCase().trim()));
  
  // Split phrase into words while preserving punctuation
  const tokens = phrase.split(/(\s+|[.,!?;:])/);
  
  return tokens.map((token, index) => {
    // Skip whitespace and punctuation
    if (!token.trim() || /^[.,!?;:]$/.test(token)) {
      return <span key={index}>{token}</span>;
    }
    
    // Clean word for comparison (remove punctuation)
    const cleanWord = token.toLowerCase().replace(/[.,!?;:]/g, '');
    
    // Check if this is a new word
    if (newWordsSet.has(cleanWord)) {
      return (
        <WordTooltip key={index} word={cleanWord}>
          <span className="font-semibold text-primary cursor-help underline decoration-dotted decoration-primary/40 hover:decoration-solid transition-all">
            {token}
          </span>
        </WordTooltip>
      );
    }
    
    // Regular word
    return <span key={index}>{token}</span>;
  });
}
