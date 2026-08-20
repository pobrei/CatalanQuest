import { Unit } from '../../types/curriculum';

export const unitsB1: Unit[] = [
  // Unit 17: Imperfet d'indicatiu
  {
    id: 'b1_unit_17',
    levelId: 'B1',
    title: 'Unitat 17: L\'Imperfet d\'Indicatiu',
    nativeTitle: 'Unitat 17: Descripcions i Hàbits en el Passat (-ava / -ia)',
    description: 'La morfologia regular de l\'imperfet i els verbs irregulars clau (feia, deia, queia, bevia, veia).',
    order: 1,
    iconName: 'clock',
    lessons: [
      {
        id: 'b1_u17_l1',
        unitId: 'b1_unit_17',
        levelId: 'B1',
        title: 'Morfologia i Usos de l\'Imperfet',
        subtitle: 'Parlava vs Menjava vs Feia',
        description: 'Construcció de l\'imperfet per a les 3 conjugacions.',
        order: 1,
        xpReward: 25,
        gemsReward: 10,
        grammarTheory: {
          id: 'gt_b1_u17_l1',
          title: 'L\'Imperfet d\'Indicatiu',
          subtitle: '1a conj: -ava, -aves, -ava... / 2a i 3a conj: -ia, -ies, -ia...',
          cefrLevel: 'B1',
          summary: 'L\'imperfet expressa accions habituals o estats continuats en el passat. 1a conjugació: cantava, cantaves, cantava, cantàvem, cantàveu, cantaven. 2a i 3a conjugació: perdia, sentia.',
          grammarTable: {
            headers: ['Pronom', 'Parlar (1a)', 'Perdre (2a)', 'Fer (irreg)', 'Dir (irreg)'],
            rows: [
              ['Jo', 'parlava', 'perdia', 'feia', 'deia'],
              ['Tu', 'parlaves', 'perdies', 'feies', 'deies'],
              ['Ell/Ella', 'parlava', 'perdia', 'feia', 'deia'],
              ['Nosaltres', 'parlàvem', 'perdíem', 'fèiem', 'dèiem'],
              ['Vosaltres', 'parlàveu', 'perdíeu', 'fèieu', 'dèieu'],
              ['Ells/Elles', 'parlaven', 'perdien', 'feien', 'deien'],
            ],
          },
          rules: [
            {
              title: 'Accent a la 1a i 2a persona del plural',
              explanation: 'Nosaltres i vosaltres sempre porten accent a la desinència d\'imperfet: parlàvem, parlàveu, fèiem, fèieu.',
              examples: [
                { catalan: 'Quan érem petits, vivíem a la vora del mar.', english: 'When we were little, we used to live near the sea.' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'b1_u17_l1_q1',
            type: 'multiple-choice',
            prompt: 'Quina és la 1a persona del plural d\'imperfet del verb "fer"?',
            options: ['fèiem', 'feiem', 'féiem', 'favem'],
            correctIndex: 0,
            explanation: '"Fèiem" porta accent obert (greu) sobre la primera "è" en català central.',
          },
        ],
      },
    ],
  },

  // Unit 18: Futur simple i condicional
  {
    id: 'b1_unit_18',
    levelId: 'B1',
    title: 'Unitat 18: Futur i Condicional',
    nativeTitle: 'Unitat 18: Futur Simple (-ré, -ràs) i Condicional (-ria, -ries)',
    description: 'Prediccions, plans futurs, hipòtesis i formules de cortesia.',
    order: 2,
    iconName: 'zap',
    lessons: [
      {
        id: 'b1_u18_l1',
        unitId: 'b1_unit_18',
        levelId: 'B1',
        title: 'Formació del Futur i Condicional',
        subtitle: 'Arribaré vs Arribaria',
        description: 'Tots dos temps es formen directament sobre l\'infinitiu.',
        order: 1,
        xpReward: 25,
        gemsReward: 10,
        grammarTheory: {
          id: 'gt_b1_u18_l1',
          title: 'Futur i Condicional Simple',
          subtitle: 'Infinitiu + desinències',
          cefrLevel: 'B1',
          summary: 'Futur: infinitiu + -é, -às, -à, -em, -eu, -an. Condicional: infinitiu + -ia, -ies, -ia, -íem, -íeu, -ien.',
          rules: [
            {
              title: 'Cortesia amb condicional',
              explanation: 'S\'utilitza "voldria" o "podria" per demanar quelcom amb màxima educació.',
              examples: [
                { catalan: 'Voldria un got d\'aigua fresca, si us plau.', english: 'I would like a glass of fresh water, please.' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'b1_u18_l1_q1',
            type: 'multiple-choice',
            prompt: 'Com es diu "We would travel to Menorca if possible"?',
            options: ['Viatjaríem a Menorca si fos possible', 'Viatjarem a Menorca', 'Viatjàvem a Menorca'],
            correctIndex: 0,
            explanation: 'La 1a persona del plural del condicional és "viatjaríem" (amb accent sobre la í).',
          },
        ],
      },
    ],
  },

  // Unit 19: Per vs Per a
  {
    id: 'b1_unit_19',
    levelId: 'B1',
    title: 'Unitat 19: La Distinció de "Per" i "Per a"',
    nativeTitle: 'Unitat 19: Per (Causa, Temps, Mitjà) vs Per a (Destinatari, Finalitat)',
    description: 'La regla bàsica i normativa de la distinció preposicional en català.',
    order: 3,
    iconName: 'shield',
    lessons: [
      {
        id: 'b1_u19_l1',
        unitId: 'b1_unit_19',
        levelId: 'B1',
        title: 'Regla Fonamental de Per vs Per a',
        subtitle: 'Diferenciació segons el sentit semàntic',
        description: 'Com triar sense dubtes entre "per" i "per a".',
        order: 1,
        xpReward: 30,
        gemsReward: 15,
        grammarTheory: {
          id: 'gt_b1_u19_l1',
          title: 'Distinció Normativa "Per" vs "Per a"',
          subtitle: 'Una de les regles clau del català estándar',
          cefrLevel: 'B1',
          summary: 'PER indica causa ("per mandra"), agent ("escrit per"), mitjà ("per correu") o temps aproximat ("per Nadal"). PER A indica destinatari ("un regal per a tu") o finalitat ("serveix per a cuinar").',
          grammarTable: {
            headers: ['Preposició', 'Valors Principals', 'Exemples Canònics'],
            rows: [
              ['PER', 'Causa, Agent, Mitjà, Temps difús', 'Ho faig per tu (causa) / Enviada per fax / Pel febrer'],
              ['PER A', 'Destinatari, Finalitat, Termini límit', 'Aquest regal és per a tu / Preparat per a demà'],
            ],
          },
          rules: [
            {
              title: 'Per davant d\'infinitiu',
              explanation: 'Davant d\'infinitiu, quan indica motiu o acció voluntària se sol usar "per": "Treballa dur per aprovar".',
              examples: [
                { catalan: 'Aquest paquet és per a la Maria.', english: 'This package is for Maria.' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'b1_u19_l1_q1',
            type: 'multiple-choice',
            prompt: 'Tria la preposició correcta: "Aquest ram de flors és ____ la teva mare."',
            options: ['per a', 'per', 'para'],
            correctIndex: 0,
            explanation: '"La teva mare" és el destinatari final del regal, per tant s\'usa "per a".',
          },
        ],
      },
    ],
  },

  // Unit 20: Pronoms relatius bàsics
  {
    id: 'b1_unit_20',
    levelId: 'B1',
    title: 'Unitat 20: Els Pronoms Relatius',
    nativeTitle: 'Unitat 20: Relatius Bàsics (Que, Qui, On, El qual / La qual)',
    description: 'Com enllaçar oracions de relatiu sense errors d\'antecedent.',
    order: 4,
    iconName: 'link',
    lessons: [
      {
        id: 'b1_u20_l1',
        unitId: 'b1_unit_20',
        levelId: 'B1',
        title: 'L\'ús del Relatiu "Que"',
        subtitle: 'L\'home que viu aquí',
        description: 'Subjecte i complement directe en clàusules de relatiu.',
        order: 1,
        xpReward: 25,
        gemsReward: 10,
        grammarTheory: {
          id: 'gt_b1_u20_l1',
          title: 'Els Pronoms Relatius',
          subtitle: 'Que, Qui, On',
          cefrLevel: 'B1',
          summary: '"Que" és el relatiu universal per a persones i coses sense preposició ("El llibre que llegeixo"). Amb preposició i referit a persona s\'usa "qui" ("L\'amic amb qui parlo"). Per a lloc s\'usa "on" ("La casa on visc").',
          rules: [
            {
              title: 'No afegir l\'article *el que per a persona',
              explanation: 'Es diu "L\'home que arriba" i mai "*L\'home el que arriba".',
              examples: [
                { catalan: 'El poble on vaig néixer és molt bonic.', english: 'The village where I was born is very pretty.' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'b1_u20_l1_q1',
            type: 'multiple-choice',
            prompt: 'Omple el buit: "La noia amb ____ treballo és arquitecta."',
            options: ['qui', 'que', 'el qual'],
            correctIndex: 0,
            explanation: 'Darrere de preposició ("amb") referint-se a persona, s\'utilitza el pronom relatiu "qui".',
          },
        ],
      },
    ],
  },

  // Unit 21: Combinació de dos pronoms febles
  {
    id: 'b1_unit_21',
    levelId: 'B1',
    title: 'Unitat 21: Combinació Binària de Pronoms',
    nativeTitle: 'Unitat 21: Introducció a la Doble Pronominalització (CI + CD: me\'l, l\'hi)',
    description: 'Com combinar el complement indirecte amb el complement directe en català.',
    order: 5,
    iconName: 'layers',
    lessons: [
      {
        id: 'b1_u21_l1',
        unitId: 'b1_unit_21',
        levelId: 'B1',
        title: 'Ordre CI + CD i Contraccions',
        subtitle: 'Me\'l dona, l\'hi envio',
        description: 'La regla d\'or: primer el Complement Indirecte, després el Directe.',
        order: 1,
        xpReward: 30,
        gemsReward: 15,
        grammarTheory: {
          id: 'gt_b1_u21_l1',
          title: 'Combinació de Dos Pronoms Febles',
          subtitle: 'Ordre canònic: CI + CD / Reflexiu + CI/CD',
          cefrLevel: 'B1',
          summary: 'La regla general en català és: 1. CI 2. CD. Quan "li" (CI) es combina amb "el/la/els/les" (CD), "li" es transforma en "hi": li + el -> l\'hi; li + la -> la hi; li + els -> els hi; li + les -> les hi.',
          grammarTable: {
            headers: ['Complement', 'Frase Original', 'Substitució Binària'],
            rows: [
              ['a mi + el llibre', 'Em dona el llibre', 'Me\'l dona'],
              ['a ella + el correu', 'Li envio el correu', 'L\'hi envio'],
              ['a vosaltres + la carta', 'Us llegeixo la carta', 'Us la llegeixo'],
            ],
          },
          rules: [
            {
              title: 'Transformació de LI en HI',
              explanation: 'Mai no es diu "*li\'l" o "*li la" en català estàndard central; sempre "l\'hi", "la hi", "els hi", "les hi".',
              examples: [
                { catalan: 'Vaig donar el paquet a la mare -> L\'hi vaig donar.', english: 'I gave the package to mother -> I gave it to her.' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'b1_u21_l1_q1',
            type: 'pronoun-combinator',
            prompt: 'Substitueix els complements: "Vaig donar el regal (el) al pare (li)":',
            contextSentence: 'Vaig donar el regal al pare.',
            directObject: 'el regal (el)',
            indirectObject: 'al pare (li)',
            verb: 'vaig donar',
            verbPosition: 'before',
            correctCombination: "l'hi",
            fullSolution: "L'hi vaig donar.",
            options: ["l'hi", "li'l", "se'l", "el li"],
            linguisticRule: 'La combinació de "li" (CI) + "el" (CD) produeix "l\'hi".',
          },
        ],
      },
    ],
  },

  // Unit 22: Preposicions febles i compostes
  {
    id: 'b1_unit_22',
    levelId: 'B1',
    title: 'Unitat 22: Preposicions Feble i Compostes',
    nativeTitle: 'Unitat 22: Preposicions (a, de, en, amb, cap a, fins a, des de)',
    description: 'Ús precís de preposicions simples i compostes temporals i direccionals.',
    order: 6,
    iconName: 'navigation',
    lessons: [
      {
        id: 'b1_u22_l1',
        unitId: 'b1_unit_22',
        levelId: 'B1',
        title: 'Preposicions Compostes i Direcció',
        subtitle: 'Cap a, fins a, des de',
        description: 'Expressar origen, destinació i fites temporals.',
        order: 1,
        xpReward: 25,
        gemsReward: 10,
        grammarTheory: {
          id: 'gt_b1_u22_l1',
          title: 'Preposicions de Direcció i Temps',
          subtitle: 'Cap a, fins a, des de',
          cefrLevel: 'B1',
          summary: '"Cap a" indica direcció aproximada ("Vaig cap a Girona"). "Fins a" indica límit ("Caminem fins a la platja"). "Des de" indica origen ("Treballo des de casa").',
          rules: [
            {
              title: 'La "a" de fins a',
              explanation: 'En català és obligatori dir "fins a la plaça" (i no pas "*fins la plaça").',
              examples: [
                { catalan: 'Vam anar caminant fins a l\'estació.', english: 'We walked all the way to the station.' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'b1_u22_l1_q1',
            type: 'multiple-choice',
            prompt: 'Quina frase és correcta en català?',
            options: ['Caminarem fins a la plaça.', 'Caminarem fins la plaça.', 'Caminarem a la plaça fins.'],
            correctIndex: 0,
            explanation: 'En català, la preposició composta requereix "a": "fins a la plaça".',
          },
        ],
      },
    ],
  },

  // Unit 23: El món laboral i correu formal
  {
    id: 'b1_unit_23',
    levelId: 'B1',
    title: 'Unitat 23: El Món Laboral i Correu Formal',
    nativeTitle: 'Unitat 23: Professions, Currículum, Entrevistes i Redacció d\'un Correu',
    description: 'Com escriure un correu electrònic formal (Benvolgut senyor, Atentament) i presentar l\'experiència laboral.',
    order: 7,
    iconName: 'mail',
    lessons: [
      {
        id: 'b1_u23_l1',
        unitId: 'b1_unit_23',
        levelId: 'B1',
        title: 'Redacció d\'un Correu Electrònic Formal',
        subtitle: 'Salutacions i comiats professionals',
        description: 'Normes de cortesia formal escrita en català.',
        order: 1,
        xpReward: 30,
        gemsReward: 15,
        grammarTheory: {
          id: 'gt_b1_u23_l1',
          title: 'El Correu Formal en Català',
          subtitle: 'Estructura i fórmules protocol·làries',
          cefrLevel: 'B1',
          summary: 'Salutació: "Benvolgut senyor Puig,", "Distingida senyora,". Cos: "Em poso en contacte amb vosaltres per...", "Us adjunto el meu currículum vitae". Comiat: "Cordialment,", "Atentament,".',
          rules: [
            {
              title: 'Ús de "vós" i "vostè"',
              explanation: 'En correspondència formal catalana és molt habitual l\'ús del tractament de "vós" o "vostè".',
              examples: [
                { catalan: 'Us agrairia que em confirméssiu la recepció del document.', english: 'I would appreciate it if you could confirm receipt of the document.' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'b1_u23_l1_q1',
            type: 'multiple-choice',
            prompt: 'Quina és una fórmula de comiat formal adequada?',
            options: ['Atentament,', 'Una abraçada,', 'Fins després,'],
            correctIndex: 0,
            explanation: '"Atentament," o "Cordialment," són les fórmules estàndard per concloure un correu professional formal.',
          },
        ],
      },
    ],
  },

  // Unit 24: Habitatge i llar
  {
    id: 'b1_unit_24',
    levelId: 'B1',
    title: 'Unitat 24: L\'Habitatge i el Lloguer',
    nativeTitle: 'Unitat 24: Descripció del Pis, Reparacions, Contractes i Mobles',
    description: 'Parlar de les habitacions, electrodomèstics, incidències a la llar i contractes de lloguer.',
    order: 8,
    iconName: 'home',
    lessons: [
      {
        id: 'b1_u24_l1',
        unitId: 'b1_unit_24',
        levelId: 'B1',
        title: 'Cercar Pis i Resoldre Incidències',
        subtitle: 'Lloguer, comunitat i instal·lacions',
        description: 'Vocabulari de la vivenda i gestió de reparacions.',
        order: 1,
        xpReward: 30,
        gemsReward: 15,
        grammarTheory: {
          id: 'gt_b1_u24_l1',
          title: 'L\'Habitatge i el Contracte de Lloguer',
          subtitle: 'Vocabulari immobiliari',
          cefrLevel: 'B1',
          summary: '"Pis de tres habitacions", "menjador lluminós", "cuina equipada", "fiança de dos mesos", "s\'ha espatllat la rentadora".',
          rules: [
            {
              title: 'Espatllar-se vs avariar-se',
              explanation: 'Els electrodomèstics o aparells s\'espatllen en català comú.',
              examples: [
                { catalan: 'S\'ha espatllat la caldera de l\'aigua calenta.', english: 'The hot water boiler has broken down.' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'b1_u24_l1_q1',
            type: 'sentence-builder',
            prompt: 'Construeix la frase: "Busco un pis de lloguer amb balcó."',
            englishTranslation: 'I am looking for a rental flat with a balcony.',
            targetSentence: 'Busco un pis de lloguer amb balcó.',
            tokens: ['Busco', 'un', 'pis', 'de', 'lloguer', 'amb', 'balcó.', 'casa', 'mar'],
          },
        ],
      },
    ],
  },
];
