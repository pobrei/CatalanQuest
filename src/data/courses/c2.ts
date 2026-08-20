import { Unit } from '../../types/curriculum';

export const unitsC2: Unit[] = [
  // Unit 41: Frases fetes i modismes
  {
    id: 'c2_unit_41',
    levelId: 'C2',
    title: 'Unitat 41: Frases Fetes i Expressivitat Idiomàtica',
    nativeTitle: 'Unitat 41: Més de 150 Frases Fetes Catalanes (Tocar el dos, fer dissabte, beure a galet)',
    description: 'El tresor de la fraseologia catalana i el domini de les metàfores tradicionals.',
    order: 1,
    iconName: 'sparkles',
    lessons: [
      {
        id: 'c2_u41_l1',
        unitId: 'c2_unit_41',
        levelId: 'C2',
        title: 'Frases Fetes de Moviment i Comportament',
        subtitle: 'Tocar el dos, tocar ferro, fer el préssec',
        description: 'Significats figurats i context comunicatiu genuí.',
        order: 1,
        xpReward: 45,
        gemsReward: 25,
        grammarTheory: {
          id: 'gt_c2_u41_l1',
          title: 'La Fraseologia Catalana',
          subtitle: 'Expressar idees complexes amb metàfores autòctones',
          cefrLevel: 'C2',
          summary: '"Tocar el dos" = marxar ràpidament; "Fer dissabte" = netejar a fons; "Beure a galet" = ser ingenu; "Ficar la banya" = entestar-se; "Fil per randa" = amb tot detall; "Pagar els plats trencats" = rebre la culpa injustament.',
          rules: [
            {
              title: 'Invariabilitat formal',
              explanation: 'Les frases fetes tenen una estructura sintàctica fixa que no s\'ha d\'alterar literalment.',
              examples: [
                { catalan: 'Quan van veure la policia, van tocar el dos sense mirar enrere.', english: 'When they saw the police, they made a quick exit without looking back.' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'c2_u41_l1_q1',
            type: 'multiple-choice',
            prompt: 'Què significa la frase feta "beure a galet"?',
            options: ['Ser ingenu i creure-s\'ho tot fàcilment', 'Beure molta aigua fresca', 'Anar a un restaurant de luxe'],
            correctIndex: 0,
            explanation: '"Beure a galet" en sentit figurat significa ser crèdul o ingenu davant d\'enganys.',
          },
        ],
      },
    ],
  },

  // Unit 42: Refranys populars i paremiologia
  {
    id: 'c2_unit_42',
    levelId: 'C2',
    title: 'Unitat 42: Paremiologia i Refranys',
    nativeTitle: 'Unitat 42: Refranys Tradicionals, Saviesa Popular i Dobles Sentits',
    description: 'Proverbis catalans clàssics (Gat escaldat amb aigua tèbia en té prou, Roda el món i torna al Born).',
    order: 2,
    iconName: 'book-open',
    lessons: [
      {
        id: 'c2_u42_l1',
        unitId: 'c2_unit_42',
        levelId: 'C2',
        title: 'Refranys Catalans i Saviesa Popular',
        subtitle: 'Roda el món i torna al Born',
        description: 'La tradició oral i la seva aplicació en registres cultes i divulgatius.',
        order: 1,
        xpReward: 45,
        gemsReward: 25,
        grammarTheory: {
          id: 'gt_c2_u42_l1',
          title: 'La Paremiologia Catalana',
          subtitle: 'Proverbis d\'ús quotidià i literari',
          cefrLevel: 'C2',
          summary: '"Roda el món i torna al Born" (viatjar molt per acabar tornant a casa); "Qui no vulgui pols que no vagi a l\'era" (qui no vulgui problemes que eviti situacions de risc); "A poc a poc i bona lletra" (fer les coses amb calma i cura).',
          rules: [
            {
              title: 'Valor cultural',
              explanation: 'Els refranys aporten riquesa dialectal i solvència lingüística en proves de nivell superior C2.',
              examples: [
                { catalan: 'Com diu el refrany, gat escaldat amb aigua tèbia en té prou.', english: 'As the proverb says, once bitten, twice shy.' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'c2_u42_l1_q1',
            type: 'word-match',
            prompt: 'Emparella cada inici de refrany amb la seva continuació tradicional:',
            pairs: [
              { id: 'p1', catalan: 'Roda el món', english: 'i torna al Born' },
              { id: 'p2', catalan: 'A poc a poc', english: 'i bona lletra' },
              { id: 'p3', catalan: 'Qui matina', english: 'fa farina' },
              { id: 'p4', catalan: 'Gat escaldat', english: 'amb aigua tèbia en té prou' },
            ],
          },
        ],
      },
    ],
  },

  // Unit 43: Registre administratiu i protocol·lari
  {
    id: 'c2_unit_43',
    levelId: 'C2',
    title: 'Unitat 43: Registre Jurídic i Administratiu',
    nativeTitle: 'Unitat 43: Textos Oficials, Instàncies, Resolucions i Recursos Administratius',
    description: 'Vocabulari administratiu formal (derogació, expedient, resolució, atès que, disposo).',
    order: 3,
    iconName: 'file-check',
    lessons: [
      {
        id: 'c2_u43_l1',
        unitId: 'c2_unit_43',
        levelId: 'C2',
        title: 'La Redacció Jurídico-Administrativa',
        subtitle: 'Instància, decret, informe tècnic',
        description: 'Convencions formals del llenguatge administratiu de la Generalitat de Catalunya.',
        order: 1,
        xpReward: 50,
        gemsReward: 30,
        grammarTheory: {
          id: 'gt_c2_u43_l1',
          title: 'El Llenguatge Administratiu',
          subtitle: 'Estructura i criteris de redacció C2',
          cefrLevel: 'C2',
          summary: 'La sol·licitud o instància consta d\'Exposició de fets ("EXPOSO:") i Petició ("SOL·LICITO:"). Les resolucions usen fórmules com "Atès que...", "Vist l\'expedient...", "RESOLC:".',
          rules: [
            {
              title: 'To impersonal i precisió',
              explanation: 'Evitar subjectivitat o afectació; usar terminologia jurídica fixada (plec de clàusules, termini preclusiu).',
              examples: [
                { catalan: 'Contra aquesta resolució es pot interposar recurs d\'alçada.', english: 'An administrative appeal may be filed against this resolution.' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'c2_u43_l1_q1',
            type: 'multiple-choice',
            prompt: 'Quina fórmula encapçala els motius en una instància formal?',
            options: ['EXPOSO:', 'DEMANO:', 'OPINO:'],
            correctIndex: 0,
            explanation: 'En el model administratiu català, la secció de fets i arguments s\'encapçala amb "EXPOSO:".',
          },
        ],
      },
    ],
  },

  // Unit 44: Formes verbals literàries i arcaiques
  {
    id: 'c2_unit_44',
    levelId: 'C2',
    title: 'Unitat 44: Formes Literàries i Passat Simple',
    nativeTitle: 'Unitat 44: Passat Simple Sintètic (Cantà, dugueren) i Subjuntius Arcàics (Sia, vaja)',
    description: 'El passat simple d\'una sola paraula utilitzat a la literatura, al valencià i a les Illes Balears.',
    order: 4,
    iconName: 'feather',
    lessons: [
      {
        id: 'c2_u44_l1',
        unitId: 'c2_unit_44',
        levelId: 'C2',
        title: 'El Passat Simple Sintètic en la Literatura',
        subtitle: 'Cantí, cantares, cantà, cantàrem, cantàreu, cantaren',
        description: 'Reconeixement i producció del passat simple literari.',
        order: 1,
        xpReward: 45,
        gemsReward: 25,
        grammarTheory: {
          id: 'gt_c2_u44_l1',
          title: 'El Passat Simple Sintètic',
          subtitle: 'Una variant d\'alt registre estilístic',
          cefrLevel: 'C2',
          summary: '1a conj: cantí, cantares, cantà, cantàrem, cantàreu, cantaren. 2a conj: perdí, perderes, perdé, perdérem, perdéreu, perderen. Verbs forts: féu (va fer), fou (va ser), digué (va dir), dugué (va dur).',
          rules: [
            {
              title: 'Subjuntius clàssics en -ia',
              explanation: 'Formes clàssiques com "sia" (sigui), "haja" (tingui/hagi), "vaja" (vagi).',
              examples: [
                { catalan: 'El cavaller respongué amb gran valentia.', english: 'The knight replied with great courage.' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'c2_u44_l1_q1',
            type: 'multiple-choice',
            prompt: 'Quin és l\'equivalent en passat simple sintètic de "Ell va ser"?',
            options: ['fou', 'féu', 'fon', 'fora'],
            correctIndex: 0,
            explanation: 'La 3a persona singular del passat simple de "ser" és "fou".',
          },
        ],
      },
    ],
  },

  // Unit 45: Posició avançada de pronoms en perífrasis
  {
    id: 'c2_unit_45',
    levelId: 'C2',
    title: 'Unitat 45: Pronoms en Perífrasis Verbals',
    nativeTitle: 'Unitat 45: Posició Proclítica vs Enclítica (Haver-li\'n de dir vs Li n\'ha de dir)',
    description: 'La mobilitat dels pronoms febles davant o darrere dels verbs auxiliars en perífrasis d\'infinitiu i gerundi.',
    order: 5,
    iconName: 'layers',
    lessons: [
      {
        id: 'c2_u45_l1',
        unitId: 'c2_unit_45',
        levelId: 'C2',
        title: 'La Col·locació Pronominal en Perífrasis',
        subtitle: 'Puc fer-ho vs Ho puc fer',
        description: 'Regles de pujada de clítics (clitic climbing) en perífrasis modals i aspectuals.',
        order: 1,
        xpReward: 50,
        gemsReward: 30,
        grammarTheory: {
          id: 'gt_c2_u45_l1',
          title: 'Pronoms Febles amb Perífrasis Verbals',
          subtitle: 'Tots els pronoms han d\'anar junts: davant de tot o darrere de tot',
          cefrLevel: 'C2',
          summary: 'Tots els pronoms del bloc han d\'anar o bé davant del verb conjugat ("Li ho he d\'explicar") o bé darrere de l\'infinitiu/gerundi ("He d\'explicar-li-ho"). MAI no es poden separar (*Li he d\'explicar-ho).',
          rules: [
            {
              title: 'Prohibició de separar el bloc de pronoms',
              explanation: 'És una falta greu de nivell C2 dissociar el grup de pronoms al voltant de la perífrasi.',
              examples: [
                { catalan: 'Ens n\'hem d\'anar immediatament / Hem d\'anar-nos-en.', english: 'We must leave immediately.' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'c2_u45_l1_q1',
            type: 'multiple-choice',
            prompt: 'Quina frase és sintàcticament correcta?',
            options: ['Li ho dec haver dit.', 'Li dec haver dit-ho.', 'Dec li haver dit-ho.'],
            correctIndex: 0,
            explanation: 'Tots els pronoms van en bloc davant de la perífrasi: "Li ho dec haver dit".',
          },
        ],
      },
    ],
  },

  // Unit 46: Ortografia avançada i dièresi subtil
  {
    id: 'c2_unit_46',
    levelId: 'C2',
    title: 'Unitat 46: Ortografia d\'Alt Nivell i Dièresi',
    nativeTitle: 'Unitat 46: Ela Geminada (l·l), Canvis Consonàntics i Dièresi d\'Estalvi',
    description: 'Mots amb ela geminada (il·lusió, novel·la), la dièresi d\'estalvi i canvis en derivats.',
    order: 6,
    iconName: 'check-square',
    lessons: [
      {
        id: 'c2_u46_l1',
        unitId: 'c2_unit_46',
        levelId: 'C2',
        title: 'La Dièresi d\'Estalvi i l\'Ela Geminada',
        subtitle: 'Raïm vs Trair vs Veí / Veïna',
        description: 'La dièresi indica que la "i" o "u" no formen diftong i no porten accent.',
        order: 1,
        xpReward: 45,
        gemsReward: 25,
        grammarTheory: {
          id: 'gt_c2_u46_l1',
          title: 'Normativa Avançada de la Dièresi',
          subtitle: 'Regles d\'estalvi de dièresi',
          cefrLevel: 'C2',
          summary: 'La dièresi (¨) s\'estalvia: 1. Si la vocal ja porta accent gràfic (país, veí). 2. En els sufixos -isme, -ista (egoisme, pianista). 3. En les formes d\'infinitiu, gerundi, futur i condicional (agrair, agraint, agrairé, agrairia). 4. En mots amb prefixos com re-, auto-, contra- (reunir, coincidir).',
          rules: [
            {
              title: 'Mots amb ela geminada (l·l)',
              explanation: 'Novel·la, intel·ligència, col·lecció, il·lícit, excel·lent, tranquil·litat.',
              examples: [
                { catalan: 'L\'alumnat va mostrar una gran il·lusió pel projecte.', english: 'The students showed great enthusiasm for the project.' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'c2_u46_l1_q1',
            type: 'multiple-choice',
            prompt: 'Per què "agrair" NO porta dièresi a la "i"?',
            options: ['Perquè els infinitius estalvien la dièresi per norma', 'Perquè és un mot monosíl·lab', 'Perquè porta accent gràfic'],
            correctIndex: 0,
            explanation: 'Segons la normativa de l\'IEC, les formes d\'infinitiu, gerundi, futur i condicional estalvien la dièresi: agrair, agraint.',
          },
        ],
      },
    ],
  },

  // Unit 47: Recursos estilístics i anàlisi literari
  {
    id: 'c2_unit_47',
    levelId: 'C2',
    title: 'Unitat 47: Estilística i Assaig Acadèmic',
    nativeTitle: 'Unitat 47: Figures Retòriques, Figures de Pensament i Prosa Culta',
    description: 'Anàfora, hipèrbaton, metonímia, oxímoron, elisió i riquesa lèxica en textos d\'alta complexitat.',
    order: 7,
    iconName: 'feather',
    lessons: [
      {
        id: 'c2_u47_l1',
        unitId: 'c2_unit_47',
        levelId: 'C2',
        title: 'L\'Art de la Prosa Literària i l\'Assaig',
        subtitle: 'De Josep Pla a Mercè Rodoreda',
        description: 'Anàlisi de l\'expressivitat sintàctica i figures d\'estil.',
        order: 1,
        xpReward: 50,
        gemsReward: 30,
        grammarTheory: {
          id: 'gt_c2_u47_l1',
          title: 'Estilística i Recursos Retòrics',
          subtitle: 'Figures de dicció i de pensament',
          cefrLevel: 'C2',
          summary: 'La prosa culta catalana combina la precisió lèxica amb el ritme fràstic: gradació, paral·lelismes, hipèrbatons expressius i metàfores conceptuals.',
          rules: [
            {
              title: 'Variació sintàctica',
              explanation: 'Alternança equilibrada de períodes oracionals llargs subordinats amb clàusules breus contundents.',
              examples: [
                { catalan: 'La llum del capvespre banyava les teulades d\'un or vell i silent.', english: 'The twilight light bathed the rooftops in an old and silent gold.' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'c2_u47_l1_q1',
            type: 'multiple-choice',
            prompt: 'Quina figura retòrica consisteix en la repetició d\'una paraula a l\'inici de versos o frases?',
            options: ['Anàfora', 'Oxímoron', 'Metonímia'],
            correctIndex: 0,
            explanation: 'L\'anàfora és la reiteració expressiva d\'un o més mots al començament de clàusules o versos successius.',
          },
        ],
      },
    ],
  },

  // Unit 48: Gran repàs de sintaxi superior i prova mestra
  {
    id: 'c2_unit_48',
    levelId: 'C2',
    title: 'Unitat 48: Prova Mestra C2 i Gran Síntesi',
    nativeTitle: 'Unitat 48: Examen Mestre de Nivell C2 (Suficiència Plena i Excel·lència Lingüística)',
    description: 'La gran avaluació integradora de totes les competències lingüístiques, sintàctiques i pragmàtiques del català.',
    order: 8,
    iconName: 'award',
    lessons: [
      {
        id: 'a2_u48_l1',
        unitId: 'c2_unit_48',
        levelId: 'C2',
        title: 'Avaluació Superior d\'Excel·lència C2',
        subtitle: 'Sintaxi, ortotipografia, fraseologia i pragmàtica',
        description: 'La prova definitiva per acreditar la màxima competència en llengua catalana.',
        order: 1,
        xpReward: 100,
        gemsReward: 50,
        grammarTheory: {
          id: 'gt_c2_u48_l1',
          title: 'Síntesi de la Normativa Lingüística Catalana',
          subtitle: 'El domini absolut del català formal i col·loquial',
          cefrLevel: 'C2',
          summary: 'Enhorabona per haver assolit la cúspide de l\'aprenentatge del català. Aquest curs recull l\'essència de la gramàtica normativa de l\'IEC, el ric cabal fraseològic del diccionari Alcover-Moll i la tradició literària catalana.',
          rules: [
            {
              title: 'L\'excel·lència és un hàbit continu',
              explanation: 'Continua llegint autors catalans, escoltant els mitjans públics i practicant la llengua viva cada dia.',
              examples: [
                { catalan: 'Visca la llengua i la cultura catalana!', english: 'Long live the Catalan language and culture!' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'c2_u48_l1_q1',
            type: 'multiple-choice',
            prompt: 'Quina oració demostra el màxim rigor normatiu i estilístic de nivell C2?',
            options: [
              'Atès que el termini ha preclòs, caldrà que l\'interessat n\'estigui assabentat.',
              'Com el plaç ha acabat, caldrà que el interessat estigui enterat.',
              'Degut a que el termini es va acabar, hauríem de avisar-li.',
            ],
            correctIndex: 0,
            explanation: 'Utilitza "atès que" (en lloc de *degut a que), "termini" (en lloc de *plaç), "precloure", el pronom "ne" ("n\'estigui") i "assabentat" (en lloc del barbarisme *enterat).',
          },
        ],
      },
    ],
  },
];
