import { CEFRLevel } from './curriculum';

export type LexiconCategory =
  | 'basics'
  | 'food_drink'
  | 'home_daily'
  | 'travel_places'
  | 'work_study'
  | 'nature_animals'
  | 'society_culture'
  | 'emotions_personality'
  | 'idioms_phrases'
  | 'grammar_connectors'
  | 'false_friends'
  | 'literature_formal';

export interface VocabEntry {
  id: string;
  catalan: string;
  english: string;
  cefr: CEFRLevel;
  category: LexiconCategory;
  gender?: 'm' | 'f' | 'mf' | 'n';
  plural?: string;
  ipa?: string;
  exampleSentence?: string;
  exampleEnglish?: string;
  falseFriendWarning?: string; // For B1/B2/C1 false friends
  notes?: string;
}

export interface IdiomEntry {
  id: string;
  idiom: string;
  meaning: string;
  literalMeaning?: string;
  cefr: CEFRLevel;
  exampleSentence: string;
  exampleEnglish: string;
  category: string;
  options?: string[]; // Distractor definitions
}

export interface VerbConjugationModel {
  verb: string;
  translation: string;
  regular: boolean;
  model: '1st' | '2nd' | '3rd' | 'irregular';
  presentIndicative: [string, string, string, string, string, string]; // jo, tu, ell, nosaltres, vosaltres, ells
  periphrasticPast: [string, string, string, string, string, string];
  imperfectIndicative: [string, string, string, string, string, string];
  future: [string, string, string, string, string, string];
  conditional: [string, string, string, string, string, string];
  presentSubjunctive: [string, string, string, string, string, string];
  imperfectSubjunctive: [string, string, string, string, string, string];
  imperative: [string, string, string, string, string]; // tu, vostè, nosaltres, vosaltres, vostès
  participle: string;
  gerund: string;
}

export interface OrthographyRuleEntry {
  id: string;
  word: string;
  type: 'accent' | 'apostrophe' | 'geminada' | 'digraph' | 'open_closed_vowel';
  syllableType?: 'aguda' | 'plana' | 'esdruixola';
  tonicVowel?: string;
  ruleExplanation: string;
  correctForm: string;
  commonError: string;
  cefr: CEFRLevel;
  distractors: string[];
}
