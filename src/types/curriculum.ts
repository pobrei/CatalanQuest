export type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export interface LevelInfo {
  id: CEFRLevel;
  name: string;
  nativeTitle: string;
  subtitle: string;
  description: string;
  badgeColor: string;
  themeColor: string;
  accentColor: string;
  unitsCount: number;
}

export type QuestionType =
  | 'word-match'
  | 'sentence-builder'
  | 'pronoun-combinator'
  | 'error-corrector'
  | 'audio-listening'
  | 'multiple-choice';

export interface BaseQuestion {
  id: string;
  type: QuestionType;
  prompt: string;
  promptExplanation?: string;
  hint?: string;
  phoneticIPA?: string;
  audioText?: string;
}

export interface WordMatchPair {
  id: string;
  catalan: string;
  english: string;
  ipa?: string;
  audioText?: string;
}

export interface WordMatchQuestion extends BaseQuestion {
  type: 'word-match';
  pairs: WordMatchPair[];
}

export interface SentenceBuilderQuestion extends BaseQuestion {
  type: 'sentence-builder';
  targetSentence: string;
  englishTranslation: string;
  tokens: string[]; // Shuffled selectable chips
  validAlternatives?: string[]; // Alternative valid word combinations
}

export interface PronounCombinatorQuestion extends BaseQuestion {
  type: 'pronoun-combinator';
  contextSentence: string;
  directObject?: string;
  indirectObject?: string;
  verb: string;
  verbPosition: 'before' | 'after'; // e.g. "Dona-me'l" (after/enclitic) or "Me'l dona" (before/proclitic)
  correctCombination: string;
  fullSolution: string;
  options: string[]; // Options like ["me'l", "se't", "l'hi", "els la", "ens en", "la'm"]
  linguisticRule: string;
}

export interface ErrorCorrectorQuestion extends BaseQuestion {
  type: 'error-corrector';
  sentence: string; // The full sentence containing one specific error
  errorSegment: string; // The incorrect word/segment
  correctReplacement: string; // The correct replacement
  ruleExplanation: string; // Linguistic explanation of the mistake
  options: string[]; // Multi-choice replacements for the highlighted error
  cefrFocus: string; // e.g. "Apostrofació", "Per / Per a", "Relatius", "Subjuntiu", "Pronoms febles"
}

export interface AudioListeningQuestion extends BaseQuestion {
  type: 'audio-listening';
  audioText: string;
  phoneticIPA: string;
  englishTranslation: string;
  options: string[];
  correctIndex: number;
  slowAudioAvailable?: boolean;
}

export interface MultipleChoiceQuestion extends BaseQuestion {
  type: 'multiple-choice';
  options: string[];
  correctIndex: number;
  explanation: string;
  linguisticContext?: string;
}

export type Question =
  | WordMatchQuestion
  | SentenceBuilderQuestion
  | PronounCombinatorQuestion
  | ErrorCorrectorQuestion
  | AudioListeningQuestion
  | MultipleChoiceQuestion;

export interface GrammarRuleExample {
  catalan: string;
  english: string;
  highlight?: string;
}

export interface GrammarRule {
  title: string;
  explanation: string;
  examples: GrammarRuleExample[];
}

export interface CommonMistake {
  incorrect: string;
  correct: string;
  explanation: string;
}

export interface GrammarTheoryCard {
  id: string;
  title: string;
  subtitle: string;
  cefrLevel: CEFRLevel;
  summary: string;
  phoneticNote?: string;
  grammarTable?: {
    headers: string[];
    rows: string[][];
  };
  rules: GrammarRule[];
  commonMistakes?: CommonMistake[];
  mnemonicTip?: string;
}

export interface Lesson {
  id: string;
  unitId: string;
  levelId: CEFRLevel;
  title: string;
  subtitle: string;
  description: string;
  order: number;
  xpReward: number;
  gemsReward: number;
  grammarTheory: GrammarTheoryCard;
  questions: Question[];
}

export interface Unit {
  id: string;
  levelId: CEFRLevel;
  title: string;
  nativeTitle: string;
  description: string;
  order: number;
  iconName: string;
  lessons: Lesson[];
}

export type CurriculumData = Record<CEFRLevel, {
  levelInfo: LevelInfo;
  units: Unit[];
}>;
