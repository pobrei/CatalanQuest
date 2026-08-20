import { VocabEntry, IdiomEntry, LexiconCategory } from '../../types/lexicon';
import { CEFRLevel } from '../../types/curriculum';
import { vocabA1A2 } from './vocabA1A2';
import { vocabB1B2 } from './vocabB1B2';
import { vocabC1C2, idiomsC1C2 } from './vocabC1C2';

export const allVocabulary: VocabEntry[] = [
  ...vocabA1A2,
  ...vocabB1B2,
  ...vocabC1C2,
];

export const allIdioms: IdiomEntry[] = [...idiomsC1C2];

/**
 * Filter vocabulary by CEFR level or array of levels
 */
export function getVocabByLevel(levels: CEFRLevel | CEFRLevel[]): VocabEntry[] {
  const levelArray = Array.isArray(levels) ? levels : [levels];
  return allVocabulary.filter((v) => levelArray.includes(v.cefr));
}

/**
 * Filter vocabulary by Category
 */
export function getVocabByCategory(category: LexiconCategory): VocabEntry[] {
  return allVocabulary.filter((v) => v.category === category);
}

/**
 * Filter idioms by CEFR level
 */
export function getIdiomsByLevel(levels: CEFRLevel | CEFRLevel[]): IdiomEntry[] {
  const levelArray = Array.isArray(levels) ? levels : [levels];
  return allIdioms.filter((i) => levelArray.includes(i.cefr));
}

/**
 * Get random vocabulary items
 */
export function getRandomVocab(count: number, levels?: CEFRLevel[]): VocabEntry[] {
  const pool = levels ? getVocabByLevel(levels) : allVocabulary;
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}

/**
 * Get random idioms
 */
export function getRandomIdioms(count: number, levels?: CEFRLevel[]): IdiomEntry[] {
  const pool = levels ? getIdiomsByLevel(levels) : allIdioms;
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}
