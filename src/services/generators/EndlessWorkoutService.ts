import { Question, CEFRLevel, WordMatchQuestion, AudioListeningQuestion } from '../../types/curriculum';
import { getRandomVocab } from '../../data/lexicon';
import { ConjugationTestGenerator } from './ConjugationTestGenerator';
import { PronounMatrixGenerator } from './PronounMatrixGenerator';
import { OrthographyAccentGenerator } from './OrthographyAccentGenerator';
import { IdiomPhraseGenerator } from './IdiomPhraseGenerator';

export type WorkoutCategory =
  | 'all'
  | 'conjugation'
  | 'pronouns'
  | 'orthography'
  | 'idioms'
  | 'vocab';

export class EndlessWorkoutService {
  /**
   * Generates a single dynamic question matching the category and level filters
   */
  public static generateNextQuestion(
    category: WorkoutCategory = 'all',
    level: CEFRLevel | 'all' = 'all'
  ): Question {
    const targetCefr = level === 'all' ? undefined : level;

    // Pick active generator category if 'all'
    let selectedCat = category;
    if (category === 'all') {
      const categories: WorkoutCategory[] = [
        'conjugation',
        'pronouns',
        'orthography',
        'idioms',
        'vocab',
      ];
      selectedCat = categories[Math.floor(Math.random() * categories.length)];
    }

    switch (selectedCat) {
      case 'conjugation': {
        const roll = Math.random();
        if (roll < 0.6) {
          return ConjugationTestGenerator.generateMultipleChoice(targetCefr);
        } else {
          return ConjugationTestGenerator.generateSentenceBuilder(targetCefr);
        }
      }

      case 'pronouns': {
        const roll = Math.random();
        if (roll < 0.6) {
          return PronounMatrixGenerator.generateCombinator(targetCefr);
        } else {
          return PronounMatrixGenerator.generateMultipleChoice(targetCefr);
        }
      }

      case 'orthography': {
        const roll = Math.random();
        if (roll < 0.6) {
          return OrthographyAccentGenerator.generateErrorCorrector(targetCefr);
        } else {
          return OrthographyAccentGenerator.generateMultipleChoice(targetCefr);
        }
      }

      case 'idioms': {
        const roll = Math.random();
        if (roll < 0.4) {
          return IdiomPhraseGenerator.generateWordMatch(targetCefr);
        } else if (roll < 0.7) {
          return IdiomPhraseGenerator.generateMultipleChoice(targetCefr);
        } else {
          return IdiomPhraseGenerator.generateSentenceBuilder(targetCefr);
        }
      }

      case 'vocab':
      default: {
        const roll = Math.random();
        if (roll < 0.6) {
          return this.generateVocabWordMatch(targetCefr);
        } else {
          return this.generateVocabAudioListening(targetCefr);
        }
      }
    }
  }

  /**
   * Generates a 4-pair Word Match game from the comprehensive lexicon
   */
  private static generateVocabWordMatch(targetCefr?: CEFRLevel): WordMatchQuestion {
    const vocab = getRandomVocab(4, targetCefr ? [targetCefr] : undefined);
    const pairs = vocab.map((v, idx) => ({
      id: `pair_${idx}_${v.id}`,
      catalan: v.catalan,
      english: v.english,
      ipa: v.ipa,
    }));

    return {
      id: `gen_vocab_wm_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      type: 'word-match',
      prompt: 'Emparella el vocabulari en català amb la seva traducció:',
      pairs,
    };
  }

  /**
   * Generates an Audio Listening quiz from vocabulary entries
   */
  private static generateVocabAudioListening(targetCefr?: CEFRLevel): AudioListeningQuestion {
    const items = getRandomVocab(4, targetCefr ? [targetCefr] : undefined);
    const target = items[0];
    const options = items.map((i) => i.catalan).sort(() => Math.random() - 0.5);
    const correctIndex = options.indexOf(target.catalan);

    return {
      id: `gen_vocab_al_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      type: 'audio-listening',
      prompt: 'Escolta la paraula en català i tria l\'opció correcta:',
      audioText: target.catalan,
      phoneticIPA: target.ipa || `[${target.catalan}]`,
      englishTranslation: target.english,
      options,
      correctIndex: correctIndex >= 0 ? correctIndex : 0,
    };
  }
}
