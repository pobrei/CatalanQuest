import { CEFRLevel } from './curriculum';

export type PartOfSpeech =
  | 'subst_m'
  | 'subst_f'
  | 'subst_mf'
  | 'adj'
  | 'verb_tr'
  | 'verb_intr'
  | 'verb_pronom'
  | 'adv'
  | 'prep'
  | 'conj'
  | 'pron'
  | 'interj'
  | 'locucio'
  | 'quant';

export interface DictionaryEntry {
  id: string;
  lemma: string;
  pos: PartOfSpeech;
  posLabel: string;
  gender?: 'm' | 'f' | 'mf' | 'inv';
  plural?: string;
  feminine?: string;
  ipa: string;
  cefrLevel: CEFRLevel;
  definitionCa: string;
  translationEn: string;
  dialectVariants?: {
    central?: string;
    valencia?: string;
    balear?: string;
    nordOccidental?: string;
  };
  examples: {
    catalan: string;
    english: string;
  }[];
  collocations?: string[];
  etymology?: string;
  synonyms?: string[];
}
