import { PronounCombinatorQuestion, MultipleChoiceQuestion, CEFRLevel } from '../../types/curriculum';

export interface PronounPairScenario {
  sentence: string;
  verb: string;
  verbPosition: 'before' | 'after';
  ciPhrase: string;
  cdPhrase: string;
  canonicalCombination: string;
  fullSolution: string;
  ruleExplanation: string;
  distractors: string[];
  cefr: CEFRLevel;
}

export const PRONOUN_SCENARIOS: PronounPairScenario[] = [
  {
    sentence: 'Dona el llibre a mi.',
    verb: 'Dona',
    verbPosition: 'after',
    ciPhrase: 'a mi (em)',
    cdPhrase: 'el llibre (el)',
    canonicalCombination: "me'l",
    fullSolution: "Dona-me'l",
    ruleExplanation: 'Ordre CI (em) + CD (el) amb guionet i apòstrof a la dreta darrere imperatiu -> Dona-me\'l.',
    distractors: ["l'em", "se'm", "te'l", "m'el"],
    cefr: 'B1',
  },
  {
    sentence: 'Vaig explicar la veritat a ella.',
    verb: 'vaig explicar',
    verbPosition: 'before',
    ciPhrase: 'a ella (li)',
    cdPhrase: 'la veritat (la)',
    canonicalCombination: 'la hi',
    fullSolution: 'La hi vaig explicar.',
    ruleExplanation: 'Quan es combina "li" (CI) amb "la" (CD), "li" esdevé "hi" -> "la hi".',
    distractors: ['l\'hi', 'li la', 'se la', 'els la'],
    cefr: 'B2',
  },
  {
    sentence: 'Porta la carta als veïns.',
    verb: 'Porta',
    verbPosition: 'after',
    ciPhrase: 'als veïns (els)',
    cdPhrase: 'la carta (la)',
    canonicalCombination: 'els-la',
    fullSolution: 'Porta-els-la',
    ruleExplanation: 'CI plural (els) + CD femení (la) -> porta-els-la (amb guionets).',
    distractors: ['porta-l\'hi', 'porta-els-hi', 'porta\'ls-la', 'porta-la-hi'],
    cefr: 'B2',
  },
  {
    sentence: 'Vam dir el secret a l\'Andreu.',
    verb: 'vam dir',
    verbPosition: 'before',
    ciPhrase: 'a l\'Andreu (li)',
    cdPhrase: 'el secret (el)',
    canonicalCombination: "l'hi",
    fullSolution: "L'hi vam dir.",
    ruleExplanation: 'Combinació de "li" (CI) + "el" (CD) -> l\'hi (amb apòstrof a l\'esquerra).',
    distractors: ["li'l", "el li", "se'l", "li ho"],
    cefr: 'B1',
  },
  {
    sentence: 'Digue això a nosaltres.',
    verb: 'Digue',
    verbPosition: 'after',
    ciPhrase: 'a nosaltres (ens)',
    cdPhrase: 'això (ho)',
    canonicalCombination: "ens-ho",
    fullSolution: "Digue'ns-ho",
    ruleExplanation: 'Darrere verb acabat en vocal ("digue"), "ens" s\'apostrofa -> digue\'ns-ho.',
    distractors: ["digue-nos-ho", "digue-ns'ho", "digue-ho-ns", "digue'ns ho"],
    cefr: 'C1',
  },
  {
    sentence: 'Haver de dir les respostes al tutor.',
    verb: 'dir',
    verbPosition: 'after',
    ciPhrase: 'al tutor (li)',
    cdPhrase: 'les respostes (les)',
    canonicalCombination: 'les-hi',
    fullSolution: 'Haver de dir-les-hi.',
    ruleExplanation: 'Darrere infinitiu, la combinació "li + les" és "les hi" enllaçat amb guionet -> dir-les-hi.',
    distractors: ['dir-li-les', 'dir-les-en', 'dir-li\'n', 'dir-se-les'],
    cefr: 'C2',
  },
  {
    sentence: 'En Joan se\'n va anar de la ciutat.',
    verb: 'va anar',
    verbPosition: 'before',
    ciPhrase: 'reflexiu (es)',
    cdPhrase: 'de la ciutat (en)',
    canonicalCombination: "se'n",
    fullSolution: "En Joan se'n va anar.",
    ruleExplanation: 'El reflexiu "es" + partitiu/origen "en" forma "se\'n".',
    distractors: ["s'en", "en se", "ne's", "es en"],
    cefr: 'A2',
  },
];

export class PronounMatrixGenerator {
  public static generateCombinator(targetCefr?: CEFRLevel): PronounCombinatorQuestion {
    let pool = PRONOUN_SCENARIOS;
    if (targetCefr) {
      const match = PRONOUN_SCENARIOS.filter((s) => s.cefr === targetCefr);
      if (match.length > 0) pool = match;
    }

    const scenario = pool[Math.floor(Math.random() * pool.length)];
    const options = [scenario.canonicalCombination, ...scenario.distractors.slice(0, 3)].sort(
      () => Math.random() - 0.5
    );

    return {
      id: `gen_pro_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      type: 'pronoun-combinator',
      prompt: `Substitueix els complements per pronoms febles:`,
      contextSentence: scenario.sentence,
      directObject: scenario.cdPhrase,
      indirectObject: scenario.ciPhrase,
      verb: scenario.verb,
      verbPosition: scenario.verbPosition,
      correctCombination: scenario.canonicalCombination,
      fullSolution: scenario.fullSolution,
      options,
      linguisticRule: scenario.ruleExplanation,
    };
  }

  public static generateMultipleChoice(_targetCefr?: CEFRLevel): MultipleChoiceQuestion {
    const scenario = PRONOUN_SCENARIOS[Math.floor(Math.random() * PRONOUN_SCENARIOS.length)];
    const options = [scenario.fullSolution, ...scenario.distractors.map(d => `${scenario.verbPosition === 'before' ? d + ' ' + scenario.verb : scenario.verb + '-' + d}`)].slice(0, 4).sort(() => Math.random() - 0.5);
    const correctIndex = options.indexOf(scenario.fullSolution);

    return {
      id: `gen_pro_mc_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      type: 'multiple-choice',
      prompt: `Com es pronominalitza correctament: "${scenario.sentence}"?`,
      options,
      correctIndex: correctIndex >= 0 ? correctIndex : 0,
      explanation: scenario.ruleExplanation,
    };
  }
}
