import { Unit } from '../../types/curriculum';

export const unitsC1: Unit[] = [
  // Unit 33: Regles completes d'apostrofació
  {
    id: 'c1_unit_33',
    levelId: 'C1',
    title: 'Unitat 33: Apostrofació Superior i Excepcions',
    nativeTitle: 'Unitat 33: Excepcions de l\'Apòstrof (La una, la ira, la universitat, l\'Índia)',
    description: 'Tots els casos especials i excepcions de l\'apòstrof segons la normativa de l\'IEC.',
    order: 1,
    iconName: 'shield',
    lessons: [
      {
        id: 'c1_u33_l1',
        unitId: 'c1_unit_33',
        levelId: 'C1',
        title: 'Excepcions de l\'Article Femení "La"',
        subtitle: 'La universitat, la ira, la una',
        description: 'Distingir quan "la" no s\'apostrofa davant de i/u àtones o mots monosíl·labs.',
        order: 1,
        xpReward: 35,
        gemsReward: 20,
        grammarTheory: {
          id: 'gt_c1_u33_l1',
          title: 'Excepcions d\'Apostrofació de l\'Article Femení',
          subtitle: 'La normativa completa de l\'IEC',
          cefrLevel: 'C1',
          summary: 'L\'article femení "la" NO s\'apostrofa: 1. Davant de i/u (o hi/hu) ÀTONES: la universitat, la indústria, la humanitat (però sí tòniques: l\'illa, l\'única). 2. Davant de la paraula "una" indicant l\'hora: "la una del migdia". 3. Davant de certs noms femenins que comencen per "i" vocàlica com "la ira". 4. Davant del prefix de negació "a-": "la asimetria".',
          rules: [
            {
              title: 'L\'apòstrof de la preposició "de"',
              explanation: 'La preposició "de" s\'apostrofa sempre com a "d\'" davant de qualsevol vocal, incloent i/u àtones: "d\'universitat", "d\'hora".',
              examples: [
                { catalan: 'Va anar a la universitat d\'Oxford.', english: 'He went to the University of Oxford.' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'c1_u33_l1_q1',
            type: 'multiple-choice',
            prompt: 'Quina combinació és correcta segons la normativa?',
            options: ['la indústria / d\'indústria', 'l\'indústria / de indústria', 'la indústria / de indústria'],
            correctIndex: 0,
            explanation: '"Indústria" comença per "i" àtona: l\'article femení no s\'apostrofa ("la indústria"), però la preposició "de" sí ("d\'indústria").',
          },
        ],
      },
    ],
  },

  // Unit 34: L'ús del guionet
  {
    id: 'c1_unit_34',
    levelId: 'C1',
    title: 'Unitat 34: L\'Ús Normatiu del Guionet',
    nativeTitle: 'Unitat 34: El Guionet: Prefixos, Compostos, Numerals (D-U-C) i Pronoms',
    description: 'La regla D-U-C dels nombres (vint-i-quatre), compostos repetitius i prefixos.',
    order: 2,
    iconName: 'minus',
    lessons: [
      {
        id: 'c1_u34_l1',
        unitId: 'c1_unit_34',
        levelId: 'C1',
        title: 'La Regla D-U-C i Mots Compostos',
        subtitle: 'Desena-Unitat-Centena',
        description: 'On es col·loca el guionet en els numerals i paraules compostes.',
        order: 1,
        xpReward: 35,
        gemsReward: 20,
        grammarTheory: {
          id: 'gt_c1_u34_l1',
          title: 'El Guionet en Català',
          subtitle: 'La regla D-U-C: Desena-Unitat i Unitat-Centena',
          cefrLevel: 'C1',
          summary: '1. Numerals: Guionet entre Desena i Unitat (trenta-cinc, vint-i-dos) i entre Unitat i Centena (dos-cents, sis-centes). 2. Compostos amb punt cardinal: nord-americà, sud-est. 3. Repeticions: xino-xano, gara-gara.',
          rules: [
            {
              title: 'Prefixos sense guionet',
              explanation: 'Els prefixos s\'escriuen soldats per norma general: "extraordinari", "antifeixista", "sociolingüística".',
              examples: [
                { catalan: 'Té quaranta-dos anys i viu al sud-oest.', english: 'He is forty-two years old and lives in the southwest.' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'c1_u34_l1_q1',
            type: 'multiple-choice',
            prompt: 'Com s\'escriu el número 345 segons la regla D-U-C?',
            options: ['tres-cents quaranta-cinc', 'tres cents quaranta cinc', 'tres-cents-quaranta-cinc'],
            correctIndex: 0,
            explanation: 'Guionet entre Unitat i Centena (tres-cents) i entre Desena i Unitat (quaranta-cinc).',
          },
        ],
      },
    ],
  },

  // Unit 35: Semàntica fina i quantificadors
  {
    id: 'c1_unit_35',
    levelId: 'C1',
    title: 'Unitat 35: Quantificadors i Semàntica Fina',
    nativeTitle: 'Unitat 35: Gaire / Molt, Res / Gens, Ningú / Cap, Enlloc',
    description: 'L\'ús precís dels indefinits i quantificadors en contextos afirmatius, negatius i interrogatius.',
    order: 3,
    iconName: 'help-circle',
    lessons: [
      {
        id: 'c1_u35_l1',
        unitId: 'c1_unit_35',
        levelId: 'C1',
        title: 'Gaire vs Molt i Gens vs Res',
        subtitle: 'No hi ha gaire pa vs No és gens fàcil',
        description: 'La distribució contextual dels quantificadors en català.',
        order: 1,
        xpReward: 35,
        gemsReward: 20,
        grammarTheory: {
          id: 'gt_c1_u35_l1',
          title: 'Distribució de Gaire/Molt i Gens/Res',
          subtitle: 'Una de les marques de genuïnitat del C1',
          cefrLevel: 'C1',
          summary: 'GAIRE s\'utilitza en oracions negatives, interrogatives o condicionals ("No tinc gaire son"). MOLT s\'usa en afirmatives ("Tinc molta son"). GENS quantifica adjectius, adverbis o substantius no comptables ("No és gens car", "No té gens de vergonya"). RES és pronom neutre ("No he comprat res").',
          rules: [
            {
              title: 'No fer servir *molt en negatives simples',
              explanation: 'En català genuí es prefereix "No hi ha gaire gent" abans que "No hi ha molta gent".',
              examples: [
                { catalan: 'Aquest exercici no és gens complicat.', english: 'This exercise is not at all complicated.' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'c1_u35_l1_q1',
            type: 'multiple-choice',
            prompt: 'Completa en català genuí: "No tenim ____ diners per a comprar el pis."',
            options: ['gaire', 'molt', 'poc'],
            correctIndex: 0,
            explanation: 'En contextos negatius, l\'estàndard genuí fa servir "gaire": "No tenim gaire diners".',
          },
        ],
      },
    ],
  },

  // Unit 36: Condicionals complexes
  {
    id: 'c1_unit_36',
    levelId: 'C1',
    title: 'Unitat 36: Oracions Condicionals Complexes',
    nativeTitle: 'Unitat 36: Condicionals Reals, Potencials i Irreals (Si hagués sabut...)',
    description: 'La concordança del plusquamperfet de subjuntiu amb el condicional compost (hagués cantat / hauria cantat).',
    order: 4,
    iconName: 'git-merge',
    lessons: [
      {
        id: 'c1_u36_l1',
        unitId: 'c1_unit_36',
        levelId: 'C1',
        title: 'Condicionals Irreals de Passat',
        subtitle: 'Si hagués tingut temps, hauria vingut',
        description: 'La subordinació condicional en el passat.',
        order: 1,
        xpReward: 40,
        gemsReward: 20,
        grammarTheory: {
          id: 'gt_c1_u36_l1',
          title: 'Condicionals Irreals de Passat',
          subtitle: 'Si + Plusquamperfet Subjuntiu, Condicional Compost',
          cefrLevel: 'C1',
          summary: 'Pròtasi: "Si hagués / hagués tingut...". Apòdosi: "Hauria / hauria comprat...". Mai no s\'admet el condicional després de la conjunció "si" condicional (*Si tindria diners...).',
          rules: [
            {
              title: 'Prohibició del condicional en la pròtasi',
              explanation: 'És un calc incorrecte dir "*Si hauria vingut"; cal dir "Si hagués vingut".',
              examples: [
                { catalan: 'Si haguéssim sortit abans, no hauríem perdut el tren.', english: 'If we had left earlier, we would not have missed the train.' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'c1_u36_l1_q1',
            type: 'multiple-choice',
            prompt: 'Quina opció és normativament correcta?',
            options: ['Si hagués plogut, no hauríem sortit.', 'Si hauria plogut, no sortíem.', 'Si plogués ahir, no hauríem anat.'],
            correctIndex: 0,
            explanation: 'La correlació correcta és: Si hagués plogut (subjuntiu), no hauríem sortit (condicional).',
          },
        ],
      },
    ],
  },

  // Unit 37: Pronoms febles avançats (CRV, CPred, Atribut)
  {
    id: 'c1_unit_37',
    levelId: 'C1',
    title: 'Unitat 37: Pronoms Febles Sintàctics Avançats',
    nativeTitle: 'Unitat 37: Pronominalització de CRV, Complement Predicatiu i Atribut',
    description: 'Substitució de Complements de Règim Verbal (en / hi), Predicatius (hi) i Atributs neutres (ho).',
    order: 5,
    iconName: 'layers',
    lessons: [
      {
        id: 'c1_u37_l1',
        unitId: 'c1_unit_37',
        levelId: 'C1',
        title: 'El Complement de Règim Verbal i Predicatiu',
        subtitle: 'Pensar en (hi), parlar de (en), arribar cansat (hi)',
        description: 'Identificar la preposició regida pel verb.',
        order: 1,
        xpReward: 40,
        gemsReward: 20,
        grammarTheory: {
          id: 'gt_c1_u37_l1',
          title: 'Pronoms per a CRV i Predicatiu',
          subtitle: 'EN per a règim amb "de" / HI per a règim amb altres preposicions',
          cefrLevel: 'C1',
          summary: '1. CRV amb "de" (parlar de, adonar-se de) -> EN ("Me n\'adono"). 2. CRV amb "a, en, amb, per" (pensar en, acostumar-se a, confiar en) -> HI ("Hi penso", "Hi confio"). 3. Complement Predicatiu -> HI ("El noi camina coix -> El noi hi camina").',
          rules: [
            {
              title: 'Substitució de l\'Atribut',
              explanation: 'Atribut indefinit o adjectiu -> HO ("És metge? — Sí, ho és"). Atribut definit -> EL, LA, ELS, LES ("És la directora? — Sí, la és").',
              examples: [
                { catalan: '— Penses en el futur? — Sí, hi penso sovint.', english: '— Do you think about the future? — Yes, I think about it often.' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'c1_u37_l1_q1',
            type: 'multiple-choice',
            prompt: 'Pronominalitza: "Ell s\'ha acostumat al nou horari (CRV introduït per \'a\')":',
            options: ['S\'hi ha acostumat.', 'Se n\'ha acostumat.', 'S\'ho ha acostumat.'],
            correctIndex: 0,
            explanation: 'El verb "acostumar-se a" regeix la preposició "a", substituïda pel pronom "hi".',
          },
        ],
      },
    ],
  },

  // Unit 38: Relatius compostos i preposicionals
  {
    id: 'c1_unit_38',
    levelId: 'C1',
    title: 'Unitat 38: Pronoms Relatius Compostos',
    nativeTitle: 'Unitat 38: Relatius Preposicionals (El qual, la qual, amb què, de qui)',
    description: 'Ús normatiu de "què" i "el qual / la qual" darrere de preposicions àtones i tòniques.',
    order: 6,
    iconName: 'link-2',
    lessons: [
      {
        id: 'c1_u38_l1',
        unitId: 'c1_unit_38',
        levelId: 'C1',
        title: 'Relatius amb Preposició',
        subtitle: 'La raó per la qual vs El tema sobre què',
        description: 'La selecció precisa del relatiu compost segons la preposició.',
        order: 1,
        xpReward: 35,
        gemsReward: 20,
        grammarTheory: {
          id: 'gt_c1_u38_l1',
          title: 'Els Relatius Preposicionals',
          subtitle: 'Què / Qui / El qual',
          cefrLevel: 'C1',
          summary: 'Darrere de preposició feble (a, de, en, amb), per a coses s\'utilitza "què" ("El bolígraf amb què escric"). Darrere de preposició composta o tònica (contra, segons, durant, per mitjà de) és obligatori "el qual, la qual, els quals, les quals".',
          rules: [
            {
              title: 'No confondre *lo qual amb el qual',
              explanation: 'La forma "*lo qual" és un calc no admès; cal fer servir "cosa que" o "fet que".',
              examples: [
                { catalan: 'Va aprovar l\'examen, cosa que va alegrar tothom.', english: 'He passed the exam, which made everyone happy.' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'c1_u38_l1_q1',
            type: 'multiple-choice',
            prompt: 'Omple el buit: "La llei segons ____ es va prendre la decisió..."',
            options: ['la qual', 'què', 'qui'],
            correctIndex: 0,
            explanation: 'Darrere d\'una preposició tònica ("segons") cal usar la forma composta "la qual".',
          },
        ],
      },
    ],
  },

  // Unit 39: Depuració d'interferències i barbarismes
  {
    id: 'c1_unit_39',
    levelId: 'C1',
    title: 'Unitat 39: Depuració d\'Interferències',
    nativeTitle: 'Unitat 39: Barbarismes Lèxics, Calcs Sintàctics i Falsos Amics C1',
    description: 'Identificar i substituir calcs del castellà (*adelantar -> avançar, *tamany -> mida, *barco -> vaixell, *despedir -> acomiadar).',
    order: 7,
    iconName: 'alert-triangle',
    lessons: [
      {
        id: 'c1_u39_l1',
        unitId: 'c1_unit_39',
        levelId: 'C1',
        title: 'Correcció de Barbarismes Freqüents',
        subtitle: 'Lèxic genuí davant del calc',
        description: 'Paraules genuïnes catalanes de màxima freqüència a les proves oficials.',
        order: 1,
        xpReward: 40,
        gemsReward: 20,
        grammarTheory: {
          id: 'gt_c1_u39_l1',
          title: 'Barbarismes i Lèxic Genuí',
          subtitle: 'Taula de correspondències normatives',
          cefrLevel: 'C1',
          summary: '*Tamany -> Mida/Grandària; *Agotat -> Esgotat; *Adelantar -> Avançar; *Enterar-se -> Assabentar-se; *Búsqueda -> Cerca / Recerca; *Medir -> Mesurar / Fer; *Despedir -> Acomiadar.',
          rules: [
            {
              title: 'Calcs de règim verbal',
              explanation: 'Es diu "olorar a" -> "fer olor de"; "saber a" -> "tenir gust de / tenir gust a".',
              examples: [
                { catalan: 'Aquesta flor fa molt bona olor.', english: 'This flower smells very good.' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'c1_u39_l1_q1',
            type: 'error-corrector',
            prompt: 'Troba la forma catalana correcta per a "*tamany":',
            sentence: 'Aquestes sabates no són del meu *tamany.',
            errorSegment: '*tamany',
            correctReplacement: 'mida',
            options: ['mida', 'número', 'grandària'],
            ruleExplanation: 'En català, per a peces de roba o dimensions generals s\'usa "mida" i mai "*tamany".',
            cefrFocus: 'BARBARISMES',
          },
        ],
      },
    ],
  },

  // Unit 40: Redacció d'assaigs i cartes formals
  {
    id: 'c1_unit_40',
    levelId: 'C1',
    title: 'Unitat 40: Redacció d\'Assaigs i Textos d\'Opinió',
    nativeTitle: 'Unitat 40: Textos Argumentatius, Articles d\'Opinió i Assaig C1',
    description: 'Estructuració formal: introducció, tesi, arguments a favor/en contra, contraargumentació i conclusió.',
    order: 8,
    iconName: 'file-text',
    lessons: [
      {
        id: 'c1_u40_l1',
        unitId: 'c1_unit_40',
        levelId: 'C1',
        title: 'Estructura de l\'Article d\'Opinió',
        subtitle: 'Rigor acadèmic i recursos retòrics',
        description: 'Pautes d\'escriptura d\'alt nivell per a exàmens oficials C1.',
        order: 1,
        xpReward: 40,
        gemsReward: 20,
        grammarTheory: {
          id: 'gt_c1_u40_l1',
          title: 'El Text Argumentatiu de Nivell C1',
          subtitle: 'Cohesió, coherència i variació lèxica',
          cefrLevel: 'C1',
          summary: '1. Introducció: plantejament del tema i tesi. 2. Desenvolupament: argumentació sòlida recolzada en dades o exemples. 3. Conclusió: síntesi i proposta de futur. Evitar repeticions lèxiques mitjançant hiperònims i sinònims rics.',
          rules: [
            {
              title: 'Manteniment del registre formal',
              explanation: 'Mantenir un to objectiu i impersonal mitjançant passives reflexes ("cal considerar", "es pot afirmar").',
              examples: [
                { catalan: 'Cal considerar les implicacions ètiques d\'aquesta decisió.', english: 'The ethical implications of this decision must be considered.' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'c1_u40_l1_q1',
            type: 'sentence-builder',
            prompt: 'Construeix la tesi argumentativa formal:',
            englishTranslation: 'It is necessary to promote sustainable development in cities.',
            targetSentence: 'Cal promoure el desenvolupament sostenible a les ciutats.',
            tokens: ['Cal', 'promoure', 'el', 'desenvolupament', 'sostenible', 'a', 'les', 'ciutats.', 'fer', 'molt'],
          },
        ],
      },
    ],
  },
];
