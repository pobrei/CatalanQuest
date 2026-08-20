import { CEFRLevel } from './curriculum';
import { DialectCode } from './dialects';

export interface WordAnnotation {
  word: string;
  lemma: string;
  pos: string;
  translation: string;
  notes?: string;
}

export interface ComprehensionQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ReadingText {
  id: string;
  title: string;
  subtitle?: string;
  author: string;
  sourceType: 'literature' | 'press' | 'official' | 'daily' | 'culture' | 'history';
  cefrLevel: CEFRLevel;
  dialect: DialectCode;
  estimatedReadTimeMinutes: number;
  summary: string;
  paragraphs: string[];
  vocabularyNotes: Record<string, WordAnnotation>;
  comprehensionQuestions: ComprehensionQuestion[];
  historicalContext?: string;
}
