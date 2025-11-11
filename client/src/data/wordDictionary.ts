/**
 * Word Dictionary
 * 
 * This file contains word definitions, Portuguese translations, and pronunciation guides.
 * Loaded from the complete dictionary generated with Anthropic API.
 */

export interface WordEntry {
  word: string;
  definition: string;
  translation: string;
  ipa: string;
  pronunciation: string;
}

// Dictionary data - loaded lazily
let dictionaryData: Record<string, WordEntry> | null = null;
let loadingPromise: Promise<void> | null = null;

// Load dictionary from JSON file
async function loadDictionary(): Promise<void> {
  if (dictionaryData) return;
  
  if (loadingPromise) {
    await loadingPromise;
    return;
  }
  
  loadingPromise = (async () => {
    try {
      const response = await fetch('/word_dictionary_oxford.json');
      if (!response.ok) {
        throw new Error('Failed to load dictionary');
      }
      dictionaryData = await response.json();
      console.log('✅ Dictionary loaded:', Object.keys(dictionaryData!).length, 'words');
    } catch (error) {
      console.error('❌ Failed to load dictionary:', error);
      dictionaryData = {};
    }
  })();
  
  await loadingPromise;
}

// Get word info from dictionary
export function getWordInfo(word: string): WordEntry {
  const normalized = word.toLowerCase().trim();
  
  // If dictionary is loaded, return real data
  if (dictionaryData && dictionaryData[normalized]) {
    const entry = dictionaryData[normalized];
    return {
      word: normalized,
      definition: entry.definition,
      translation: entry.translation,
      ipa: entry.ipa,
      pronunciation: entry.pronunciation
    };
  }
  
  // Return placeholder while loading
  return {
    word: normalized,
    definition: `Definition for "${normalized}" (loading...)`,
    translation: `Definição para "${normalized}" (carregando...)`,
    ipa: '',
    pronunciation: normalized
  };
}

// Check if word has definition
export function hasDefinition(word: string): boolean {
  const normalized = word.toLowerCase().trim();
  return dictionaryData ? normalized in dictionaryData : false;
}

// Initialize dictionary loading
export function initDictionary(): Promise<void> {
  return loadDictionary();
}

// Preload dictionary on module import
loadDictionary();
