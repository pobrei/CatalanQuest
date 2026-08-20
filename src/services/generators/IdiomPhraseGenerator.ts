import { allIdioms, getRandomIdioms } from '../../data/lexicon';
import { WordMatchQuestion, MultipleChoiceQuestion, SentenceBuilderQuestion, CEFRLevel } from '../../types/curriculum';

export class IdiomPhraseGenerator {
  /**
   * Generates a 4-pair Word Match game pairing Catalan idioms with their figurative meanings
   */
  public static generateWordMatch(targetCefr?: CEFRLevel): WordMatchQuestion {
    const pool = targetCefr ? allIdioms.filter((i) => i.cefr === targetCefr) : allIdioms;
    const count = Math.min(4, pool.length > 0 ? pool.length : 4);
    const selected = getRandomIdioms(count, targetCefr ? [targetCefr] : undefined);

    const pairs = selected.map((item, idx) => ({
      id: `id_pair_${idx}_${item.id}`,
      catalan: item.idiom,
      english: item.meaning,
    }));

    return {
      id: `gen_idiom_wm_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      type: 'word-match',
      prompt: 'Emparella cada frase feta catalana amb el seu significat:',
      pairs,
    };
  }

  /**
   * Generates a multiple-choice question testing the figurative meaning of an idiom
   */
  public static generateMultipleChoice(targetCefr?: CEFRLevel): MultipleChoiceQuestion {
    const pool = targetCefr ? allIdioms.filter((i) => i.cefr === targetCefr) : allIdioms;
    const target = pool.length > 0 ? pool[Math.floor(Math.random() * pool.length)] : allIdioms[0];

    const distractors = target.options && target.options.length > 1
      ? target.options.filter((opt) => opt !== target.meaning)
      : ['Fer el ridícul', 'Marxar corrents', 'Ploure amb força'];

    const options = [target.meaning, ...distractors.slice(0, 3)].sort(() => Math.random() - 0.5);
    const correctIndex = options.indexOf(target.meaning);

    return {
      id: `gen_idiom_mc_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      type: 'multiple-choice',
      prompt: `Què significa l'expressió catalana "${target.idiom}"?`,
      linguisticContext: `Exemple d'ús: "${target.exampleSentence}"`,
      options,
      correctIndex: correctIndex >= 0 ? correctIndex : 0,
      explanation: `La frase feta "${target.idiom}" significa exactament: ${target.meaning}.`,
    };
  }

  /**
   * Generates a sentence builder question with an authentic idiom
   */
  public static generateSentenceBuilder(targetCefr?: CEFRLevel): SentenceBuilderQuestion {
    const pool = targetCefr ? allIdioms.filter((i) => i.cefr === targetCefr) : allIdioms;
    const target = pool.length > 0 ? pool[Math.floor(Math.random() * pool.length)] : allIdioms[0];

    const tokens = target.exampleSentence.split(' ').sort(() => Math.random() - 0.5);

    return {
      id: `gen_idiom_sb_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      type: 'sentence-builder',
      prompt: `Construeix la frase idiomàtica: "${target.idiom}"`,
      englishTranslation: target.exampleEnglish,
      targetSentence: target.exampleSentence,
      tokens,
    };
  }
}
