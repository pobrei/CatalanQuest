import { VerbConjugationModel } from '../../types/lexicon';
import { MultipleChoiceQuestion, SentenceBuilderQuestion, CEFRLevel } from '../../types/curriculum';

export const VERB_MODELS: VerbConjugationModel[] = [
  {
    verb: 'parlar',
    translation: 'to speak',
    regular: true,
    model: '1st',
    presentIndicative: ['parlo', 'parles', 'parla', 'parlem', 'parleu', 'parlen'],
    periphrasticPast: ['vaig parlar', 'vas parlar', 'va parlar', 'vam parlar', 'vau parlar', 'van parlar'],
    imperfectIndicative: ['parlava', 'parlaves', 'parlava', 'parlàvem', 'parlàveu', 'parlaven'],
    future: ['parlaré', 'parlaràs', 'parlarà', 'parlarem', 'parlareu', 'parlaran'],
    conditional: ['parlaria', 'parlaries', 'parlaria', 'parlaríem', 'parlaríeu', 'parlarien'],
    presentSubjunctive: ['parli', 'parlis', 'parli', 'parlem', 'parleu', 'parlin'],
    imperfectSubjunctive: ['parlés', 'parlessis', 'parlés', 'parléssim', 'parléssiu', 'parlessin'],
    imperative: ['parla', 'parli', 'parlem', 'parleu', 'parlin'],
    participle: 'parlat',
    gerund: 'parlant',
  },
  {
    verb: 'perdre',
    translation: 'to lose',
    regular: true,
    model: '2nd',
    presentIndicative: ['perdo', 'perds', 'perd', 'perdem', 'perdeu', 'perden'],
    periphrasticPast: ['vaig perdre', 'vas perdre', 'va perdre', 'vam perdre', 'vau perdre', 'van perdre'],
    imperfectIndicative: ['perdia', 'perdies', 'perdia', 'perdíem', 'perdíeu', 'perdien'],
    future: ['perdré', 'perdràs', 'perdrà', 'perdrem', 'perdreu', 'perdran'],
    conditional: ['perdria', 'perdries', 'perdria', 'perdríem', 'perdríeu', 'perdrien'],
    presentSubjunctive: ['perdi', 'perdis', 'perdi', 'perdem', 'perdeu', 'perdin'],
    imperfectSubjunctive: ['perdés', 'perdessis', 'perdés', 'perdéssim', 'perdéssiu', 'perdessin'],
    imperative: ['perd', 'perdi', 'perdem', 'perdeu', 'perdin'],
    participle: 'perdut',
    gerund: 'perdent',
  },
  {
    verb: 'dormir',
    translation: 'to sleep',
    regular: true,
    model: '3rd',
    presentIndicative: ['dormo', 'dorms', 'dorm', 'dormim', 'dormiu', 'dormen'],
    periphrasticPast: ['vaig dormir', 'vas dormir', 'va dormir', 'vam dormir', 'vau dormir', 'van dormir'],
    imperfectIndicative: ['dormia', 'dormies', 'dormia', 'dormíem', 'dormíeu', 'dormien'],
    future: ['dormiré', 'dormiràs', 'dormirà', 'dormirem', 'dormireu', 'dormiran'],
    conditional: ['dormiria', 'dormiries', 'dormiria', 'dormiríem', 'dormiríeu', 'dormirien'],
    presentSubjunctive: ['dormi', 'dormis', 'dormi', 'dormim', 'dormiu', 'dormin'],
    imperfectSubjunctive: ['dormís', 'dormissis', 'dormís', 'dormíssim', 'dormíssiu', 'dormissin'],
    imperative: ['dorm', 'dormi', 'dormim', 'dormiu', 'dormin'],
    participle: 'dormit',
    gerund: 'dormint',
  },
  {
    verb: 'ser',
    translation: 'to be',
    regular: false,
    model: 'irregular',
    presentIndicative: ['soc', 'ets', 'és', 'som', 'sou', 'són'],
    periphrasticPast: ['vaig ser', 'vas ser', 'va ser', 'vam ser', 'vau ser', 'van ser'],
    imperfectIndicative: ['era', 'eres', 'era', 'érem', 'éreu', 'eren'],
    future: ['seré', 'seràs', 'serà', 'serem', 'sereu', 'seran'],
    conditional: ['seria', 'series', 'seria', 'seríem', 'seríeu', 'serien'],
    presentSubjunctive: ['sigui', 'siguis', 'sigui', 'siguem', 'sigueu', 'siguin'],
    imperfectSubjunctive: ['fos', 'fossis', 'fos', 'fóssim', 'fóssiu', 'fossin'],
    imperative: ['sigues', 'sigui', 'siguem', 'sigueu', 'siguin'],
    participle: 'estat / sigut',
    gerund: 'sent / essent',
  },
  {
    verb: 'anar',
    translation: 'to go',
    regular: false,
    model: 'irregular',
    presentIndicative: ['vaig', 'vas', 'va', 'anem', 'aneu', 'van'],
    periphrasticPast: ['vaig anar', 'vas anar', 'va anar', 'vam anar', 'vau anar', 'van anar'],
    imperfectIndicative: ['anava', 'anaves', 'anava', 'anàvem', 'anàveu', 'anaven'],
    future: ['aniré', 'aniràs', 'anirà', 'anirem', 'anireu', 'aniran'],
    conditional: ['aniria', 'aniries', 'aniria', 'aniríem', 'aniríeu', 'anirien'],
    presentSubjunctive: ['vagi', 'vagis', 'vagi', 'anem', 'aneu', 'vagin'],
    imperfectSubjunctive: ['anés', 'anessis', 'anés', 'anéssim', 'anéssiu', 'anessin'],
    imperative: ['ves', 'vagi', 'anem', 'aneu', 'vagin'],
    participle: 'anat',
    gerund: 'anant',
  },
  {
    verb: 'fer',
    translation: 'to do / make',
    regular: false,
    model: 'irregular',
    presentIndicative: ['faig', 'fas', 'fa', 'fem', 'feu', 'fan'],
    periphrasticPast: ['vaig fer', 'vas fer', 'va fer', 'vam fer', 'vau fer', 'van fer'],
    imperfectIndicative: ['feia', 'feies', 'feia', 'fèiem', 'fèieu', 'feien'],
    future: ['faré', 'faràs', 'farà', 'farem', 'fareu', 'faran'],
    conditional: ['faria', 'faries', 'faria', 'faríem', 'faríeu', 'farien'],
    presentSubjunctive: ['faci', 'facis', 'faci', 'fem', 'feu', 'facin'],
    imperfectSubjunctive: ['fes', 'fessis', 'fes', 'féssim', 'féssiu', 'fessin'],
    imperative: ['fes', 'faci', 'fem', 'feu', 'facin'],
    participle: 'fet',
    gerund: 'fent',
  },
  {
    verb: 'saber',
    translation: 'to know',
    regular: false,
    model: 'irregular',
    presentIndicative: ['sé', 'saps', 'sap', 'sabem', 'sabeu', 'saben'],
    periphrasticPast: ['vaig saber', 'vas saber', 'va saber', 'vam saber', 'vau saber', 'van saber'],
    imperfectIndicative: ['sabia', 'sabies', 'sabia', 'sabíem', 'sabíeu', 'sabien'],
    future: ['sabré', 'sabràs', 'sabrà', 'sabrem', 'sabreu', 'sabran'],
    conditional: ['sabria', 'sabries', 'sabria', 'sabríem', 'sabríeu', 'sabrien'],
    presentSubjunctive: ['sàpiga', 'sàpigues', 'sàpiga', 'sapiguem', 'sapigueu', 'sàpiguen'],
    imperfectSubjunctive: ['sabés', 'sabessis', 'sabés', 'sabéssim', 'sabéssiu', 'sabessin'],
    imperative: ['sàpigues', 'sàpiga', 'sapiguem', 'sapigueu', 'sàpiguen'],
    participle: 'sabut',
    gerund: 'sabent',
  },
  {
    verb: 'tenir',
    translation: 'to have',
    regular: false,
    model: 'irregular',
    presentIndicative: ['tinc', 'tens', 'té', 'tenim', 'teniu', 'tenen'],
    periphrasticPast: ['vaig tenir', 'vas tenir', 'va tenir', 'vam tenir', 'vau tenir', 'van tenir'],
    imperfectIndicative: ['tenia', 'tenies', 'tenia', 'teníem', 'teníeu', 'tenien'],
    future: ['tindré', 'tindràs', 'tindrà', 'tindrem', 'tindreu', 'tindran'],
    conditional: ['tindria', 'tindries', 'tindria', 'tindríem', 'tindríeu', 'tindrien'],
    presentSubjunctive: ['tingui', 'tinguis', 'tingui', 'tinguem', 'tingueu', 'tinguin'],
    imperfectSubjunctive: ['tingués', 'tinguessis', 'tingués', 'tinguéssim', 'tinguéssiu', 'tinguessin'],
    imperative: ['tingues', 'tingui', 'tinguem', 'tingueu', 'tinguin'],
    participle: 'tingut',
    gerund: 'tenint',
  },
];

const PRONOUNS = ['Jo', 'Tu', 'Ell/Ella', 'Nosaltres', 'Vosaltres', 'Ells/Elles'];

export class ConjugationTestGenerator {
  /**
   * Generates a randomized multiple choice conjugation question
   */
  public static generateMultipleChoice(targetCefr?: CEFRLevel): MultipleChoiceQuestion {
    const verbModel = VERB_MODELS[Math.floor(Math.random() * VERB_MODELS.length)];
    const personIdx = Math.floor(Math.random() * 6);
    const pronoun = PRONOUNS[personIdx];

    let tenseName = 'Present d\'indicatiu';
    let targetForm = verbModel.presentIndicative[personIdx];

    if (targetCefr === 'A2') {
      tenseName = 'Passat perifràstic';
      targetForm = verbModel.periphrasticPast[personIdx];
    } else if (targetCefr === 'B1') {
      const isFuture = Math.random() > 0.5;
      tenseName = isFuture ? 'Futur simple' : 'Imperfet d\'indicatiu';
      targetForm = isFuture ? verbModel.future[personIdx] : verbModel.imperfectIndicative[personIdx];
    } else if (targetCefr === 'B2') {
      tenseName = 'Present de subjuntiu';
      targetForm = verbModel.presentSubjunctive[personIdx];
    } else if (targetCefr === 'C1' || targetCefr === 'C2') {
      const isConditional = Math.random() > 0.5;
      tenseName = isConditional ? 'Condicional simple' : 'Imperfet de subjuntiu';
      targetForm = isConditional ? verbModel.conditional[personIdx] : verbModel.imperfectSubjunctive[personIdx];
    }

    const distractors = new Set<string>();
    verbModel.presentIndicative.forEach(f => { if (f !== targetForm) distractors.add(f); });
    verbModel.presentSubjunctive.forEach(f => { if (f !== targetForm) distractors.add(f); });
    verbModel.imperfectIndicative.forEach(f => { if (f !== targetForm) distractors.add(f); });

    const distractorArray = Array.from(distractors)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);

    const options = [targetForm, ...distractorArray].sort(() => Math.random() - 0.5);
    const correctIndex = options.indexOf(targetForm);

    return {
      id: `gen_conj_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      type: 'multiple-choice',
      prompt: `Conjugació del verb "${verbModel.verb}" (${tenseName}):`,
      linguisticContext: `${pronoun} ____ (${verbModel.translation})`,
      options,
      correctIndex,
      explanation: `La forma correcta per a "${pronoun}" en ${tenseName} del verb ${verbModel.verb} és "${targetForm}".`,
    };
  }

  /**
   * Generates a sentence builder for periphrastic past or subjunctive sentences
   */
  public static generateSentenceBuilder(_targetCefr?: CEFRLevel): SentenceBuilderQuestion {
    const verbModel = VERB_MODELS[Math.floor(Math.random() * VERB_MODELS.length)];
    const personIdx = Math.floor(Math.random() * 6);
    const pronoun = PRONOUNS[personIdx];

    const pastForm = verbModel.periphrasticPast[personIdx];
    const sentence = `${pronoun} ${pastForm} ahir a la tarda.`;
    const english = `${pronoun} ${verbModel.translation} (past) yesterday afternoon.`;

    const tokens = [pronoun, ...pastForm.split(' '), 'ahir', 'a', 'la', 'tarda.', 'demà', 'anirà'].sort(() => Math.random() - 0.5);

    return {
      id: `gen_conj_sb_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      type: 'sentence-builder',
      prompt: `Construeix la frase en passat perifràstic:`,
      englishTranslation: english,
      targetSentence: sentence,
      tokens,
    };
  }
}
