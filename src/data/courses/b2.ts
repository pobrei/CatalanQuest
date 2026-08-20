import { Unit } from '../../types/curriculum';

export const unitsB2: Unit[] = [
  // Unit 25: Present de subjuntiu
  {
    id: 'b2_unit_25',
    levelId: 'B2',
    title: 'Unitat 25: El Present de Subjuntiu',
    nativeTitle: 'Unitat 25: Morfologia del Subjuntiu (Parli, perdi, dormi)',
    description: 'La formació regular creuada de vocals i les formes irregulars clau (sigui, tingui, sàpiga, vegi, vingui).',
    order: 1,
    iconName: 'zap',
    lessons: [
      {
        id: 'b2_u25_l1',
        unitId: 'b2_unit_25',
        levelId: 'B2',
        title: 'Morfologia del Present de Subjuntiu',
        subtitle: 'Canvi vocàlic: 1a conj -> -i / 2a i 3a conj -> -a',
        description: 'La 1a conjugació pren -i (parli), la 2a i 3a prenen -a (perdi, dormi).',
        order: 1,
        xpReward: 30,
        gemsReward: 15,
        grammarTheory: {
          id: 'gt_b2_u25_l1',
          title: 'El Present de Subjuntiu',
          subtitle: 'Vocal temàtica creuada',
          cefrLevel: 'B2',
          summary: '1a conj (-ar): parli, parlis, parli, parlem, parleu, parlin. 2a conj (-re/-er): perdi, perdis, perdi, perdem, perdeu, perdin. 3a conj (-ir): dormi, dormis, dormi, dormim, dormiu, dormin (o incoatius: serveixi).',
          grammarTable: {
            headers: ['Pronom', 'Parlar', 'Perdre', 'Tenir (irreg)', 'Ser (irreg)'],
            rows: [
              ['Jo', 'parli', 'perdi', 'tingui', 'sigui'],
              ['Tu', 'parlis', 'perdis', 'tinguis', 'siguis'],
              ['Ell/Ella', 'parli', 'perdi', 'tingui', 'sigui'],
              ['Nosaltres', 'parlem', 'perdem', 'tinguem', 'siguem'],
              ['Vosaltres', 'parleu', 'perdeu', 'tingueu', 'sigueu'],
              ['Ells/Elles', 'parlin', 'perdin', 'tinguin', 'siguin'],
            ],
          },
          rules: [
            {
              title: 'Verbs velaritzats',
              explanation: 'Els verbs que fan la 1a persona en -c (tinc, vinc, conec) prenen -gui al subjuntiu: tingui, vingui, conegui.',
              examples: [
                { catalan: 'Vull que vinguis a la festa.', english: 'I want you to come to the party.' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'b2_u25_l1_q1',
            type: 'multiple-choice',
            prompt: 'Quina és la forma de present de subjuntiu de "tenir" per a "tu"?',
            options: ['tinguis', 'tenguis', 'tenis', 'tingues'],
            correctIndex: 0,
            explanation: 'El verb "tenir" fa "tingui, tinguis, tingui, tinguem, tingueu, tinguin".',
          },
        ],
      },
    ],
  },

  // Unit 26: Triggers del subjuntiu
  {
    id: 'b2_unit_26',
    levelId: 'B2',
    title: 'Unitat 26: Desencadenants del Subjuntiu',
    nativeTitle: 'Unitat 26: Expressió de Voluntat, Dubte, Emoció i Finalitat',
    description: 'Quan és obligatori utilitzar el mode subjuntiu en oracions subordinades.',
    order: 2,
    iconName: 'sparkles',
    lessons: [
      {
        id: 'b2_u26_l1',
        unitId: 'b2_unit_26',
        levelId: 'B2',
        title: 'Estructures que Regeixen Subjuntiu',
        subtitle: 'Vull que, dubto que, em sap greu que, perquè...',
        description: 'Els condicionants semàntics de la subordinació.',
        order: 1,
        xpReward: 30,
        gemsReward: 15,
        grammarTheory: {
          id: 'gt_b2_u26_l1',
          title: 'Els "Triggers" del Subjuntiu',
          subtitle: 'Quan cal el subjuntiu de manera obligatòria',
          cefrLevel: 'B2',
          summary: '1. Desig/Voluntat: "Vull que...", "Desitjo que...". 2. Dubte/Negació: "Dubto que...", "No crec que...". 3. Sentiment/Emoció: "M\'agrada que...", "Em sap greu que...". 4. Finalitat: "Perquè..." / "A fi que...".',
          rules: [
            {
              title: 'Crec que (indicatiu) vs No crec que (subjuntiu)',
              explanation: 'Afirmatiu: "Crec que vindrà" (indicatiu). Negatiu: "No crec que vingui" (subjuntiu).',
              examples: [
                { catalan: 'No crec que plogui demà a la tarda.', english: 'I do not think it will rain tomorrow afternoon.' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'b2_u26_l1_q1',
            type: 'multiple-choice',
            prompt: 'Tria la forma correcta: "Dubto que ells ____ la resposta."',
            options: ['sàpiguen', 'saben', 'sabran'],
            correctIndex: 0,
            explanation: '"Dubtar que" expressa incertesa i exigeix el mode subjuntiu: "sàpiguen".',
          },
        ],
      },
    ],
  },

  // Unit 27: Imperfet de subjuntiu i concordança
  {
    id: 'b2_unit_27',
    levelId: 'B2',
    title: 'Unitat 27: L\'Imperfet de Subjuntiu',
    nativeTitle: 'Unitat 27: Condicionals i Concordança Temporal (-és, -essis / -ís, -issis)',
    description: 'Les desinències amb accent circumflex/agut (-és, -éssim, -ís, -íssim) i la concordança de temps.',
    order: 3,
    iconName: 'git-commit',
    lessons: [
      {
        id: 'b2_u27_l1',
        unitId: 'b2_unit_27',
        levelId: 'B2',
        title: 'Morfologia de l\'Imperfet de Subjuntiu',
        subtitle: 'Si tingués diners, viatjaria',
        description: 'Oracions condicionals hipotètiques.',
        order: 1,
        xpReward: 35,
        gemsReward: 15,
        grammarTheory: {
          id: 'gt_b2_u27_l1',
          title: 'L\'Imperfet de Subjuntiu',
          subtitle: 'Morfologia amb doble essa (-ss-)',
          cefrLevel: 'B2',
          summary: '1a conj: cantés, cantessis, cantés, cantéssim, cantéssiu, cantessin. 2a conj: perdés, perdessis, perdés, perdéssim, perdéssiu, perdessin. 3a conj: dormís, dormissis, dormís, dormíssim, dormíssiu, dormissin.',
          rules: [
            {
              title: 'Estructura condicional clàssica',
              explanation: 'Si + Imperfet de subjuntiu, Condicional simple: "Si fos ric, compraria una casa".',
              examples: [
                { catalan: 'Si pogués, vindria amb vosaltres.', english: 'If I could, I would come with you.' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'b2_u27_l1_q1',
            type: 'multiple-choice',
            prompt: 'Omple el buit: "Si nosaltres ____ temps, faríem una excursió."',
            options: ['tinguéssim', 'tinguem', 'tindríem'],
            correctIndex: 0,
            explanation: 'Després de "si" condicional hipotètic cal l\'imperfet de subjuntiu: "tinguéssim".',
          },
        ],
      },
    ],
  },

  // Unit 28: Taula completa de pronoms combinats
  {
    id: 'b2_unit_28',
    levelId: 'B2',
    title: 'Unitat 28: Combinacions Binàries Avançades',
    nativeTitle: 'Unitat 28: Ordre, Apostrofació i Guionets (me\'l, te\'ls, se\'ns, la hi, els la)',
    description: 'La matriu completa de combinació de pronoms en posició proclítica i enclítica.',
    order: 4,
    iconName: 'layers',
    lessons: [
      {
        id: 'b2_u28_l1',
        unitId: 'b2_unit_28',
        levelId: 'B2',
        title: 'Dominar la Matriu de Pronoms Febles',
        subtitle: 'Regles d\'apostrofació a la dreta o esquerra',
        description: 'L\'apòstrof es col·loca al més a la dreta possible (te\'l, me\'n, l\'hi).',
        order: 1,
        xpReward: 35,
        gemsReward: 20,
        grammarTheory: {
          id: 'gt_b2_u28_l1',
          title: 'Apostrofació de Dos Pronoms',
          subtitle: 'La regla de la màxima dreta',
          cefrLevel: 'B2',
          summary: 'Quan es combinen dos pronoms que es poden apostrofar, l\'apòstrof es posa tan a la DRETA com sigui possible: te + el -> te\'l; em + en -> me\'n; es + el -> se\'l; li + el -> l\'hi.',
          rules: [
            {
              title: 'Els enclítics amb imperatiu/infinitiu',
              explanation: 'Darrere del verb s\'uneixen amb guionet: "porta-me\'l", "deixa\'ns-el", "digue\'ls-ho".',
              examples: [
                { catalan: 'Volia dir-vos-ho ahir mateix.', english: 'I wanted to tell it to you yesterday.' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'b2_u28_l1_q1',
            type: 'pronoun-combinator',
            prompt: 'Pronominalitza: "Porta les claus (les) a ella (li)":',
            contextSentence: 'Porta les claus a la Laura.',
            directObject: 'les claus (les)',
            indirectObject: 'a la Laura (li)',
            verb: 'porta',
            verbPosition: 'after',
            correctCombination: 'les-hi',
            fullSolution: 'Porta-les-hi',
            options: ['les-hi', 'li-les', 'les-en', 'se-les'],
            linguisticRule: 'Darrere imperatiu, "li + les" esdevé "-les-hi".',
          },
        ],
      },
    ],
  },

  // Unit 29: Connectors oracionals
  {
    id: 'b2_unit_29',
    levelId: 'B2',
    title: 'Unitat 29: Connectors i Marcadors Textuals',
    nativeTitle: 'Unitat 29: Cohesió Textual (Tanmateix, malgrat que, atès que, per tant)',
    description: 'Enriquir l\'argumentació escrita amb connectors adversatius, causals, consecutius i concessius.',
    order: 5,
    iconName: 'link',
    lessons: [
      {
        id: 'b2_u29_l1',
        unitId: 'b2_unit_29',
        levelId: 'B2',
        title: 'Connectors d\'Argumentació',
        subtitle: 'Estructurar idees amb fluïdesa acadèmica',
        description: 'Adversatius: tanmateix, no obstant això. Concessius: malgrat que, tot i que.',
        order: 1,
        xpReward: 30,
        gemsReward: 15,
        grammarTheory: {
          id: 'gt_b2_u29_l1',
          title: 'Els Connectors Textuals',
          subtitle: 'Puntuació i precisió semàntica',
          cefrLevel: 'B2',
          summary: 'Adversatius: "tanmateix" (nevertheless), "tanmateix, cal recordar que...". Causals: "atès que" (given that), "ja que" (since). Consecutius: "per tant" (therefore), "en conseqüència".',
          rules: [
            {
              title: 'No confondre tanmateix amb tambe',
              explanation: '"Tanmateix" NO significa "també"; significa "no obstant això" o "amb tot".',
              examples: [
                { catalan: 'L\'informe és complet; tanmateix, falten dades recents.', english: 'The report is complete; however, recent data is missing.' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'b2_u29_l1_q1',
            type: 'multiple-choice',
            prompt: 'Quin connector és sinònim de "no obstant això"?',
            options: ['Tanmateix', 'Per tant', 'Atès que'],
            correctIndex: 0,
            explanation: '"Tanmateix" és un connector adversatiu que equival a "malgrat això" o "no obstant això".',
          },
        ],
      },
    ],
  },

  // Unit 30: El passat compost i plusquamperfet
  {
    id: 'b2_unit_30',
    levelId: 'B2',
    title: 'Unitat 30: Temps Compostos i Participis',
    nativeTitle: 'Unitat 30: Passat Compost (He cantat) i Plusquamperfet (Havia cantat)',
    description: 'L\'auxiliar HAVER i els participis passats irregulars (ofert, clos, atès, resolt, tret).',
    order: 6,
    iconName: 'check-circle',
    lessons: [
      {
        id: 'b2_u30_l1',
        unitId: 'b2_unit_30',
        levelId: 'B2',
        title: 'Participis Irregulars Catalans',
        subtitle: 'Ofert, clos, resolt, tret, vist',
        description: 'Els participis de la 2a i 3a conjugació.',
        order: 1,
        xpReward: 30,
        gemsReward: 15,
        grammarTheory: {
          id: 'gt_b2_u30_l1',
          title: 'Participis Passats Irregulars',
          subtitle: 'Models en -t, -s i -lt',
          cefrLevel: 'B2',
          summary: 'Obrir -> obert, oferir -> ofert, resoldre -> resolt, cloure -> clos, treure -> tret, escriure -> escrit, veure -> vist, viure -> viscut.',
          rules: [
            {
              title: 'Concordança del participi amb el pronom feble',
              explanation: 'Amb pronoms de CD de 3a persona (el, la, els, les), el participi pot concordar en femení o plural: "Les claus, les has vistes?".',
              examples: [
                { catalan: 'Hem resolt el problema tècnic.', english: 'We have solved the technical problem.' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'b2_u30_l1_q1',
            type: 'multiple-choice',
            prompt: 'Quin és el participi del verb "resoldre"?',
            options: ['resolt', 'resolgut', 'resolit'],
            correctIndex: 0,
            explanation: 'El participi normatiu de "resoldre" és "resolt".',
          },
        ],
      },
    ],
  },

  // Unit 31: Discurs indirecte
  {
    id: 'b2_unit_31',
    levelId: 'B2',
    title: 'Unitat 31: El Discurs Indirecte',
    nativeTitle: 'Unitat 31: Canvis Temporals, Pronoms i Deíctics en Estil Indirecte',
    description: 'Transformar declaracions directes a indirectes: canvis de present a imperfet, futur a condicional, aquí a allà.',
    order: 7,
    iconName: 'message-square',
    lessons: [
      {
        id: 'b2_u31_l1',
        unitId: 'b2_unit_31',
        levelId: 'B2',
        title: 'L\'Estil Indirecte en Català',
        subtitle: 'Va dir que vindria demà',
        description: 'Correlació de temps verbals i deíctics espaciotemporals.',
        order: 1,
        xpReward: 30,
        gemsReward: 15,
        grammarTheory: {
          id: 'gt_b2_u31_l1',
          title: 'L\'Estil Indirecte',
          subtitle: 'Canvis quan el verb introductor és en passat',
          cefrLevel: 'B2',
          summary: 'Present -> Imperfet ("Estic cansat" -> Va dir que estava cansat). Futur -> Condicional ("Arribaré demà" -> Va dir que arribaria l\'endemà). Imperatiu -> Subjuntiu ("Vine!" -> Va demanar que vingués).',
          rules: [
            {
              title: 'Canvis deíctics',
              explanation: 'Avui -> aquell dia; ahir -> el dia abans; demà -> l\'endemà; aquí -> allà.',
              examples: [
                { catalan: 'En Marc va assegurar que ens ajudaria l\'endemà.', english: 'Marc assured that he would help us the following day.' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'b2_u31_l1_q1',
            type: 'multiple-choice',
            prompt: 'Transforma a estil indirecte passat: "Ell diu: \'Vindré demà\'"',
            options: ['Va dir que vindria l\'endemà', 'Va dir que vindrà demà', 'Va dir que venia avui'],
            correctIndex: 0,
            explanation: 'El futur "vindré" passa a condicional "vindria" i "demà" passa a "l\'endemà".',
          },
        ],
      },
    ],
  },

  // Unit 32: Mitjans, tecnologia i societat
  {
    id: 'b2_unit_32',
    levelId: 'B2',
    title: 'Unitat 32: Tecnologia i Debat Social',
    nativeTitle: 'Unitat 32: Mitjans de Comunicació, Xarxes Socials i Opinió Ciutadana',
    description: 'Vocabulari tecnològic (descarregar, penjar, privadesa, intel·ligència artificial) i debats públics.',
    order: 8,
    iconName: 'globe',
    lessons: [
      {
        id: 'b2_u32_l1',
        unitId: 'b2_unit_32',
        levelId: 'B2',
        title: 'Terminologia Digital i Neologismes',
        subtitle: 'TermCat i vocabulari TIC',
        description: 'Els termes tecnològics normatius catalans.',
        order: 1,
        xpReward: 35,
        gemsReward: 20,
        grammarTheory: {
          id: 'gt_b2_u32_l1',
          title: 'Vocabulari Tecnològic i Mitjans',
          subtitle: 'Parlar de tecnologia en català',
          cefrLevel: 'B2',
          summary: '"Penjar un fitxer" (upload), "descarregar / baixar" (download), "correu brossa" (spam), "cercador" (search engine), "privadesa de dades".',
          rules: [
            {
              title: 'Evitar calcs incorrectes',
              explanation: 'Es diu "penjar a la xarxa" i no "*pujar", "fer clic" o "clicar" i no "*cliquear".',
              examples: [
                { catalan: 'Hem de protegir la nostra privadesa digital.', english: 'We must protect our digital privacy.' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'b2_u32_l1_q1',
            type: 'sentence-builder',
            prompt: 'Construeix la frase: "La intel·ligència artificial transforma el mercat laboral."',
            englishTranslation: 'Artificial intelligence is transforming the job market.',
            targetSentence: 'La intel·ligència artificial transforma el mercat laboral.',
            tokens: ['La', 'intel·ligència', 'artificial', 'transforma', 'el', 'mercat', 'laboral.', 'ordinador', 'xarxa'],
          },
        ],
      },
    ],
  },
];
