import { Unit } from '../../types/curriculum';

export const unitsA2: Unit[] = [
  // Unit 9: Passat perifràstic
  {
    id: 'a2_unit_9',
    levelId: 'A2',
    title: 'Unitat 9: El Passat Perifràstic',
    nativeTitle: 'Unitat 9: El Passat Perifràstic (vaig, vas, va... + Infinitiu)',
    description: 'El temps verbal passat més comú del català parlat i escrit: l\'auxiliar "anar" + infinitiu.',
    order: 1,
    iconName: 'rotate-ccw',
    lessons: [
      {
        id: 'a2_u9_l1',
        unitId: 'a2_unit_9',
        levelId: 'A2',
        title: 'Morfologia del Passat Perifràstic',
        subtitle: 'Vaig, vas, va, vam, vau, van',
        description: 'Construir el passat amb facilitat.',
        order: 1,
        xpReward: 25,
        gemsReward: 10,
        grammarTheory: {
          id: 'gt_a2_u9_l1',
          title: 'El Passat Perifràstic Català',
          subtitle: 'Una estructura única de la llengua catalana',
          cefrLevel: 'A2',
          summary: 'Per parlar del passat, en català s\'utilitza l\'auxiliar especial del verb "anar" seguit de l\'infinitiu del verb principal: vaig parlar, vas menjar, va viure, vam arribar, vau saber, van sortir.',
          grammarTable: {
            headers: ['Persona', 'Auxiliar', 'Infinitiu', 'Significat en Passat'],
            rows: [
              ['Jo', 'vaig', 'cantar', 'I sang / I have sung'],
              ['Tu', 'vas / vares', 'cantar', 'You sang'],
              ['Ell/Ella', 'va', 'cantar', 'He/She sang'],
              ['Nosaltres', 'vam / vàrem', 'cantar', 'We sang'],
              ['Vosaltres', 'vau / vàreu', 'cantar', 'You all sang'],
              ['Ells/Elles', 'van / varen', 'cantar', 'They sang'],
            ],
          },
          rules: [
            {
              title: 'No indica futur de moviment',
              explanation: '"Vaig a comprar pa" en català clàssic és moviment físic ("I go to buy bread"). "Vaig comprar pa" és passat complet ("I bought bread").',
              examples: [
                { catalan: 'Ahir vaig comprar un llibre.', english: 'Yesterday I bought a book.' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'a2_u9_l1_q1',
            type: 'multiple-choice',
            prompt: 'Com es diu "We arrived late yesterday"?',
            options: ['Ahir vam arribar tard', 'Ahir anem arribar tard', 'Ahir hem arribant tard'],
            correctIndex: 0,
            explanation: 'La 1a persona del plural de l\'auxiliar passat és "vam" + infinitiu ("vam arribar").',
          },
        ],
      },
    ],
  },

  // Unit 10: Verbs reflexius i incoatius
  {
    id: 'a2_unit_10',
    levelId: 'A2',
    title: 'Unitat 10: Verbs Incoatius i Reflexius',
    nativeTitle: 'Unitat 10: Verbs Incoatius (-eixo, -eixes) i Reflexius (em, et, es)',
    description: 'Els verbs de la 3a conjugació amb increment -eix- (servir -> serveixo) i els pronoms reflexius.',
    order: 2,
    iconName: 'zap',
    lessons: [
      {
        id: 'a2_u10_l1',
        unitId: 'a2_unit_10',
        levelId: 'A2',
        title: 'Verbs de la 3a Conjugació Incoatius',
        subtitle: 'Servir, llegir, preferir, dormir (pur)',
        description: 'La gran majoria de verbs acabats en -ir afegeixen -eix-.',
        order: 1,
        xpReward: 25,
        gemsReward: 10,
        grammarTheory: {
          id: 'gt_a2_u10_l1',
          title: 'El Model Incoatiu',
          subtitle: 'Servir -> Jo serveixo, tu serveixes, ell serveix, ells serveixen',
          cefrLevel: 'A2',
          summary: 'Els verbs incoatius intercalen l\'increment -eix- en les persones 1a, 2a, 3a singular i 3a plural del present d\'indicatiu i de subjuntiu: serveixo, serveixes, serveix, servim, serviu, serveixen.',
          rules: [
            {
              title: 'Verbs purs vs incoatius',
              explanation: 'Els verbs purs (dormir, sentir, sortir, obrir) no porten -eix-: jo dormo, jo sento, jo surto.',
              examples: [
                { catalan: 'Jo prefereixo el te (incoatiu) / Jo dormo bé (pur)', english: 'I prefer tea / I sleep well' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'a2_u10_l1_q1',
            type: 'multiple-choice',
            prompt: 'Quina és la forma correcta de "preferir" per a "Jo"?',
            options: ['prefereixo', 'prefero', 'preferis'],
            correctIndex: 0,
            explanation: '"Preferir" és un verb incoatiu regular: jo prefereixo.',
          },
        ],
      },
    ],
  },

  // Unit 11: Pronom feble EN bàsic
  {
    id: 'a2_unit_11',
    levelId: 'A2',
    title: 'Unitat 11: El Pronom Feble EN',
    nativeTitle: 'Unitat 11: Pronom EN (Quantitats, Partitiu i Procedència)',
    description: 'Substitució de substantius indeterminats, nombres ("en vull dos") i procedència introduïda per "de".',
    order: 3,
    iconName: 'layers',
    lessons: [
      {
        id: 'a2_u11_l1',
        unitId: 'a2_unit_11',
        levelId: 'A2',
        title: 'Usos Fonamentals del Pronom EN',
        subtitle: 'En tinc tres, me\'n vaig, en vinc',
        description: 'Dominar la substitució de sintagmes amb "de".',
        order: 1,
        xpReward: 30,
        gemsReward: 15,
        grammarTheory: {
          id: 'gt_a2_u11_l1',
          title: 'El Pronom Feble EN',
          subtitle: 'Substitució de complements amb preposició "DE" i quantitats',
          cefrLevel: 'A2',
          summary: 'El pronom EN substitueix: 1. Complements directes indeterminats o quantificats ("Tens pa? — Sí, en tinc"). 2. Complements de procedència amb "de" ("Vens de Girona? — Sí, en vinc").',
          rules: [
            {
              title: 'Mantenir el quantificador',
              explanation: 'Quan se substitueix un nom quantificat, el nombre o quantitatiu es manté al final: "Vull tres pomes" -> "En vull tres".',
              examples: [
                { catalan: '— Quants anys tens? — En tinc trenta.', english: '— How old are you? — I am thirty.' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'a2_u11_l1_q1',
            type: 'multiple-choice',
            prompt: 'Com es respon a "Vols cafè?" en català correcte?',
            options: ['Sí, en vull.', 'Sí, el vull.', 'Sí, ho vull.'],
            correctIndex: 0,
            explanation: '"Cafè" és indefinit (sense article determinat), per tant se substitueix pel pronom "en".',
          },
        ],
      },
    ],
  },

  // Unit 12: Pronom feble HI bàsic
  {
    id: 'a2_unit_12',
    levelId: 'A2',
    title: 'Unitat 12: El Pronom Feble HI',
    nativeTitle: 'Unitat 12: Pronom HI (Lloc, Direcció i Manera)',
    description: 'Substitució de llocs introduïts per preposicions diferents de "de" (a, en, per, cap a...).',
    order: 4,
    iconName: 'map-pin',
    lessons: [
      {
        id: 'a2_u12_l1',
        unitId: 'a2_unit_12',
        levelId: 'A2',
        title: 'Usos Fonamentals del Pronom HI',
        subtitle: 'Vas a la platja? — Sí, hi vaig.',
        description: 'Substitució de llocs i maneres.',
        order: 1,
        xpReward: 30,
        gemsReward: 15,
        grammarTheory: {
          id: 'gt_a2_u12_l1',
          title: 'El Pronom Feble HI',
          subtitle: 'Localització, moviment i manera',
          cefrLevel: 'A2',
          summary: 'El pronom HI substitueix qualsevol complement circumstancial de lloc que no porti la preposició "de": a la botiga -> hi; a Barcelona -> hi; al parc -> hi.',
          rules: [
            {
              title: 'Substitució de complement de manera',
              explanation: 'També substitueix complements de manera: "Camines ràpid? — Sí, hi camino."',
              examples: [
                { catalan: '— Vas a classe avui? — Sí, hi vaig ara.', english: '— Are you going to class today? — Yes, I am going there now.' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'a2_u12_l1_q1',
            type: 'multiple-choice',
            prompt: 'Com es respon a "Vas a Barcelona demà?"',
            options: ['Sí, hi vaig demà.', 'Sí, en vaig demà.', 'Sí, l\'hi vaig demà.'],
            correctIndex: 0,
            explanation: '"A Barcelona" és un complement de lloc amb "a", substituït per "hi".',
          },
        ],
      },
    ],
  },

  // Unit 13: Possessius i demostratius
  {
    id: 'a2_unit_13',
    levelId: 'A2',
    title: 'Unitat 13: Possessius i Demostratius',
    nativeTitle: 'Unitat 13: Els Possessius (el meu, la teva) i Demostratius (aquest, aquell)',
    description: 'L\'estructura canònica de l\'article + possessiu en català i els tres graus de distància.',
    order: 5,
    iconName: 'shield',
    lessons: [
      {
        id: 'a2_u13_l1',
        unitId: 'a2_unit_13',
        levelId: 'A2',
        title: 'L\'Article davant del Possessiu',
        subtitle: 'El meu cotxe, la meva casa',
        description: 'Per què en català sempre és necessari l\'article.',
        order: 1,
        xpReward: 25,
        gemsReward: 10,
        grammarTheory: {
          id: 'gt_a2_u13_l1',
          title: 'Els Possessius Catalans',
          subtitle: 'Article + Possessiu + Nom',
          cefrLevel: 'A2',
          summary: 'En català és obligatori posar l\'article definit davant del possessiu: "el meu pare" (i no "*meu pare"), "la meva amiga" (i no "*meva amiga").',
          rules: [
            {
              title: 'Demostratius de proximitat',
              explanation: 'Aquest/aquesta (a prop del parlant), aquell/aquella (lluny de tots dos).',
              examples: [
                { catalan: 'Aquest llibre és el meu.', english: 'This book is mine.' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'a2_u13_l1_q1',
            type: 'multiple-choice',
            prompt: 'Quina frase és correcta en català?',
            options: ['El meu cotxe és nou.', 'Meu cotxe és nou.', 'Cotxe meu és nou.'],
            correctIndex: 0,
            explanation: 'En català, el possessiu requereix l\'article definit davant: "El meu cotxe".',
          },
        ],
      },
    ],
  },

  // Unit 14: L'imperatiu afirmatiu
  {
    id: 'a2_unit_14',
    levelId: 'A2',
    title: 'Unitat 14: L\'Imperatiu i Instruccions',
    nativeTitle: 'Unitat 14: Ordres, Consells i Instruccions (Parla, menja, vine)',
    description: 'La conjugació de l\'imperatiu afirmatiu i la col·locació de pronoms darrere del verb amb guionet.',
    order: 6,
    iconName: 'sparkles',
    lessons: [
      {
        id: 'a2_u14_l1',
        unitId: 'a2_unit_14',
        levelId: 'A2',
        title: 'Formes de l\'Imperatiu',
        subtitle: 'Donar ordres i instruccions',
        description: 'Com utilitzar l\'imperatiu per a tu, vosaltres i vostè.',
        order: 1,
        xpReward: 25,
        gemsReward: 10,
        grammarTheory: {
          id: 'gt_a2_u14_l1',
          title: 'L\'Imperatiu Afirmatiu',
          subtitle: 'Parla! / Menja! / Vine!',
          cefrLevel: 'A2',
          summary: 'La 2a persona singular (tu) en els verbs de la 1a conjugació acaba en -a (parla!). Els pronoms s\'escriuen darrere enllaçats amb guionet o apòstrof: "Escolta\'m!", "Dona\'m el llibre!".',
          rules: [
            {
              title: 'Posició enclítica dels pronoms',
              explanation: 'Amb imperatiu, infinitiu i gerundi, els pronoms febles van SEMPRE darrere del verb.',
              examples: [
                { catalan: 'Dona-me\'l ara mateix!', english: 'Give it to me right now!' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'a2_u14_l1_q1',
            type: 'multiple-choice',
            prompt: 'Com s\'enllaça el pronom a l\'imperatiu: "Dona a mi"?',
            options: ['Dona\'m', 'Em dona', 'Dona em'],
            correctIndex: 0,
            explanation: 'Darrere del verb acabat en vocal ("dona"), s\'utilitza l\'apòstrof: "Dona\'m".',
          },
        ],
      },
    ],
  },

  // Unit 15: La ciutat i transport
  {
    id: 'a2_unit_15',
    levelId: 'A2',
    title: 'Unitat 15: La Ciutat i el Transport',
    nativeTitle: 'Unitat 15: Mobilitat Urbana, Demanar Direccions i Transports',
    description: 'Girar a la dreta, tot recte, agafar el metro, fer transbord a Plaça Catalunya.',
    order: 7,
    iconName: 'navigation',
    lessons: [
      {
        id: 'a2_u15_l1',
        unitId: 'a2_unit_15',
        levelId: 'A2',
        title: 'Demanar i Donar Direccions',
        subtitle: 'Com s\'arriba a la Sagrada Família?',
        description: 'Indicacions espacials i mitjans de transport públic.',
        order: 1,
        xpReward: 25,
        gemsReward: 10,
        grammarTheory: {
          id: 'gt_a2_u15_l1',
          title: 'Orientació a la Ciutat',
          subtitle: 'Vocabulari de direccions',
          cefrLevel: 'A2',
          summary: '"Gira a la dreta", "Gira a l\'esquerra", "Ves tot recte fins al semàfor", "Agafa la línia 3 del metro".',
          rules: [
            {
              title: 'Preposicions de transport',
              explanation: 'Es diu "en metro", "en tren", "en cotxe", "en avió", però "a peu" i "a cavall".',
              examples: [
                { catalan: 'Vaig a la feina en metro cada dia.', english: 'I go to work by metro every day.' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'a2_u15_l1_q1',
            type: 'sentence-builder',
            prompt: 'Construeix la indicació: "Gira a la dreta al carrer Major."',
            englishTranslation: 'Turn right on Main Street.',
            targetSentence: 'Gira a la dreta al carrer Major.',
            tokens: ['Gira', 'a', 'la', 'dreta', 'al', 'carrer', 'Major.', 'esquerra', 'tren'],
          },
        ],
      },
    ],
  },

  // Unit 16: La roba i compres
  {
    id: 'a2_unit_16',
    levelId: 'A2',
    title: 'Unitat 16: La Roba i les Compres',
    nativeTitle: 'Unitat 16: Talles, Colors, Preus, Emprovador i Pagaments',
    description: 'Pantalons, camisa, sabates, demanar una altra talla i pagar amb targeta o efectiu.',
    order: 8,
    iconName: 'shopping-bag',
    lessons: [
      {
        id: 'a2_u16_l1',
        unitId: 'a2_unit_16',
        levelId: 'A2',
        title: 'Comprar Roba i Interactuar a les Botigues',
        subtitle: 'Quant val aquesta camisa?',
        description: 'Vocabulari comercial i formes de pagament.',
        order: 1,
        xpReward: 30,
        gemsReward: 15,
        grammarTheory: {
          id: 'gt_a2_u16_l1',
          title: 'A la Botiga de Roba',
          subtitle: 'Provar-se una peça i consultar preus',
          cefrLevel: 'A2',
          summary: '"Puc emprovar-me aquests pantalons?", "Teniu una talla més petita / més gran?", "Quant val?", "Puc pagar amb targeta?".',
          rules: [
            {
              title: 'Gènere i plural de peces de roba',
              explanation: 'Els pantalons (m. pl.), les sabates (f. pl.), la samarreta (f. sg.), el jersei (m. sg.).',
              examples: [
                { catalan: 'Aquests pantalons em queden molt bé.', english: 'These trousers fit me very well.' },
              ],
            },
          ],
        },
        questions: [
          {
            id: 'a2_u16_l1_q1',
            type: 'multiple-choice',
            prompt: 'Com es pregunta "Can I try this shirt on?"',
            options: ['Em puc emprovar aquesta camisa?', 'Puc provar aquesta camisa?', 'Em probo aquesta camisa?'],
            correctIndex: 0,
            explanation: 'En català s\'utilitza el verb reflexiu "emprovar-se": "Em puc emprovar aquesta camisa?".',
          },
        ],
      },
    ],
  },
];
