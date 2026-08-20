import { ReadingText } from '../../types/immersion';

export const READING_TEXTS: ReadingText[] = [
  // ==========================================
  // LEVEL A1: INICIAL
  // ==========================================
  {
    id: 'read_a1_001',
    title: 'El secret del pa amb tomàquet',
    subtitle: 'Recepta tradicional i costum gastronòmic català',
    author: 'Gastronomia Popular',
    sourceType: 'daily',
    cefrLevel: 'A1',
    dialect: 'central',
    estimatedReadTimeMinutes: 2,
    summary: 'Apreneu a preparar el plat més icònic de la cuina catalana amb ingredients bàsics i d\'alta qualitat.',
    paragraphs: [
      'El pa amb tomàquet és el símbol de la cuina catalana. És molt fàcil de preparar i és ideal per a esmorzar o sopar.',
      'Primer, cal agafar una llesca de pa de pagès cruixent. Després, tallem un tomàquet de penjar madur per la meitat.',
      'Freguem el tomàquet sobre el pa fins que quedi ben vermell. Després, hi posem un pessic de sal i un bon raig d\'oli d\'oliva verge extra.',
      'Es pot acompanyar amb pernil salat, formatge manxec o una truita a la francesa. Bon profit!',
    ],
    vocabularyNotes: {
      'llesca': { word: 'llesca', lemma: 'llesca', pos: 'subst_f', translation: 'slice (of bread)' },
      'pa de pagès': { word: 'pa de pagès', lemma: 'pa', pos: 'subst_m', translation: 'traditional rustic round bread' },
      'tomàquet de penjar': { word: 'tomàquet de penjar', lemma: 'tomàquet', pos: 'subst_m', translation: 'hanging tomato (long-lasting variety for rubbing)' },
      'freguem': { word: 'freguem', lemma: 'fregar', pos: 'verb_tr', translation: 'we rub / scrub' },
      'raig': { word: 'raig', lemma: 'raig', pos: 'subst_m', translation: 'drizzle / stream / splash' },
      'cruixent': { word: 'cruixent', lemma: 'cruixent', pos: 'adj', translation: 'crispy / crunchy' },
    },
    comprehensionQuestions: [
      {
        id: 'cq_a1_01',
        question: 'Quin tipus de pa s\'utilitza tradicionalment per a fer pa amb tomàquet?',
        options: ['Pa de motlle', 'Pa de pagès', 'Pa de pita', 'Brioix'],
        correctIndex: 1,
        explanation: 'El pa de pagès, amb la seva crosta gruixuda i molla consistent, és el pa tradicional per excel·lència.',
      },
      {
        id: 'cq_a1_02',
        question: 'Com s\'aplica el tomàquet al pa?',
        options: ['Es talla a rodanxes fines', 'Es bat amb la batedora', 'Es frega directament sobre el pa', 'Es bull prèviament'],
        correctIndex: 2,
        explanation: 'El tomàquet de penjar es talla per la meitat i es frega directament sobre la molla del pa.',
      },
    ],
  },

  // ==========================================
  // LEVEL A2: BÀSIC
  // ==========================================
  {
    id: 'read_a2_001',
    title: 'Les Festes de Gràcia a Barcelona',
    subtitle: 'Cultura de barri, carrers guarnits i convivència veïnal',
    author: 'Crònica Cultural Urbana',
    sourceType: 'culture',
    cefrLevel: 'A2',
    dialect: 'central',
    estimatedReadTimeMinutes: 3,
    summary: 'Cada mes d\'agost, el barri barceloní de Gràcia es transforma en un museu a l\'aire lliure amb carrers decorats pels mateixos veïns.',
    paragraphs: [
      'Cada any, durant la tercera setmana d\'agost, la Vila de Gràcia celebra la seva Festa Major. És una de les festes més populars i concorregudes de tota Catalunya.',
      'Els veïns i veïnes treballen durant molts mesos per guarnir els carrers amb materials reciclats com ara ampolles de plàstic, cartrons i paper de diari. Cada carrer escull un tema diferent: des de selves tropicals fins a viatges espacials o pel·lícules clàssiques.',
      'Durant la festa hi ha concerts a l\'aire lliure, cercaviles amb gegants i capgrossos, castellers i concursos gastronòmics. L\'ambient és alegre, familiar i ple de creativitat.',
    ],
    vocabularyNotes: {
      'guarnir': { word: 'guarnir', lemma: 'guarnir', pos: 'verb_tr', translation: 'to decorate / adorn' },
      'veïns': { word: 'veïns', lemma: 'veí', pos: 'subst_m', translation: 'neighbors' },
      'capgrossos': { word: 'capgrossos', lemma: 'capgròs', pos: 'subst_m', translation: 'big-heads (carnival papier-mâché figures)' },
      'cercavila': { word: 'cercavila', lemma: 'cercavila', pos: 'subst_f', translation: 'street parade / procession' },
      'concorregudes': { word: 'concorregudes', lemma: 'concorregut', pos: 'adj', translation: 'busy / crowded' },
    },
    comprehensionQuestions: [
      {
        id: 'cq_a2_01',
        question: 'Quan se celebra la Festa Major de Gràcia?',
        options: ['A la primavera', 'A l\'agost', 'Pel desembre', 'Per Sant Jordi'],
        correctIndex: 1,
        explanation: 'La Festa Major de Gràcia té lloc tradicionalment a mitjan agost.',
      },
      {
        id: 'cq_a2_02',
        question: 'Amb quins materials es decoren principalment els carrers?',
        options: ['Amb or i plata', 'Amb materials reciclats', 'Amb teles de seda', 'Només amb flors naturals'],
        correctIndex: 1,
        explanation: 'Els veïns utilitzen materials reciclats com ampolles de plàstic, cartró i papers.',
      },
    ],
  },

  // ==========================================
  // LEVEL B1: ELEMENTAL
  // ==========================================
  {
    id: 'read_b1_001',
    title: 'Els Castells: Força, Equilibri, Valor i Seny',
    subtitle: 'Patrimoni Cultural Immaterial de la Humanitat per la UNESCO',
    author: 'Estudis Tradicionals Catalans',
    sourceType: 'culture',
    cefrLevel: 'B1',
    dialect: 'central',
    estimatedReadTimeMinutes: 4,
    summary: 'Una anàlisi de la tradició bicentenària de construir torres humanes i els valors de cooperació col·lectiva que transmeten.',
    paragraphs: [
      'Els castells són torres humanes de diversos pisos d\'alçada que es construeixen des de fa més de dos-cents anys al Camp de Tarragona i que avui dia s\'han estès per tots els Països Catalans.',
      'Una colla castellera està formada per centenars de persones de totes les edats, sexes i condicions físiques. La base sòlida del castell s\'anomena pinya; al damunt s\'alcen els pisos del tronc, i a la part superior, la canalla: el dosos, l\'acotxador i l\'enxaneta.',
      'Quan l\'enxaneta arriba al capdamunt i aixeca la mà, el castell es considera carregat. Tanmateix, la feina no acaba aquí: cal descarregar-lo amb la mateixa precisió sense que caigui.',
      'El lema casteller, immortalitzat pel poeta Josep Anselm Clavé, resumeix els quatre pilars indispensables per a l\'èxit: força física, equilibri postural, valor personal i seny col·lectiu.',
    ],
    vocabularyNotes: {
      'pinya': { word: 'pinya', lemma: 'pinya', pos: 'subst_f', translation: 'crowd base supporting the human tower' },
      'canalla': { word: 'canalla', lemma: 'canalla', pos: 'subst_f', translation: 'children who form the apex of the castle' },
      'enxaneta': { word: 'enxaneta', lemma: 'enxaneta', pos: 'subst_mf', translation: 'the child who crowns the tower and raises hand' },
      'seny': { word: 'seny', lemma: 'seny', pos: 'subst_m', translation: 'wisdom / prudence / common sense' },
      'descarregar': { word: 'descarregar', lemma: 'descarregar', pos: 'verb_tr', translation: 'to dismantle safely without collapsing' },
    },
    comprehensionQuestions: [
      {
        id: 'cq_b1_01',
        question: 'Com s\'anomena la base multitudinària que aguanta el castell a terra?',
        options: ['El tronc', 'La pinya', 'L\'acotxador', 'Els dosos'],
        correctIndex: 1,
        explanation: 'La pinya és la base compacta de castellers que subjecta l\'estructura i esmorteix possibles caigudes.',
      },
      {
        id: 'cq_b1_02',
        question: 'Què ha de fer l\'enxaneta perquè el castell es consideri "carregat"?',
        options: ['Cantar una cançó', 'Aixecar el braç al cim', 'Saltar a terra', 'Fer sonar la gralla'],
        correctIndex: 1,
        explanation: 'El castell queda oficialment carregat quan l\'enxaneta corona la torre i aixeca el braç (fa l\'aleta).',
      },
    ],
  },

  // ==========================================
  // LEVEL B2: INTERMEDI
  // ==========================================
  {
    id: 'read_b2_001',
    title: 'La Diada de Sant Jordi: Amor, Llibres i Roses',
    subtitle: 'El dia del llibre i la llegenda que va conquerir el món',
    author: 'Sociologia de la Cultura Catalana',
    sourceType: 'culture',
    cefrLevel: 'B2',
    dialect: 'central',
    estimatedReadTimeMinutes: 4,
    summary: 'El 23 d\'abril Catalunya celebra la festa cívica més estimada, combinant el culte a la literatura i l\'amor cortès.',
    paragraphs: [
      'Cada 23 d\'abril, els carrers i places de totes les viles i ciutats de Catalunya s\'omplen de parades de llibres i de roses vermelles per commemorar la Diada de Sant Jordi, patró de Catalunya des del segle XV.',
      'La llegenda explica que a la vila de Montblanc un drac ferotge atemoria la població, que per calmar-lo li oferia sacrificis. Quan li va tocar el torn a la filla del rei, va comparèixer el cavaller Jordi, qui va travessar la bèstia amb la seva llança. De la sang del drac va brotar un roser de roses vermelles, la més bella de les quals va ser regalada a la princesa.',
      'Coincidint amb la mort de Miguel de Cervantes i William Shakespeare, aquesta festivitat va inspirar la UNESCO per declarar el 23 d\'abril com a Dia Mundial del Llibre i dels Drets d\'Autor.',
    ],
    vocabularyNotes: {
      'atemoria': { word: 'atemoria', lemma: 'atemorir', pos: 'verb_tr', translation: 'terrorized / frightened' },
      'brotar': { word: 'brotar', lemma: 'brotar', pos: 'verb_intr', translation: 'to sprout / gush forth' },
      'roser': { word: 'roser', lemma: 'roser', pos: 'subst_m', translation: 'rosebush' },
      'cortès': { word: 'cortès', lemma: 'cortès', pos: 'adj', translation: 'courtly / polite' },
    },
    comprehensionQuestions: [
      {
        id: 'cq_b2_01',
        question: 'Segons la tradició, d\'on va néixer el roser de roses vermelles?',
        options: ['Del jardí reial', 'De la sang del drac vençut', 'D\'un encanteri màgic', 'De les llàgrimes de la princesa'],
        correctIndex: 1,
        explanation: 'La llegenda diu que de la sang del drac va brollar el roser d\'on el cavaller va collir una rosa.',
      },
    ],
  },

  // ==========================================
  // LEVEL C1: SUFICIÈNCIA (LITERATURA)
  // ==========================================
  {
    id: 'read_c1_001',
    title: 'La plaça del Diamant (Fragment)',
    subtitle: 'Novel·la cabdal de la literatura catalana contemporània',
    author: 'Mercè Rodoreda (1962)',
    sourceType: 'literature',
    cefrLevel: 'C1',
    dialect: 'central',
    estimatedReadTimeMinutes: 5,
    summary: 'Fragment inicial on la protagonista, Natàlia (la Colometa), narra el seu encontre amb en Quimet a l\'envelat de Gràcia.',
    paragraphs: [
      'La meva mare feia anys que era morta i no em podia donar consells i el meu pare s\'havia casat amb una altra. El meu pare i la seva dona vivien sense necessitar-me per a res, i jo m\'havia de guanyar la vida fent feines a can d\'uns senyors.',
      'I la Julieta em va dir que, abans de començar a ballar, anéssim a beure orxata. I la carpa de l\'envelat estava decorada amb garlandes de paper de plata que dringaven amb l\'aire calent de la nit d\'estiu.',
      'Va ser aleshores quan en Quimet em va mirar fixament als ulls i em va dir: "Tu ets la meva Colometa". I tot i que jo li vaig replicar que em deia Natàlia, ell va somriure amb aquella seguretat que em feia tremolar i va sentenciar que jo seria per sempre més la seva Colometa.',
    ],
    vocabularyNotes: {
      'envelat': { word: 'envelat', lemma: 'envelat', pos: 'subst_m', translation: 'marquee / festive marquee tent' },
      'garlandes': { word: 'garlandes', lemma: 'garlanda', pos: 'subst_f', translation: 'garlands / festoons' },
      'dringaven': { word: 'dringaven', lemma: 'dringar', pos: 'verb_intr', translation: 'clinked / jingled' },
      'can': { word: 'can', lemma: 'ca', pos: 'prep', translation: 'at the house of (contraction of ca + en)' },
    },
    comprehensionQuestions: [
      {
        id: 'cq_c1_01',
        question: 'Quin nom imposa en Quimet a la protagonista a partir del ball?',
        options: ['Julieta', 'Natàlia', 'Colometa', 'Mercè'],
        correctIndex: 2,
        explanation: 'En Quimet l\'anomena "Colometa", símbol de submissió i d\'innocència que marcarà la seva vida.',
      },
    ],
  },

  // ==========================================
  // LEVEL C2: SUPERIOR (LITERATURA & JURÍDIC)
  // ==========================================
  {
    id: 'read_c2_001',
    title: 'El quadern gris (Fragment)',
    subtitle: 'Prosa memorialística d\'alta volada i observació psicològica',
    author: 'Josep Pla (1966)',
    sourceType: 'literature',
    cefrLevel: 'C2',
    dialect: 'central',
    estimatedReadTimeMinutes: 6,
    summary: 'Reflexions de joventut sobre el pas del temps, el paisatge de l\'Empordà i la recerca d\'un estil literari despullat d\'artificis.',
    paragraphs: [
      'Com que hi ha tanta grip, han clausurat la Universitat. Des d\'aleshores, el meu germà i jo vivim a casa, a Palafrugell, amb la família. Som el 8 de març del 1918.',
      'Aquest quadern no té pas la pretensió de ser un diari íntim a l\'ús romàntic, sinó un intent d\'escriure les coses vistes amb la màxima precisió possible, fugint de la retòrica buida i dels adjectius innecessaris que enfarfeguen la nostra prosa.',
      'El paisatge de l\'Empordà, amb la seva tramuntana implacable i la llum nítida que retalla les oliveres sobre el fons marí, exigeix una contenció verbal absoluta. Escriure bé és, abans que res, saber suprimir.',
    ],
    vocabularyNotes: {
      'enfarfeguen': { word: 'enfarfeguen', lemma: 'enfarfegar', pos: 'verb_tr', translation: 'clutter / overburden / choke' },
      'tramuntana': { word: 'tramuntana', lemma: 'tramuntana', pos: 'subst_f', translation: 'strong cold north wind of Empordà' },
      'contenció': { word: 'contenció', lemma: 'contenció', pos: 'subst_f', translation: 'restraint / moderation' },
      'a l\'ús': { word: 'a l\'ús', lemma: 'a l\'ús', pos: 'locucio', translation: 'in the customary style' },
    },
    comprehensionQuestions: [
      {
        id: 'cq_c2_01',
        question: 'Quina màxima estètica defensa Josep Pla per a la seva escriptura?',
        options: ['L\'acumulació d\'adjectius grandiloqüents', 'La retòrica lírica barroca', 'La contenció verbal i la precisió descarnada', 'L\'ús exclusiu de versos rimats'],
        correctIndex: 2,
        explanation: 'Pla defensa una prosa continguda i precisa, basada en l\'observació exacta i l\'eliminació del superflu.',
      },
    ],
  },
];
