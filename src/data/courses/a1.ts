import { Unit } from '../../types/curriculum';

export const unitsA1: Unit[] = [
  // Unit 1: Fonètica bàsica
  {
    id: 'a1_unit_1',
    levelId: 'A1',
    title: 'Unitat 1: Fonètica i Sons del Català',
    nativeTitle: 'Unitat 1: Fonètica, Vocal Neutra i Dígrafs',
    description: 'El sistema vocàlic de 7/8 sons, la vocal neutra [ə], i els dígrafs clau: tx, ig, tj, tg, ll, l·l, ny, qu/gu.',
    order: 1,
    iconName: 'sparkles',
    lessons: [
      {
        id: 'a1_u1_l1',
        unitId: 'a1_unit_1',
        levelId: 'A1',
        title: 'El Sistema Vocàlic i la Vocal Neutra',
        subtitle: 'Vocals obertes, tancades i reducció vocàlica',
        description: 'Distingeix [e]/[ɛ], [o]/[ɔ] i aprèn com "a" i "e" àtones esdevenen [ə] en català central.',
        order: 1,
        xpReward: 20,
        gemsReward: 10,
        grammarTheory: {
          id: 'gt_a1_u1_l1',
          title: 'El Sistema Vocàlic del Català Central',
          subtitle: 'Distinció de 7 sons tònics i reducció a 3 sons àtons',
          cefrLevel: 'A1',
          summary: 'En català central, les vocals tòniques són [i, e, ɛ, a, ɔ, o, u]. En posició àtona (sense accent), "a" i "e" es neutralitzen en la vocal neutra [ə], i "o" i "u" es neutralitzen en [u].',
          phoneticNote: 'La vocal neutra [ə] és el so més freqüent del català central!',
          grammarTable: {
            headers: ['Lletra', 'So Tònic', 'So Àton (Neutralització)', 'Exemple'],
            rows: [
              ['a / e', '[a] o [e]/[ɛ]', '[ə] (vocal neutra)', 'pare [ˈpa.ɾə], taula [ˈtaw.lə]'],
              ['o / u', '[o]/[ɔ] o [u]', '[u] (so u)', 'boca [ˈbo.kə], gos [ˈgɔs] -> gossos [ˈgu.zus]'],
              ['i', '[i]', '[i]', 'amic [əˈmik], vila [ˈbi.lə]'],
            ],
          },
          rules: [
            {
              title: 'Accent Obert (`) vs Accent Tancat (´)',
              explanation: 'L\'accent greu o obert (è, ò, à) indica vocal oberta. L\'accent agut o tancat (é, ó, í, ú) indica vocal tancada.',
              examples: [
                { catalan: 'cafè', english: 'coffee', highlight: 'è [ɛ] obert' },
                { catalan: 'també', english: 'also', highlight: 'é [e] tancat' },
              ],
            },
          ],
          commonMistakes: [
            {
              incorrect: 'café',
              correct: 'cafè',
              explanation: 'En català, la paraula "cafè" té so obert i porta accent greu.',
            },
          ],
          mnemonicTip: 'L\'accent obert s\'obre cap a l\'esquerra (`), com la boca oberta!',
        },
        questions: [
          {
            id: 'a1_u1_l1_q1',
            type: 'multiple-choice',
            prompt: 'Quin so fa la "e" a la paraula "cafè"?',
            options: ['[ɛ] (vocal e oberta)', '[e] (vocal e tancada)', '[ə] (vocal neutra)'],
            correctIndex: 0,
            explanation: 'L\'accent greu (`) sobre "è" indica que es pronuncia com a vocal oberta [ɛ].',
          },
          {
            id: 'a1_u1_l1_q2',
            type: 'audio-listening',
            prompt: 'Escolta i identifica la paraula amb vocal neutra:',
            audioText: 'casa',
            phoneticIPA: '[ˈka.zə]',
            englishTranslation: 'house',
            options: ['casa [ˈka.zə]', 'pi [ˈpi]', 'ull [ˈuʎ]'],
            correctIndex: 0,
          },
        ],
      },
    ],
  },

  // Unit 2: Articles definits, indefinits i contraccions
  {
    id: 'a1_unit_2',
    levelId: 'A1',
    title: 'Unitat 2: Articles i Contraccions',
    nativeTitle: 'Unitat 2: Articles (el, la, l\', els, les) i Contraccions (al, del, pel)',
    description: 'L\'ús dels articles definits, la regla bàsica de l\'apòstrof i les preposicions fusionades.',
    order: 2,
    iconName: 'book-open',
    lessons: [
      {
        id: 'a1_u2_l1',
        unitId: 'a1_unit_2',
        levelId: 'A1',
        title: 'Articles Definits i Apostrofació',
        subtitle: 'El, la, l\', els, les',
        description: 'Quan s\'apostrofa l\'article masculí i femení.',
        order: 1,
        xpReward: 20,
        gemsReward: 10,
        grammarTheory: {
          id: 'gt_a1_u2_l1',
          title: 'Els Articles i l\'Apòstrof',
          subtitle: 'Regles bàsiques d\'apostrofació',
          cefrLevel: 'A1',
          summary: 'Els articles "el" i "la" s\'apostrofen com a "l\'" davant de mot que comença per vocal o hac. Excepció: "la" NO s\'apostrofa davant de i/u àtones (la universitat, la indústria).',
          grammarTable: {
            headers: ['Gènere / Nombre', 'Consonant', 'Vocal o Hac', 'Exemple'],
            rows: [
              ['Masculí Singular', 'el noi', 'l\'home / l\'arbre', 'l\'home'],
              ['Femení Singular', 'la noia', 'l\'amiga / la universitat', 'l\'hora'],
              ['Plurals', 'els nois / les noies', 'els homes / les amigues', 'els amics'],
            ],
          },
          rules: [
            {
              title: 'Contraccions obligatòries',
              explanation: 'A + el -> al; De + el -> del; Per + el -> pel; Ca + el -> cal.',
              examples: [
                { catalan: 'Vaig al cinema.', english: 'I go to the cinema.' },
                { catalan: 'Vinc del mercat.', english: 'I come from the market.' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'a1_u2_l1_q1',
            type: 'multiple-choice',
            prompt: 'Quin article correspon a "universitat"?',
            options: ['la universitat', 'l\'universitat', 'el universitat'],
            correctIndex: 0,
            explanation: '"Universitat" comença per "u" àtona, per tant "la" no s\'apostrofa.',
          },
        ],
      },
    ],
  },

  // Unit 3: Gènere i nombre
  {
    id: 'a1_unit_3',
    levelId: 'A1',
    title: 'Unitat 3: Gènere i Nombre',
    nativeTitle: 'Unitat 3: Masculí/Femení i Plurals (-s, -es, -os, -ns)',
    description: 'Com formar el femení i els plurals regulars i irregulars dels substantius i adjectius.',
    order: 3,
    iconName: 'layers',
    lessons: [
      {
        id: 'a1_u3_l1',
        unitId: 'a1_unit_3',
        levelId: 'A1',
        title: 'La Formació del Plural',
        subtitle: '-s, -es, -os, -ns',
        description: 'Regles de pluralització en català.',
        order: 1,
        xpReward: 25,
        gemsReward: 10,
        grammarTheory: {
          id: 'gt_a1_u3_l1',
          title: 'Els Plurals en Català',
          subtitle: 'Desinències segons la terminació del singular',
          cefrLevel: 'A1',
          summary: 'La regla general afegeix -s (noi -> nois). Els mots acabats en -a àtona fan -es (casa -> cases). Els masculins acabats en consonant sibilant fan -os (gos -> gossos). Els mots aguts acabats en vocal tònica afegeixen -ns (pa -> pans).',
          rules: [
            {
              title: 'Canvis ortogràfics en el plural',
              explanation: 'c -> qu (amic -> amics, vaca -> vaques), g -> gu (aigua -> aigües), ç -> c (plaça -> places), j -> g (platja -> platges).',
              examples: [
                { catalan: 'la platja -> les platges', english: 'the beach -> the beaches' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'a1_u3_l1_q1',
            type: 'multiple-choice',
            prompt: 'Quin és el plural de "pa"?',
            options: ['pans', 'pas', 'paes', 'paos'],
            correctIndex: 0,
            explanation: 'Les paraules agudes acabades en vocal tònica recuperen la "n" etimològica en el plural: pa -> pans, mà -> mans.',
          },
        ],
      },
    ],
  },

  // Unit 4: Verbs auxiliars i bàsics de present
  {
    id: 'a1_unit_4',
    levelId: 'A1',
    title: 'Unitat 4: Verbs Essencials de Present',
    nativeTitle: 'Unitat 4: Ser, Estar, Tenir, Haver-hi i Anar',
    description: 'Els 5 verbs fonamentals de la llengua catalana en present d\'indicatiu.',
    order: 4,
    iconName: 'zap',
    lessons: [
      {
        id: 'a1_u4_l1',
        unitId: 'a1_unit_4',
        levelId: 'A1',
        title: 'Ser, Estar i Haver-hi',
        subtitle: 'Identitat, estat i existència',
        description: 'Dominar la conjugació i diferència entre ser, estar i "hi ha".',
        order: 1,
        xpReward: 25,
        gemsReward: 10,
        grammarTheory: {
          id: 'gt_a1_u4_l1',
          title: 'Els Verbs Essencials de Present',
          subtitle: 'Ser, Estar, Tenir, Haver-hi, Anar',
          cefrLevel: 'A1',
          summary: 'SER expressa identitat i qualitats permanents. ESTAR expressa estat temporal o salut. HAVER-HI expressa existència ("Hi ha un llibre"). ANAR expressa moviment.',
          grammarTable: {
            headers: ['Pronom', 'SER', 'ESTAR', 'TENIR', 'ANAR'],
            rows: [
              ['Jo', 'soc', 'estic', 'tinc', 'vaig'],
              ['Tu', 'ets', 'estàs', 'tens', 'vas'],
              ['Ell/Ella', 'és', 'està', 'té', 'va'],
              ['Nosaltres', 'som', 'estem', 'tenim', 'anem'],
              ['Vosaltres', 'sou', 'esteu', 'teniu', 'aneu'],
              ['Ells/Elles', 'són', 'estan', 'tenen', 'van'],
            ],
          },
          rules: [
            {
              title: 'Haver-hi impersonal',
              explanation: 'S\'utilitza "hi ha" tant per al singular com per al plural: "Hi ha un cotxe" / "Hi ha tres cotxes".',
              examples: [
                { catalan: 'A la plaça hi ha molta gent.', english: 'In the square there are many people.' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'a1_u4_l1_q1',
            type: 'multiple-choice',
            prompt: 'Omple el buit: "Nosaltres ____ molta gana."',
            options: ['tenim', 'som', 'estem', 'anem'],
            correctIndex: 0,
            explanation: 'En català, la gana es té (tenir gana). Nosaltres tenim.',
          },
        ],
      },
    ],
  },

  // Unit 5: Números, l'hora i calendari
  {
    id: 'a1_unit_5',
    levelId: 'A1',
    title: 'Unitat 5: Números, l\'Hora i el Temps',
    nativeTitle: 'Unitat 5: Els Nombres, el Sistema Horari de Quarts i Calendari',
    description: 'El sistema català de dir l\'hora per quarts (un quart de dues, dos quarts de tres), dies i mesos.',
    order: 5,
    iconName: 'clock',
    lessons: [
      {
        id: 'a1_u5_l1',
        unitId: 'a1_unit_5',
        levelId: 'A1',
        title: 'El Sistema Horari Català Tradicional',
        subtitle: 'L\'hora per quarts cap a l\'hora següent',
        description: 'Com funciona el sistema de quarts en català.',
        order: 1,
        xpReward: 25,
        gemsReward: 10,
        grammarTheory: {
          id: 'gt_a1_u5_l1',
          title: 'El Sistema de Quarts Horari',
          subtitle: 'Comptar els quarts cap a l\'hora vinent',
          cefrLevel: 'A1',
          summary: 'En català tradicional, l\'hora es diu comptant les quatre parts (quarts) de l\'hora QUE VE: 1:15 = "un quart de dues"; 1:30 = "dos quarts de dues"; 1:45 = "tres quarts de dues".',
          grammarTable: {
            headers: ['Hora Digital', 'Expressió Catalana Canònica'],
            rows: [
              ['02:15', 'Un quart de tres'],
              ['02:30', 'Dos quarts de tres'],
              ['02:45', 'Tres quarts de tres'],
              ['03:00', 'Les tres en punt'],
            ],
          },
          rules: [
            {
              title: 'Apostrofació davant d\'una',
              explanation: '12:15 = "Un quart d\'una" (apostrofat amb la preposició "de").',
              examples: [
                { catalan: 'Són dos quarts d\'una.', english: 'It is 12:30.' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'a1_u5_l1_q1',
            type: 'multiple-choice',
            prompt: 'Com es diu "14:30" (2:30 PM) en català tradicional?',
            options: ['Dos quarts de tres', 'Les dues i mitja', 'Tres quarts de dues'],
            correctIndex: 0,
            explanation: '2:30 indica que han passat dos quarts cap a les tres -> "dos quarts de tres".',
          },
        ],
      },
    ],
  },

  // Unit 6: Descripció de persones i família
  {
    id: 'a1_unit_6',
    levelId: 'A1',
    title: 'Unitat 6: La Família i les Persones',
    nativeTitle: 'Unitat 6: Descripció Física, Caràcter, Colors i Família',
    description: 'Vocabulari de parentiu, adjectius de caràcter i concordança.',
    order: 6,
    iconName: 'users',
    lessons: [
      {
        id: 'a1_u6_l1',
        unitId: 'a1_unit_6',
        levelId: 'A1',
        title: 'Membres de la Família i Adjectius',
        subtitle: 'Descriure persones i relacions',
        description: 'Pares, germans, avis, cosins i descripcions físiques.',
        order: 1,
        xpReward: 25,
        gemsReward: 10,
        grammarTheory: {
          id: 'gt_a1_u6_l1',
          title: 'Descripció de Persones',
          subtitle: 'Adjectius qualificatius i concordança',
          cefrLevel: 'A1',
          summary: 'Els adjectius concorden en gènere i nombre amb el substantiu: un noi alt / una noia alta / uns nois alts / unes noies altes.',
          rules: [
            {
              title: 'Adjectius invariables',
              explanation: 'Alguns adjectius tenen la mateixa forma per al masculí i femení: feliç, jove, gran, amigable.',
              examples: [
                { catalan: 'un noi jove / una noia jove', english: 'a young boy / a young girl' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'a1_u6_l1_q1',
            type: 'word-match',
            prompt: 'Emparella cada membre de la família:',
            pairs: [
              { id: 'p1', catalan: 'el pare', english: 'father' },
              { id: 'p2', catalan: 'la mare', english: 'mother' },
              { id: 'p3', catalan: 'el germà', english: 'brother' },
              { id: 'p4', catalan: 'l\'avi', english: 'grandfather' },
            ],
          },
        ],
      },
    ],
  },

  // Unit 7: La rutina diària i lleure
  {
    id: 'a1_unit_7',
    levelId: 'A1',
    title: 'Unitat 7: La Rutina Diària i el Lleure',
    nativeTitle: 'Unitat 7: Accions Quotidianes, Activitats i Temps Atmosfèric',
    description: 'Llevar-se, treballar, estudiar, fer esport i parlar del temps (fa sol, plou, fa fred).',
    order: 7,
    iconName: 'sun',
    lessons: [
      {
        id: 'a1_u7_l1',
        unitId: 'a1_unit_7',
        levelId: 'A1',
        title: 'Activitats Diàries i Clima',
        subtitle: 'Parlar del dia a dia',
        description: 'Estructures per expressar hàbits i meteorologia.',
        order: 1,
        xpReward: 25,
        gemsReward: 10,
        grammarTheory: {
          id: 'gt_a1_u7_l1',
          title: 'El Temps Atmosfèric',
          subtitle: 'Fa sol, fa fred, fa calor, plou, neva',
          cefrLevel: 'A1',
          summary: 'En català, per al temps s\'utilitza el verb FER: "Fa sol", "Fa fred", "Fa bon temps", "Fa vent". Els verbs "ploure" i "nevar" són impersonals.',
          rules: [
            {
              title: 'No confondre amb estar',
              explanation: 'Es diu "Fa sol" i no pas "*Està assolellat" en català quotidià.',
              examples: [
                { catalan: 'Avui fa molt bon dia a Barcelona.', english: 'Today the weather is very nice in Barcelona.' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'a1_u7_l1_q1',
            type: 'multiple-choice',
            prompt: 'Com es diu "It is cold today"?',
            options: ['Avui fa fred', 'Avui està fred', 'Avui té fred'],
            correctIndex: 0,
            explanation: 'En català, s\'utilitza el verb "fer" per al clima: "Fa fred".',
          },
        ],
      },
    ],
  },

  // Unit 8: El menjar, restaurant i mercat
  {
    id: 'a1_unit_8',
    levelId: 'A1',
    title: 'Unitat 8: El Menjar i el Restaurant',
    nativeTitle: 'Unitat 8: Gastronomia Catalana, Comandes i el Mercat',
    description: 'Com demanar al restaurant (primer plat, segon plat, postres), pa amb tomàquet, botifarra, crema catalana.',
    order: 8,
    iconName: 'coffee',
    lessons: [
      {
        id: 'a1_u8_l1',
        unitId: 'a1_unit_8',
        levelId: 'A1',
        title: 'Al Restaurant i al Mercat',
        subtitle: 'Demanar el compte i interactuar',
        description: 'Fórmules essencials de cortesia gastronòmica.',
        order: 1,
        xpReward: 30,
        gemsReward: 15,
        grammarTheory: {
          id: 'gt_a1_u8_l1',
          title: 'Fórmules al Restaurant',
          subtitle: 'Què prendran per dinar?',
          cefrLevel: 'A1',
          summary: 'Per demanar: "Per a mi, de primer...", "Prendré...", "Em porta el compte, si us plau?". Per expressar gustos: "M\'agrada el formatge" / "M\'agraden les pomes".',
          rules: [
            {
              title: 'Concordança de "agradar"',
              explanation: 'El verb agradar concorda amb el que agrada: "M\'agrada el pa" (singular), "M\'agraden els dolços" (plural).',
              examples: [
                { catalan: 'M\'agrada molt la cuina catalana.', english: 'I really like Catalan cuisine.' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'a1_u8_l1_q1',
            type: 'sentence-builder',
            prompt: 'Construeix la frase de cortesia: "El compte, si us plau."',
            englishTranslation: 'The bill, please.',
            targetSentence: 'El compte, si us plau.',
            tokens: ['El', 'compte,', 'si', 'us', 'plau.', 'gràcies', 'cafè'],
          },
        ],
      },
    ],
  },
];
