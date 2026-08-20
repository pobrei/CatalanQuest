import { ErrorCorrectorQuestion, MultipleChoiceQuestion, CEFRLevel } from '../../types/curriculum';
import { OrthographyRuleEntry } from '../../types/lexicon';

export const ORTHOGRAPHY_RULES: OrthographyRuleEntry[] = [
  {
    id: 'ortho_001',
    word: 'cafè',
    type: 'open_closed_vowel',
    ruleExplanation: 'Les paraules agudes acabades en "e" que tenen so obert [ɛ] porten accent obert (`): cafè, teulè, mercè.',
    correctForm: 'cafè',
    commonError: 'café',
    cefr: 'A1',
    distractors: ['café', 'cafe', 'càfe'],
  },
  {
    id: 'ortho_002',
    word: 'també',
    type: 'open_closed_vowel',
    ruleExplanation: 'Les paraules agudes acabades en "e" que tenen so tancat [e] porten accent tancat (´): també, només, després.',
    correctForm: 'també',
    commonError: 'tambè',
    cefr: 'A1',
    distractors: ['tambè', 'tambe', 'tàmbé'],
  },
  {
    id: 'ortho_003',
    word: 'la universitat',
    type: 'apostrophe',
    ruleExplanation: 'L\'article femení "la" NO s\'apostrofa davant de "i" o "u" (i "hi"/"hu") quan són àtones: la universitat, la indústria, la humanitat.',
    correctForm: 'la universitat',
    commonError: 'l\'universitat',
    cefr: 'A2',
    distractors: ['l\'universitat', 'le universitat', 'l universitat'],
  },
  {
    id: 'ortho_004',
    word: 'novel·la',
    type: 'geminada',
    ruleExplanation: 'La ela geminada (l·l) s\'escriu amb un punt volat (punt volat intermedi) i no amb un guionet o punt baix.',
    correctForm: 'novel·la',
    commonError: 'novella',
    cefr: 'B1',
    distractors: ['novella', 'novel-la', 'novel.la'],
  },
  {
    id: 'ortho_005',
    word: 'intel·ligent',
    type: 'geminada',
    ruleExplanation: 'S\'escriu amb ela geminada (l·l): intel·ligent, intel·ligència, col·legi.',
    correctForm: 'intel·ligent',
    commonError: 'inteligent',
    cefr: 'B1',
    distractors: ['inteligent', 'intelligent', 'intel-ligent'],
  },
  {
    id: 'ortho_006',
    word: 'la una en punt',
    type: 'apostrophe',
    ruleExplanation: 'L\'article "la" davant de la paraula "una" quan indica l\'hora no s\'apostrofa: "la una del migdia" (però sí com a pronom: "l\'una i l\'altra").',
    correctForm: 'la una',
    commonError: 'l\'una',
    cefr: 'C1',
    distractors: ['l\'una', 'le una', 'l una'],
  },
  {
    id: 'ortho_007',
    word: 'd\'ençà que',
    type: 'apostrophe',
    ruleExplanation: 'La locució temporal s\'escriu "d\'ençà que" (amb apòstrof i ce trencada).',
    correctForm: 'd\'ençà',
    commonError: 'dençà',
    cefr: 'C1',
    distractors: ['dençà', 'd\'ensa', 'd\'ença'],
  },
  {
    id: 'ortho_008',
    word: 'fòrum',
    type: 'accent',
    syllableType: 'plana',
    ruleExplanation: 'Les paraules planes que no acaben en vocal, vocal+s, -en o -in porten accent gràfic: fòrum, àlbum, mòbil, fàcil.',
    correctForm: 'fòrum',
    commonError: 'forum',
    cefr: 'B2',
    distractors: ['forum', 'fórum', 'forùm'],
  },
];

export class OrthographyAccentGenerator {
  public static generateErrorCorrector(targetCefr?: CEFRLevel): ErrorCorrectorQuestion {
    let pool = ORTHOGRAPHY_RULES;
    if (targetCefr) {
      const filtered = ORTHOGRAPHY_RULES.filter(r => r.cefr === targetCefr);
      if (filtered.length > 0) pool = filtered;
    }

    const rule = pool[Math.floor(Math.random() * pool.length)];
    const sentence = `En aquest text, cal corregir la paraula ${rule.commonError} segons la normativa.`;

    const options = [rule.correctForm, ...rule.distractors.slice(0, 2)].sort(() => Math.random() - 0.5);

    return {
      id: `gen_ortho_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      type: 'error-corrector',
      prompt: `Troba la forma ortogràfica normativa per a "${rule.commonError}":`,
      sentence,
      errorSegment: rule.commonError,
      correctReplacement: rule.correctForm,
      options,
      ruleExplanation: rule.ruleExplanation,
      cefrFocus: rule.type.toUpperCase(),
    };
  }

  public static generateMultipleChoice(_targetCefr?: CEFRLevel): MultipleChoiceQuestion {
    const rule = ORTHOGRAPHY_RULES[Math.floor(Math.random() * ORTHOGRAPHY_RULES.length)];
    const options = [rule.correctForm, ...rule.distractors].slice(0, 4).sort(() => Math.random() - 0.5);
    const correctIndex = options.indexOf(rule.correctForm);

    return {
      id: `gen_ortho_mc_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      type: 'multiple-choice',
      prompt: `Quina és la grafia correcta segons la normativa de l'IEC?`,
      options,
      correctIndex: correctIndex >= 0 ? correctIndex : 0,
      explanation: rule.ruleExplanation,
    };
  }
}
