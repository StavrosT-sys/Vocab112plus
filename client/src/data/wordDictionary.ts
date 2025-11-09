/**
 * Word Dictionary
 * 
 * This file contains word definitions, Portuguese translations, and pronunciation guides.
 * Currently using placeholder data - will be replaced with full dictionary from OpenAI API.
 */

export interface WordEntry {
  word: string;
  definition_en: string;
  definition_pt: string;
  pronunciation: string;
  part_of_speech?: string;
}

// Placeholder function to get word info
// TODO: Replace with full dictionary data from OpenAI API generation
export function getWordInfo(word: string): WordEntry {
  const normalized = word.toLowerCase().trim();
  
  // Return placeholder data
  return {
    word: normalized,
    definition_en: `Definition for "${normalized}" (to be added)`,
    definition_pt: `Definição para "${normalized}" (a ser adicionada)`,
    pronunciation: getPronunciation(normalized),
    part_of_speech: "word"
  };
}

// Simple pronunciation guide for Brazilian learners
function getPronunciation(word: string): string {
  // Basic phonetic approximation
  // This is a simplified version - real pronunciation will come from dictionary
  const word_lower = word.toLowerCase();
  
  // Common patterns for Brazilian learners
  const patterns: Record<string, string> = {
    'the': 'dhi',
    'a': 'êi',
    'an': 'ân',
    'is': 'iz',
    'are': 'ar',
    'am': 'âm',
    'have': 'hév',
    'has': 'héz',
    'do': 'du',
    'does': 'dâz',
    'can': 'kén',
    'will': 'uíl',
    'would': 'uúd',
    'should': 'chúd',
    'could': 'kúd',
  };
  
  return patterns[word_lower] || word_lower;
}

export function hasDefinition(word: string): boolean {
  // For now, return true for all words
  // Later, check if word exists in full dictionary
  return true;
}
