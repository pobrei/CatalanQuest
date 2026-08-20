import { CurriculumData } from '../types/curriculum';
import { unitsA1 } from './courses/a1';
import { unitsA2 } from './courses/a2';
import { unitsB1 } from './courses/b1';
import { unitsB2 } from './courses/b2';
import { unitsC1 } from './courses/c1';
import { unitsC2 } from './courses/c2';

export const catalanCurriculum: CurriculumData = {
  A1: {
    levelInfo: {
      id: 'A1',
      name: 'Inicial',
      nativeTitle: 'Nivell A1: Inicial',
      subtitle: 'Fonètica, Vocabulari Quotidià i Verbs Bàsics',
      description: 'Bases fonètiques, sistema vocàlic, articles, verbs essencials de present, números, família i necessitats bàsiques.',
      badgeColor: 'from-sky-500 to-cerulean-600',
      themeColor: '#0284C7',
      accentColor: '#38BDF8',
      unitsCount: 8,
    },
    units: unitsA1,
  },
  A2: {
    levelInfo: {
      id: 'A2',
      name: 'Bàsic',
      nativeTitle: 'Nivell A2: Bàsic',
      subtitle: 'Passat Perifràstic, Reflexius i Pronoms EN/HI',
      description: 'Passat perifràstic, verbs reflexius i incoatius, pronoms EN i HI bàsics, possessius, ciutat i compres.',
      badgeColor: 'from-emerald-500 to-teal-600',
      themeColor: '#10B981',
      accentColor: '#34D399',
      unitsCount: 8,
    },
    units: unitsA2,
  },
  B1: {
    levelInfo: {
      id: 'B1',
      name: 'Elemental',
      nativeTitle: 'Nivell B1: Elemental',
      subtitle: 'Imperfet, Futur, Per/Per a i Pronominalització',
      description: 'Imperfet d\'indicatiu, futur i condicional, distinció de Per / Per a, pronoms relatius, doble pronominalització bàsica i món laboral.',
      badgeColor: 'from-amber-500 to-yellow-600',
      themeColor: '#F59E0B',
      accentColor: '#FBBF24',
      unitsCount: 8,
    },
    units: unitsB1,
  },
  B2: {
    levelInfo: {
      id: 'B2',
      name: 'Intermedi',
      nativeTitle: 'Nivell B2: Intermedi',
      subtitle: 'Subjuntiu, Connectors i Taula de Pronoms',
      description: 'Present i imperfet de subjuntiu, concordança temporal, taula completa de pronoms combinats, connectors oracionals i participis irregulars.',
      badgeColor: 'from-rose-500 to-red-600',
      themeColor: '#E11D48',
      accentColor: '#FB7185',
      unitsCount: 8,
    },
    units: unitsB2,
  },
  C1: {
    levelInfo: {
      id: 'C1',
      name: 'Suficiència',
      nativeTitle: 'Nivell C1: Suficiència',
      subtitle: 'Apostrofació Superior, Guionets i Sintaxi Fina',
      description: 'Apostrofació avançada i excepcions, guionets D-U-C, semàntica fina (gaire/gens), condicionals complexes, pronoms CRV/CPred i depuració de barbarismes.',
      badgeColor: 'from-purple-500 to-violet-600',
      themeColor: '#8B5CF6',
      accentColor: '#A78BFA',
      unitsCount: 8,
    },
    units: unitsC1,
  },
  C2: {
    levelInfo: {
      id: 'C2',
      name: 'Superior',
      nativeTitle: 'Nivell C2: Superior',
      subtitle: 'Fraseologia, Registre Administratiu i Prova Mestra',
      description: 'Més de 150 frases fetes i refranys, registre administratiu/jurídic, passat simple sintètic, pronoms en perífrasis, dièresi subtil i prova mestra.',
      badgeColor: 'from-pink-500 to-rose-600',
      themeColor: '#EC4899',
      accentColor: '#F472B6',
      unitsCount: 8,
    },
    units: unitsC2,
  },
};
