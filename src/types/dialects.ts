export type DialectCode = 'central' | 'valencia' | 'balear' | 'nord-occidental' | 'rossellones';

export interface DialectInfo {
  code: DialectCode;
  name: string;
  nativeName: string;
  region: string;
  vowelSystemDescription: string;
  keyFeatures: string[];
  bannerColor: string;
}

export interface DialectLexicalEntry {
  id: string;
  concept: string;
  english: string;
  central: {
    term: string;
    ipa: string;
    notes?: string;
  };
  valencia: {
    term: string;
    ipa: string;
    notes?: string;
  };
  balear: {
    term: string;
    ipa: string;
    notes?: string;
  };
  category: 'daily' | 'food' | 'verbs' | 'grammar' | 'idiom';
  exampleSentenceCentral: string;
  exampleSentenceValencia: string;
  exampleSentenceBalear: string;
}

export interface DialectGrammarRule {
  id: string;
  topic: string;
  description: string;
  centralRule: string;
  valenciaRule: string;
  balearRule: string;
  examples: {
    central: string;
    valencia: string;
    balear: string;
    english: string;
  }[];
}

export interface DialectQuizQuestion {
  id: string;
  prompt: string;
  targetDialect: DialectCode;
  options: string[];
  correctIndex: number;
  explanation: string;
}
