import type { Locale } from "@/lib/i18n-config";

/**
 * Home page copy (Christmas 2026 relaunch). Headline matches the App Store hero art:
 * "Any topic. AI builds the word game." `{…}` in a headline line marks the lavender pill.
 * Deck names, AI example topics and gift copy mirror tadado-v2 `locales/*.json`.
 */
export interface HomeCopy {
  meta: { title: string; description: string };
  pill: string;
  head: [string, string, string];
  subLead: string;
  subBold: string;
  intro: string;
  storeNote: string;
  rating: string;
  phones: {
    tabooWord: string;
    tabooRows: [string, string, string, string];
    santaRows: [string, string, string, string];
    foreheadWord: string;
    team: string;
    secret: string;
    agent: string;
    youTop: string;
    youBig: string;
    forehead: string;
  };
  ai: {
    eyebrow: string;
    title: string;
    body: string;
    ready: string;
    hint: string;
    examplesLabel: string;
    topics: [string, string, string, string, string];
    cta: string;
  };
  xmas: {
    eyebrow: string;
    deck: string;
    body: string;
    free: string;
    words: [string, string, string, string];
    cta: string;
    guide: string;
    themeTitle: string;
    themeBody: string;
    giftTitle: string;
    giftBody: string;
    faqQ: string;
    faqA: string;
  };
  pitch: { title: string; body: string; perks: [string, string, string, string] };
  modesTitle: string;
  modesMore: string;
  final: { title: string; body: string };
}

const en: HomeCopy = {
  meta: {
    title: "Tadado: AI Word Game for Parties | Any Topic, One Phone",
    description:
      "Any topic. AI builds the word game. Play Forbidden Words, Heads Up and Imposter with friends on one phone. Free Christmas Soul deck. No ads. iOS & Android.",
  },
  pill: "New: free Christmas Soul deck",
  head: ["Any topic.", "{AI} builds", "the word game."],
  subLead: "Then play it with",
  subBold: "friends.",
  intro:
    "Type any topic and AI turns it into a deck in seconds. Play it as Forbidden Words, Heads Up or Imposter, all on one phone.",
  storeNote: "3 days free, every deck · iPhone & Android · No ads",
  rating: "5.0 on the App Store",
  phones: {
    tabooWord: "SNOWMAN",
    tabooRows: ["Snow", "Carrot", "Winter", "Cold"],
    santaRows: ["Gift", "Beard", "Reindeer", "Chimney"],
    foreheadWord: "SANTA CLAUS",
    team: "TEAM A",
    secret: "TOP SECRET",
    agent: "AGENT 03",
    youTop: "YOU ARE THE",
    youBig: "IMPOSTER",
    forehead: "Forehead Guess",
  },
  ai: {
    eyebrow: "AI Studio",
    title: "Type a topic. Get a deck.",
    body: "Inside jokes, your favourite show, the office party. Write it down and AI builds a playable deck in seconds.",
    ready: "Deck ready",
    hint: "Playable in all 3 modes",
    examplesLabel: "Players are creating",
    topics: ["Christmas Spirit", "Horror Movies", "Celebrities", "Formula 1", "New Movies"],
    cta: "Create your deck",
  },
  xmas: {
    eyebrow: "Holiday event",
    deck: "Christmas Soul",
    body: "Holiday cheer, gifts and winter classics. A free seasonal deck for every crew, playable in all 3 modes.",
    free: "Free",
    words: ["Snowman", "Mistletoe", "Gingerbread", "Sleigh"],
    cta: "Play it free",
    guide: "Christmas party ideas",
    themeTitle: "Christmas Spirit theme",
    themeBody: "Snowfall, warm lights and a violet winter night across the whole app.",
    giftTitle: "Your holiday gift",
    giftBody: "Every deck free for 3 days. Then weekly.",
    faqQ: "What is a good Christmas party game for a group?",
    faqA: "Tadado's free Christmas Soul deck is full of holiday words like Snowman, Mistletoe and Gingerbread. Play it as Forbidden Words, Heads Up or Imposter on one phone, with no cards, no setup and no ads. You can also type any topic, like Christmas movies, and AI builds a new deck in seconds.",
  },
  pitch: {
    title: "Tired of board games?",
    body: "Buy Tadado once and the fun is yours: anywhere, in any language, any time, with 3 game modes on one phone. No box, no lost cards, no setup.",
    perks: ["Lifetime: buy once, keep forever", "Yours on every device", "Play in 17 languages", "3 game modes, one phone"],
  },
  modesTitle: "Three ways to play",
  modesMore: "How to play",
  final: { title: "Game night starts here.", body: "One phone. Any topic. Start with 3 days free." },
};

const tr: HomeCopy = {
  meta: {
    title: "Tadado: Yapay Zekalı Kelime Oyunu | Konuyu Seç, Oyna",
    description:
      "Konuyu seç, yapay zeka kelime oyununu kursun. Yasaklı Kelimeler, Alnında Tahmin ve Casus tek telefonda. Ücretsiz Yılbaşı Ruhu destesi. Reklamsız. iOS ve Android.",
  },
  pill: "Yeni: ücretsiz Yılbaşı Ruhu destesi",
  head: ["Konuyu seç,", "{yapay zeka}", "oyunu kursun."],
  subLead: "Sonra",
  subBold: "arkadaşlarınla oyna.",
  intro:
    "Aklındaki konuyu yaz, yapay zeka saniyeler içinde desteyi hazırlasın. Yasaklı Kelimeler, Alnında Tahmin ya da Casus olarak tek telefonda oyna.",
  storeNote: "3 gün tüm desteler ücretsiz · iPhone ve Android · Reklamsız",
  rating: "App Store'da 5.0",
  phones: {
    tabooWord: "KARDAN ADAM",
    tabooRows: ["Kar", "Havuç", "Kış", "Soğuk"],
    santaRows: ["Hediye", "Sakal", "Ren geyiği", "Baca"],
    foreheadWord: "NOEL BABA",
    team: "TAKIM A",
    secret: "ÇOK GİZLİ",
    agent: "AJAN 03",
    youTop: "SEN",
    youBig: "CASUSSUN",
    forehead: "Alnında Tahmin",
  },
  ai: {
    eyebrow: "AI Studio",
    title: "Konuyu yaz, deste hazır.",
    body: "İç şakalarınız, sevdiğin dizi, ofis partisi. Yaz, yapay zeka saniyeler içinde oynanabilir bir deste kursun.",
    ready: "Deste hazır",
    hint: "3 modda da oynanır",
    examplesLabel: "Oyuncuların oluşturdukları",
    topics: ["Yılbaşı Ruhu", "Korku Filmleri", "Ünlüler", "Formula 1", "Güncel Filmler"],
    cta: "Desteni oluştur",
  },
  xmas: {
    eyebrow: "Yılbaşı etkinliği",
    deck: "Yılbaşı Ruhu",
    body: "Yılbaşı coşkusu, hediyeler ve kış klasikleri. Her ekip için ücretsiz sezon destesi, 3 modda da oynanır.",
    free: "Ücretsiz",
    words: ["Kardan adam", "Çam ağacı", "Zencefilli kurabiye", "Kızak"],
    cta: "Ücretsiz oyna",
    guide: "Yılbaşı parti fikirleri",
    themeTitle: "Yılbaşı Ruhu teması",
    themeBody: "Kar yağışı, sıcak ışıklar ve tüm uygulamada mor bir kış gecesi.",
    giftTitle: "Yılbaşı hediyen",
    giftBody: "3 gün tüm desteler ücretsiz. Sonra haftalık plan.",
    faqQ: "Yılbaşı partisi için hangi grup oyunu oynanır?",
    faqA: "Tadado'nun ücretsiz Yılbaşı Ruhu destesi Kardan adam, Çam ağacı, Zencefilli kurabiye gibi yılbaşı kelimeleriyle dolu. Yasaklı Kelimeler, Alnında Tahmin ya da Casus olarak tek telefonda oynanır; kart yok, kurulum yok, reklam yok. İstersen Yılbaşı filmleri gibi bir konu yaz, yapay zeka saniyeler içinde yeni bir deste kursun.",
  },
  pitch: {
    title: "Kutu oyunlarından sıkıldın mı?",
    body: "Tadado'yu bir kez al, eğlence hep seninle: istediğin yerde, istediğin dilde, istediğin an. Tek telefonda 3 farklı oyun modu. Kutu yok, kaybolan kart yok, kurulum yok.",
    perks: ["Ömür boyu: bir kez al, hep senin", "Tüm cihazlarında senin", "17 dilde oyna", "Tek telefonda 3 oyun modu"],
  },
  modesTitle: "Üç farklı oyun",
  modesMore: "Nasıl oynanır",
  final: { title: "Oyun gecesi burada başlar.", body: "Tek telefon. İstediğin konu. 3 gün ücretsiz başla." },
};

const es: HomeCopy = {
  meta: {
    title: "Tadado: juego de palabras con IA para fiestas",
    description:
      "Cualquier tema. La IA crea el juego de palabras. Juega Palabras prohibidas, Heads Up e Impostor con amigos en un solo móvil. Mazo navideño gratis. Sin anuncios.",
  },
  pill: "Nuevo: mazo Espíritu navideño gratis",
  head: ["Cualquier tema.", "La {IA} crea", "el juego."],
  subLead: "Luego juega con tus",
  subBold: "amigos.",
  intro:
    "Escribe un tema y la IA lo convierte en un mazo en segundos. Juégalo como Palabras prohibidas, Heads Up o Impostor en un solo móvil.",
  storeNote: "3 días gratis, todos los mazos · iPhone y Android · Sin anuncios",
  rating: "5.0 en el App Store",
  phones: {
    tabooWord: "MUÑECO DE NIEVE",
    tabooRows: ["Nieve", "Zanahoria", "Invierno", "Frío"],
    santaRows: ["Regalo", "Barba", "Reno", "Chimenea"],
    foreheadWord: "PAPÁ NOEL",
    team: "EQUIPO A",
    secret: "ALTO SECRETO",
    agent: "AGENTE 03",
    youTop: "ERES EL",
    youBig: "IMPOSTOR",
    forehead: "Adivina en la frente",
  },
  ai: {
    eyebrow: "AI Studio",
    title: "Escribe un tema. Ten un mazo.",
    body: "Bromas internas, tu serie favorita, la fiesta de la oficina. Escríbelo y la IA crea un mazo jugable en segundos.",
    ready: "Mazo listo",
    hint: "Se juega en los 3 modos",
    examplesLabel: "Los jugadores están creando",
    topics: ["Espíritu Navideño", "Películas de terror", "Famosos", "Fórmula 1", "Estrenos de cine"],
    cta: "Crea tu mazo",
  },
  xmas: {
    eyebrow: "Evento navideño",
    deck: "Espíritu navideño",
    body: "Alegría festiva, regalos y clásicos de invierno. Un mazo de temporada gratis para todos, en los 3 modos.",
    free: "Gratis",
    words: ["Muñeco de nieve", "Muérdago", "Galleta de jengibre", "Trineo"],
    cta: "Juega gratis",
    guide: "Ideas para la fiesta",
    themeTitle: "Tema navideño",
    themeBody: "Nieve, luces cálidas y una noche de invierno violeta en toda la app.",
    giftTitle: "Tu regalo navideño",
    giftBody: "Todos los mazos gratis 3 días. Luego, plan semanal.",
    faqQ: "¿Qué juego de grupo es bueno para una fiesta de Navidad?",
    faqA: "El mazo gratis Espíritu navideño de Tadado trae palabras como Muñeco de nieve, Muérdago y Trineo. Juégalo como Palabras prohibidas, Heads Up o Impostor en un móvil, sin cartas ni anuncios. También puedes escribir un tema y la IA crea un mazo nuevo en segundos.",
  },
  pitch: {
    title: "¿Cansado de los juegos de mesa?",
    body: "Compra Tadado una vez y la diversión es tuya: en cualquier lugar, en cualquier idioma, cuando quieras. 3 modos de juego en un solo móvil. Sin caja, sin cartas perdidas, sin preparación.",
    perks: ["Vitalicio: paga una vez, para siempre", "Tuyo en todos tus dispositivos", "Juega en 17 idiomas", "3 modos en un solo móvil"],
  },
  modesTitle: "Tres formas de jugar",
  modesMore: "Cómo se juega",
  final: { title: "La noche de juegos empieza aquí.", body: "Un móvil. Cualquier tema. Empieza con 3 días gratis." },
};

const ptBR: HomeCopy = {
  meta: {
    title: "Tadado: jogo de palavras com IA para festas",
    description:
      "Qualquer tema. A IA cria o jogo de palavras. Jogue Palavras Proibidas, Na Testa e Impostor com amigos em um celular. Baralho de Natal grátis. Sem anúncios.",
  },
  pill: "Novo: baralho Alma de Natal grátis",
  head: ["Qualquer tema.", "A {IA} cria", "o jogo."],
  subLead: "Depois é só jogar com os",
  subBold: "amigos.",
  intro:
    "Escreva um tema e a IA transforma em baralho em segundos. Jogue como Palavras Proibidas, Na Testa ou Impostor em um só celular.",
  storeNote: "3 dias grátis, todos os baralhos · iPhone e Android · Sem anúncios",
  rating: "5.0 na App Store",
  phones: {
    tabooWord: "BONECO DE NEVE",
    tabooRows: ["Neve", "Cenoura", "Inverno", "Frio"],
    santaRows: ["Presente", "Barba", "Rena", "Chaminé"],
    foreheadWord: "PAPAI NOEL",
    team: "TIME A",
    secret: "ULTRASSECRETO",
    agent: "AGENTE 03",
    youTop: "VOCÊ É O",
    youBig: "IMPOSTOR",
    forehead: "Na Testa",
  },
  ai: {
    eyebrow: "AI Studio",
    title: "Escreva um tema. Ganhe um baralho.",
    body: "Piadas internas, sua série favorita, a festa da firma. Escreva e a IA cria um baralho jogável em segundos.",
    ready: "Baralho pronto",
    hint: "Jogável nos 3 modos",
    examplesLabel: "Jogadores estão criando",
    topics: ["Espírito Natalino", "Filmes de terror", "Famosos", "Fórmula 1", "Filmes em cartaz"],
    cta: "Crie seu baralho",
  },
  xmas: {
    eyebrow: "Evento de Natal",
    deck: "Alma de Natal",
    body: "Clima de festa, presentes e clássicos de inverno. Um baralho sazonal grátis para todo mundo, nos 3 modos.",
    free: "Grátis",
    words: ["Boneco de neve", "Visco", "Biscoito de gengibre", "Trenó"],
    cta: "Jogue grátis",
    guide: "Ideias para a festa",
    themeTitle: "Tema de Natal",
    themeBody: "Neve, luzes quentes e uma noite de inverno violeta no app inteiro.",
    giftTitle: "Seu presente de Natal",
    giftBody: "Todos os baralhos grátis por 3 dias. Depois, plano semanal.",
    faqQ: "Qual é um bom jogo em grupo para a festa de Natal?",
    faqA: "O baralho grátis Alma de Natal do Tadado tem palavras como Boneco de neve, Visco e Trenó. Jogue como Palavras Proibidas, Na Testa ou Impostor em um celular, sem cartas e sem anúncios. Ou escreva um tema e a IA cria um baralho novo em segundos.",
  },
  pitch: {
    title: "Cansou dos jogos de tabuleiro?",
    body: "Compre o Tadado uma vez e a diversão é sua: em qualquer lugar, em qualquer idioma, a qualquer hora. 3 modos de jogo em um só celular. Sem caixa, sem cartas perdidas, sem preparação.",
    perks: ["Vitalício: pague uma vez, para sempre", "Seu em todos os aparelhos", "Jogue em 17 idiomas", "3 modos em um só celular"],
  },
  modesTitle: "Três jeitos de jogar",
  modesMore: "Como jogar",
  final: { title: "A noite de jogos começa aqui.", body: "Um celular. Qualquer tema. Comece com 3 dias grátis." },
};

const fr: HomeCopy = {
  meta: {
    title: "Tadado : jeu de mots IA pour soirées entre amis",
    description:
      "Ton sujet. L'IA crée le jeu de mots. Joue à Mots interdits, Heads Up et Imposteur entre amis sur un seul téléphone. Deck de Noël gratuit. Sans pub.",
  },
  pill: "Nouveau : deck Esprit de Noël gratuit",
  head: ["Ton sujet.", "{L’IA} crée", "le jeu."],
  subLead: "Puis joue avec tes",
  subBold: "amis.",
  intro:
    "Écris un thème et l'IA en fait un deck en quelques secondes. Joue en Mots interdits, Heads Up ou Imposteur sur un seul téléphone.",
  storeNote: "3 jours gratuits, tous les decks · iPhone et Android · Sans pub",
  rating: "5,0 sur l'App Store",
  phones: {
    tabooWord: "BONHOMME DE NEIGE",
    tabooRows: ["Neige", "Carotte", "Hiver", "Froid"],
    santaRows: ["Cadeau", "Barbe", "Renne", "Cheminée"],
    foreheadWord: "PÈRE NOËL",
    team: "ÉQUIPE A",
    secret: "TOP SECRET",
    agent: "AGENT 03",
    youTop: "TU ES",
    youBig: "L’IMPOSTEUR",
    forehead: "Devine sur le front",
  },
  ai: {
    eyebrow: "AI Studio",
    title: "Un thème. Un deck.",
    body: "Vos blagues internes, ta série préférée, la fête du bureau. Écris-le et l'IA crée un deck jouable en quelques secondes.",
    ready: "Deck prêt",
    hint: "Jouable dans les 3 modes",
    examplesLabel: "Les joueurs créent",
    topics: ["Esprit de Noël", "Films d'horreur", "Célébrités", "Formule 1", "Films du moment"],
    cta: "Crée ton deck",
  },
  xmas: {
    eyebrow: "Événement de Noël",
    deck: "Esprit de Noël",
    body: "Joie des fêtes, cadeaux et classiques d'hiver. Un deck de saison gratuit pour tous, dans les 3 modes.",
    free: "Gratuit",
    words: ["Bonhomme de neige", "Gui", "Pain d'épices", "Traîneau"],
    cta: "Jouer gratuitement",
    guide: "Idées de soirée",
    themeTitle: "Thème Esprit de Noël",
    themeBody: "Neige, lumières chaudes et une nuit d'hiver violette dans toute l'app.",
    giftTitle: "Ton cadeau de fêtes",
    giftBody: "Tous les decks gratuits 3 jours. Ensuite, formule hebdo.",
    faqQ: "Quel jeu de groupe pour une soirée de Noël ?",
    faqA: "Le deck gratuit Esprit de Noël de Tadado regorge de mots comme Bonhomme de neige, Gui et Traîneau. Joue en Mots interdits, Heads Up ou Imposteur sur un téléphone, sans cartes ni pub. Tu peux aussi écrire un thème et l'IA crée un nouveau deck en quelques secondes.",
  },
  pitch: {
    title: "Marre des jeux de société ?",
    body: "Achète Tadado une fois et le fun est à toi : partout, dans toutes les langues, à tout moment. 3 modes de jeu sur un seul téléphone. Pas de boîte, pas de cartes perdues, pas de mise en place.",
    perks: ["À vie : payé une fois, pour toujours", "À toi sur tous tes appareils", "Joue en 17 langues", "3 modes sur un seul téléphone"],
  },
  modesTitle: "Trois façons de jouer",
  modesMore: "Comment jouer",
  final: { title: "La soirée jeux commence ici.", body: "Un téléphone. N'importe quel sujet. Commence avec 3 jours gratuits." },
};

const de: HomeCopy = {
  meta: {
    title: "Tadado: KI-Wortspiel für Partys | Jedes Thema",
    description:
      "Jedes Thema. KI baut das Wortspiel. Spiele Verbotene Wörter, Heads Up und Hochstapler mit Freunden auf einem Handy. Gratis Weihnachtsdeck. Keine Werbung.",
  },
  pill: "Neu: Weihnachtsstimmung-Deck gratis",
  head: ["Jedes Thema.", "{KI} baut", "das Wortspiel."],
  subLead: "Dann mit",
  subBold: "Freunden spielen.",
  intro:
    "Gib ein Thema ein und die KI macht daraus in Sekunden ein Deck. Spiel es als Verbotene Wörter, Heads Up oder Hochstapler auf einem Handy.",
  storeNote: "3 Tage gratis, alle Decks · iPhone und Android · Keine Werbung",
  rating: "5,0 im App Store",
  phones: {
    tabooWord: "SCHNEEMANN",
    tabooRows: ["Schnee", "Karotte", "Winter", "Kalt"],
    santaRows: ["Geschenk", "Bart", "Rentier", "Schornstein"],
    foreheadWord: "WEIHNACHTSMANN",
    team: "TEAM A",
    secret: "STRENG GEHEIM",
    agent: "AGENT 03",
    youTop: "DU BIST DER",
    youBig: "HOCHSTAPLER",
    forehead: "Stirnraten",
  },
  ai: {
    eyebrow: "AI Studio",
    title: "Thema rein. Deck raus.",
    body: "Insider, deine Lieblingsserie, die Firmenfeier. Schreib es auf und die KI baut in Sekunden ein spielbares Deck.",
    ready: "Deck fertig",
    hint: "In allen 3 Modi spielbar",
    examplesLabel: "Spieler erstellen gerade",
    topics: ["Weihnachtszauber", "Horrorfilme", "Promis", "Formel 1", "Neue Filme"],
    cta: "Erstelle dein Deck",
  },
  xmas: {
    eyebrow: "Weihnachts-Event",
    deck: "Weihnachtsstimmung",
    body: "Festtagslaune, Geschenke und Winterklassiker. Ein kostenloses Saison-Deck für alle, in allen 3 Modi.",
    free: "Gratis",
    words: ["Schneemann", "Mistelzweig", "Lebkuchen", "Schlitten"],
    cta: "Gratis spielen",
    guide: "Ideen für die Party",
    themeTitle: "Weihnachts-Theme",
    themeBody: "Schneefall, warme Lichter und eine violette Winternacht in der ganzen App.",
    giftTitle: "Dein Festtagsgeschenk",
    giftBody: "Alle Decks 3 Tage gratis. Danach wöchentlich.",
    faqQ: "Welches Gruppenspiel passt zur Weihnachtsfeier?",
    faqA: "Das kostenlose Deck Weihnachtsstimmung von Tadado steckt voller Wörter wie Schneemann, Mistelzweig und Lebkuchen. Spiel es als Verbotene Wörter, Heads Up oder Hochstapler auf einem Handy, ohne Karten und ohne Werbung. Oder gib ein Thema ein und die KI baut in Sekunden ein neues Deck.",
  },
  pitch: {
    title: "Keine Lust mehr auf Brettspiele?",
    body: "Kauf Tadado einmal und der Spaß gehört dir: überall, in jeder Sprache, jederzeit. 3 Spielmodi auf einem Handy. Keine Schachtel, keine verlorenen Karten, kein Aufbau.",
    perks: ["Lifetime: einmal kaufen, für immer", "Auf all deinen Geräten", "In 17 Sprachen spielen", "3 Spielmodi, ein Handy"],
  },
  modesTitle: "Drei Arten zu spielen",
  modesMore: "So wird gespielt",
  final: { title: "Der Spieleabend startet hier.", body: "Ein Handy. Jedes Thema. Starte mit 3 Tagen gratis." },
};

const it: HomeCopy = {
  meta: {
    title: "Tadado: gioco di parole con IA per feste",
    description:
      "Ogni tema. L'IA crea il gioco di parole. Gioca a Parole vietate, Heads Up e Impostore con gli amici su un solo telefono. Mazzo di Natale gratis. Senza pubblicità.",
  },
  pill: "Novità: mazzo Spirito natalizio gratis",
  head: ["Ogni tema.", "{L’IA} crea", "il gioco."],
  subLead: "Poi gioca con i tuoi",
  subBold: "amici.",
  intro:
    "Scrivi un tema e l'IA lo trasforma in un mazzo in pochi secondi. Giocalo come Parole vietate, Heads Up o Impostore su un solo telefono.",
  storeNote: "3 giorni gratis, tutti i mazzi · iPhone e Android · Senza pubblicità",
  rating: "5,0 sull'App Store",
  phones: {
    tabooWord: "PUPAZZO DI NEVE",
    tabooRows: ["Neve", "Carota", "Inverno", "Freddo"],
    santaRows: ["Regalo", "Barba", "Renna", "Camino"],
    foreheadWord: "BABBO NATALE",
    team: "SQUADRA A",
    secret: "TOP SECRET",
    agent: "AGENTE 03",
    youTop: "SEI",
    youBig: "L’IMPOSTORE",
    forehead: "Indovina sulla fronte",
  },
  ai: {
    eyebrow: "AI Studio",
    title: "Scrivi un tema. Ecco il mazzo.",
    body: "Battute tra amici, la tua serie preferita, la festa in ufficio. Scrivilo e l'IA crea un mazzo giocabile in pochi secondi.",
    ready: "Mazzo pronto",
    hint: "Giocabile in tutte e 3 le modalità",
    examplesLabel: "I giocatori stanno creando",
    topics: ["Spirito Natalizio", "Film horror", "Celebrità", "Formula 1", "Film del momento"],
    cta: "Crea il tuo mazzo",
  },
  xmas: {
    eyebrow: "Evento di Natale",
    deck: "Spirito natalizio",
    body: "Allegria delle feste, regali e classici d'inverno. Un mazzo stagionale gratis per tutti, in tutte e 3 le modalità.",
    free: "Gratis",
    words: ["Pupazzo di neve", "Vischio", "Pan di zenzero", "Slitta"],
    cta: "Gioca gratis",
    guide: "Idee per la festa",
    themeTitle: "Tema natalizio",
    themeBody: "Neve, luci calde e una notte d'inverno viola in tutta l'app.",
    giftTitle: "Il tuo regalo di Natale",
    giftBody: "Tutti i mazzi gratis per 3 giorni. Poi piano settimanale.",
    faqQ: "Qual è un buon gioco di gruppo per la festa di Natale?",
    faqA: "Il mazzo gratuito Spirito natalizio di Tadado è pieno di parole come Pupazzo di neve, Vischio e Slitta. Giocalo come Parole vietate, Heads Up o Impostore su un telefono, senza carte e senza pubblicità. Oppure scrivi un tema e l'IA crea un nuovo mazzo in pochi secondi.",
  },
  pitch: {
    title: "Stanco dei giochi da tavolo?",
    body: "Compra Tadado una volta e il divertimento è tuo: ovunque, in ogni lingua, quando vuoi. 3 modalità di gioco su un solo telefono. Niente scatola, niente carte perse, niente preparazione.",
    perks: ["A vita: paghi una volta, per sempre", "Tuo su tutti i dispositivi", "Gioca in 17 lingue", "3 modalità, un telefono"],
  },
  modesTitle: "Tre modi di giocare",
  modesMore: "Come si gioca",
  final: { title: "La serata giochi inizia qui.", body: "Un telefono. Qualsiasi tema. Inizia con 3 giorni gratis." },
};

const ru: HomeCopy = {
  meta: {
    title: "Tadado: игра в слова с ИИ для вечеринок",
    description:
      "Любая тема. ИИ создаст игру в слова. Запретные слова, Слово на лбу и Самозванец с друзьями на одном телефоне. Бесплатная новогодняя колода. Без рекламы.",
  },
  pill: "Новинка: бесплатная новогодняя колода",
  head: ["Любая тема.", "{ИИ} создаст", "игру в слова."],
  subLead: "А потом играй с",
  subBold: "друзьями.",
  intro:
    "Напиши тему, и ИИ за секунды превратит её в колоду. Играй в Запретные слова, Слово на лбу или Самозванца на одном телефоне.",
  storeNote: "3 дня бесплатно, все колоды · iPhone и Android · Без рекламы",
  rating: "5.0 в App Store",
  phones: {
    tabooWord: "СНЕГОВИК",
    tabooRows: ["Снег", "Морковь", "Зима", "Холод"],
    santaRows: ["Подарок", "Борода", "Олени", "Снегурочка"],
    foreheadWord: "ДЕД МОРОЗ",
    team: "КОМАНДА А",
    secret: "СЕКРЕТНО",
    agent: "АГЕНТ 03",
    youTop: "ТЫ",
    youBig: "САМОЗВАНЕЦ",
    forehead: "Слово на лбу",
  },
  ai: {
    eyebrow: "AI Studio",
    title: "Напиши тему. Получи колоду.",
    body: "Ваши шутки, любимый сериал, корпоратив. Напиши, и ИИ за секунды соберёт колоду для игры.",
    ready: "Колода готова",
    hint: "Играется во всех 3 режимах",
    examplesLabel: "Игроки создают",
    topics: ["Новогоднее настроение", "Фильмы ужасов", "Знаменитости", "Формула-1", "Новые фильмы"],
    cta: "Создай колоду",
  },
  xmas: {
    eyebrow: "Новогоднее событие",
    deck: "Новогоднее настроение",
    body: "Праздничное настроение, подарки и зимняя классика. Бесплатная сезонная колода для всех, во всех 3 режимах.",
    free: "Бесплатно",
    words: ["Снеговик", "Ёлка", "Мандарин", "Сани"],
    cta: "Играть бесплатно",
    guide: "Идеи для вечеринки",
    themeTitle: "Новогодняя тема",
    themeBody: "Снегопад, тёплые огни и фиолетовая зимняя ночь во всём приложении.",
    giftTitle: "Твой новогодний подарок",
    giftBody: "Все колоды бесплатно 3 дня. Затем еженедельный план.",
    faqQ: "Во что поиграть компанией на Новый год?",
    faqA: "Бесплатная колода «Новогоднее настроение» в Tadado полна слов вроде Снеговик, Ёлка и Мандарин. Играй в Запретные слова, Слово на лбу или Самозванца на одном телефоне, без карточек и рекламы. Или напиши любую тему, и ИИ за секунды создаст новую колоду.",
  },
  pitch: {
    title: "Надоели настольные игры?",
    body: "Купи Tadado один раз, и веселье всегда с тобой: где угодно, на любом языке, в любой момент. 3 игровых режима на одном телефоне. Ни коробки, ни потерянных карточек, ни подготовки.",
    perks: ["Навсегда: купи один раз", "На всех твоих устройствах", "Играй на 17 языках", "3 режима на одном телефоне"],
  },
  modesTitle: "Три способа играть",
  modesMore: "Как играть",
  final: { title: "Игровой вечер начинается здесь.", body: "Один телефон. Любая тема. Начни с 3 бесплатных дней." },
};

const el: HomeCopy = {
  meta: {
    title: "Tadado: παιχνίδι λέξεων με AI για πάρτι",
    description:
      "Όποιο θέμα θες. Το AI φτιάχνει το παιχνίδι λέξεων. Απαγορευμένες λέξεις, Heads Up και Απατεώνας με φίλους σε ένα κινητό. Δωρεάν χριστουγεννιάτικη τράπουλα.",
  },
  pill: "Νέο: δωρεάν χριστουγεννιάτικη τράπουλα",
  head: ["Όποιο θέμα θες.", "Το {AI} φτιάχνει", "το παιχνίδι."],
  subLead: "Μετά παίξ’ το με",
  subBold: "φίλους.",
  intro:
    "Γράψε ένα θέμα και το AI το κάνει τράπουλα σε δευτερόλεπτα. Παίξε Απαγορευμένες λέξεις, Heads Up ή Απατεώνα σε ένα κινητό.",
  storeNote: "3 ημέρες δωρεάν, όλες οι τράπουλες · iPhone και Android · Χωρίς διαφημίσεις",
  rating: "5.0 στο App Store",
  phones: {
    tabooWord: "ΧΙΟΝΑΝΘΡΩΠΟΣ",
    tabooRows: ["Χιόνι", "Καρότο", "Χειμώνας", "Κρύο"],
    santaRows: ["Δώρο", "Γένια", "Τάρανδος", "Καμινάδα"],
    foreheadWord: "ΑΓΙΟΣ ΒΑΣΙΛΗΣ",
    team: "ΟΜΑΔΑ Α",
    secret: "ΑΚΡΩΣ ΑΠΟΡΡΗΤΟ",
    agent: "ΠΡΑΚΤΟΡΑΣ 03",
    youTop: "ΕΣΥ ΕΙΣΑΙ Ο",
    youBig: "ΑΠΑΤΕΩΝΑΣ",
    forehead: "Μάντεψε στο μέτωπο",
  },
  ai: {
    eyebrow: "AI Studio",
    title: "Γράψε θέμα. Πάρε τράπουλα.",
    body: "Τα αστεία της παρέας, η αγαπημένη σου σειρά, το πάρτι του γραφείου. Γράψ’ το και το AI φτιάχνει τράπουλα σε δευτερόλεπτα.",
    ready: "Η τράπουλα είναι έτοιμη",
    hint: "Παίζεται και στα 3 modes",
    examplesLabel: "Οι παίκτες φτιάχνουν",
    topics: ["Πνεύμα των Γιορτών", "Ταινίες τρόμου", "Διάσημοι", "Formula 1", "Νέες ταινίες"],
    cta: "Φτιάξε την τράπουλά σου",
  },
  xmas: {
    eyebrow: "Γιορτινό event",
    deck: "Χριστουγεννιάτικη διάθεση",
    body: "Γιορτινή διάθεση, δώρα και χειμωνιάτικα κλασικά. Δωρεάν εποχική τράπουλα για όλους, και στα 3 modes.",
    free: "Δωρεάν",
    words: ["Χιονάνθρωπος", "Γκι", "Μελομακάρονο", "Έλκηθρο"],
    cta: "Παίξε δωρεάν",
    guide: "Ιδέες για πάρτι",
    themeTitle: "Γιορτινό θέμα",
    themeBody: "Χιόνι, ζεστά φώτα και μια μωβ χειμωνιάτικη νύχτα σε όλη την εφαρμογή.",
    giftTitle: "Το γιορτινό σου δώρο",
    giftBody: "Όλες οι τράπουλες δωρεάν για 3 ημέρες. Μετά εβδομαδιαίο πλάνο.",
    faqQ: "Ποιο ομαδικό παιχνίδι ταιριάζει σε χριστουγεννιάτικο πάρτι;",
    faqA: "Η δωρεάν τράπουλα «Χριστουγεννιάτικη διάθεση» του Tadado έχει λέξεις όπως Χιονάνθρωπος, Γκι και Έλκηθρο. Παίξ’ την ως Απαγορευμένες λέξεις, Heads Up ή Απατεώνα σε ένα κινητό, χωρίς κάρτες και διαφημίσεις. Ή γράψε ένα θέμα και το AI φτιάχνει νέα τράπουλα σε δευτερόλεπτα.",
  },
  pitch: {
    title: "Βαρέθηκες τα επιτραπέζια;",
    body: "Αγόρασε το Tadado μία φορά και η διασκέδαση είναι δική σου: παντού, σε κάθε γλώσσα, όποτε θες. 3 τρόποι παιχνιδιού σε ένα κινητό. Χωρίς κουτί, χωρίς χαμένες κάρτες, χωρίς στήσιμο.",
    perks: ["Εφ' όρου ζωής: μία αγορά, για πάντα", "Δικό σου σε όλες τις συσκευές", "Παίξε σε 17 γλώσσες", "3 τρόποι σε ένα κινητό"],
  },
  modesTitle: "Τρεις τρόποι να παίξεις",
  modesMore: "Πώς παίζεται",
  final: { title: "Η βραδιά παιχνιδιών ξεκινά εδώ.", body: "Ένα κινητό. Όποιο θέμα θες. Ξεκίνα με 3 ημέρες δωρεάν." },
};

const ar: HomeCopy = {
  meta: {
    title: "Tadado: لعبة كلمات بالذكاء الاصطناعي للحفلات",
    description:
      "اختر أي موضوع والذكاء الاصطناعي يصنع لعبة الكلمات. الكلمات الممنوعة وتخمين الجبين والمحتال مع الأصدقاء على هاتف واحد. مجموعة الميلاد مجانًا. بدون إعلانات.",
  },
  pill: "جديد: مجموعة روح الميلاد مجانًا",
  head: ["اختر أي موضوع،", "{الذكاء الاصطناعي}", "يصنع اللعبة."],
  subLead: "ثم العبها مع",
  subBold: "أصدقائك.",
  intro:
    "اكتب أي موضوع وسيحوّله الذكاء الاصطناعي إلى مجموعة في ثوانٍ. العبها كالكلمات الممنوعة أو تخمين الجبين أو المحتال على هاتف واحد.",
  storeNote: "3 أيام مجانًا لكل المجموعات · iPhone وAndroid · بدون إعلانات",
  rating: "5.0 على App Store",
  phones: {
    tabooWord: "رجل الثلج",
    tabooRows: ["ثلج", "جزرة", "شتاء", "برد"],
    santaRows: ["هدية", "لحية", "رنة", "مدخنة"],
    foreheadWord: "بابا نويل",
    team: "فريق أ",
    secret: "سري للغاية",
    agent: "العميل 03",
    youTop: "أنت",
    youBig: "المحتال",
    forehead: "تخمين الجبين",
  },
  ai: {
    eyebrow: "AI Studio",
    title: "اكتب موضوعًا. احصل على مجموعة.",
    body: "نكات الشلة، مسلسلك المفضل، حفلة العمل. اكتبه وسيبني الذكاء الاصطناعي مجموعة جاهزة للعب في ثوانٍ.",
    ready: "المجموعة جاهزة",
    hint: "تُلعب في الأنماط الثلاثة",
    examplesLabel: "اللاعبون يصنعون",
    topics: ["روح رأس السنة", "أفلام الرعب", "المشاهير", "الفورمولا 1", "أفلام جديدة"],
    cta: "اصنع مجموعتك",
  },
  xmas: {
    eyebrow: "فعالية الأعياد",
    deck: "روح الميلاد",
    body: "بهجة الأعياد والهدايا وكلاسيكيات الشتاء. مجموعة موسمية مجانية للجميع في الأنماط الثلاثة.",
    free: "مجاني",
    words: ["رجل الثلج", "شجرة الميلاد", "كعك الزنجبيل", "زلاجة"],
    cta: "العب مجانًا",
    guide: "أفكار للحفلة",
    themeTitle: "ثيم روح الميلاد",
    themeBody: "ثلج يتساقط وأضواء دافئة وليلة شتوية بنفسجية في التطبيق كله.",
    giftTitle: "هدية الأعياد",
    giftBody: "كل المجموعات مجانًا لمدة 3 أيام، ثم اشتراك أسبوعي.",
    faqQ: "ما لعبة جماعية مناسبة لحفلة رأس السنة؟",
    faqA: "مجموعة روح الميلاد المجانية في Tadado مليئة بكلمات مثل رجل الثلج وشجرة الميلاد والزلاجة. العبها كالكلمات الممنوعة أو تخمين الجبين أو المحتال على هاتف واحد بدون بطاقات أو إعلانات. أو اكتب أي موضوع وسيصنع الذكاء الاصطناعي مجموعة جديدة في ثوانٍ.",
  },
  pitch: {
    title: "مللت من ألعاب الطاولة؟",
    body: "اشترِ Tadado مرة واحدة والمتعة لك: في أي مكان وبأي لغة وفي أي وقت. ثلاثة أنماط لعب على هاتف واحد. بلا علبة ولا بطاقات ضائعة ولا تجهيز.",
    perks: ["مدى الحياة: ادفع مرة واحدة للأبد", "لك على كل أجهزتك", "العب بـ17 لغة", "3 أنماط على هاتف واحد"],
  },
  modesTitle: "ثلاث طرق للعب",
  modesMore: "طريقة اللعب",
  final: { title: "ليلة الألعاب تبدأ هنا.", body: "هاتف واحد. أي موضوع. ابدأ بـ3 أيام مجانًا." },
};

const zh: HomeCopy = {
  meta: {
    title: "Tadado：AI 派对猜词游戏 | 任意话题一键成局",
    description:
      "任意话题，AI 秒变猜词游戏。禁词挑战、额头猜词和卧底，一部手机和朋友一起玩。免费圣诞卡组，无广告，iOS 与 Android 可用。",
  },
  pill: "新：免费圣诞氛围卡组",
  head: ["任意话题", "{AI} 秒变", "猜词游戏"],
  subLead: "然后和",
  subBold: "朋友一起玩！",
  intro: "输入任意主题，AI 几秒生成卡组。用一部手机玩禁词挑战、额头猜词或卧底。",
  storeNote: "所有卡组免费 3 天 · iPhone 与 Android · 无广告",
  rating: "App Store 5.0 分",
  phones: {
    tabooWord: "雪人",
    tabooRows: ["雪", "胡萝卜", "冬天", "寒冷"],
    santaRows: ["礼物", "胡子", "驯鹿", "烟囱"],
    foreheadWord: "圣诞老人",
    team: "A 队",
    secret: "绝密",
    agent: "特工 03",
    youTop: "你是",
    youBig: "卧底",
    forehead: "额头猜词",
  },
  ai: {
    eyebrow: "AI Studio",
    title: "输入主题，卡组即成。",
    body: "朋友间的梗、最爱的剧、公司派对。写下来，AI 几秒就做出可玩的卡组。",
    ready: "卡组已就绪",
    hint: "3 种模式都能玩",
    examplesLabel: "玩家正在创建",
    topics: ["新年氛围", "恐怖电影", "名人", "F1 赛车", "热映电影"],
    cta: "创建你的卡组",
  },
  xmas: {
    eyebrow: "节日活动",
    deck: "圣诞氛围",
    body: "节日欢乐、礼物和冬季经典。人人可玩的免费季节卡组，支持 3 种模式。",
    free: "免费",
    words: ["雪人", "圣诞树", "姜饼", "雪橇"],
    cta: "免费开玩",
    guide: "派对点子",
    themeTitle: "圣诞主题",
    themeBody: "飘雪、暖光和紫色冬夜，覆盖整个应用。",
    giftTitle: "你的节日礼物",
    giftBody: "所有卡组免费畅玩 3 天，之后按周订阅。",
    faqQ: "圣诞聚会适合玩什么多人游戏？",
    faqA: "Tadado 的免费“圣诞氛围”卡组收录雪人、圣诞树、姜饼等节日词语。用一部手机玩禁词挑战、额头猜词或卧底，无需卡牌，没有广告。你也可以输入任意主题，AI 几秒生成新卡组。",
  },
  pitch: {
    title: "玩腻了桌游？",
    body: "Tadado 一次购买，乐趣随身：随时随地，任何语言。一部手机，3 种玩法。没有盒子，不丢卡牌，无需准备。",
    perks: ["终身版：一次购买，永久拥有", "所有设备通用", "支持 17 种语言", "一部手机 3 种玩法"],
  },
  modesTitle: "三种玩法",
  modesMore: "玩法说明",
  final: { title: "游戏之夜从这里开始。", body: "一部手机，任意话题，先免费玩 3 天。" },
};

const ja: HomeCopy = {
  meta: {
    title: "Tadado：AIでつくるパーティー言葉ゲーム",
    description:
      "どんなテーマでも、AIが言葉ゲームに。禁止ワード、おでこ当て、インポスターをスマホ1台で友だちと。クリスマスデッキ無料、広告なし。",
  },
  pill: "新登場：クリスマスデッキ無料",
  head: ["どんなテーマも", "{AI} が一瞬で", "言葉ゲームに"],
  subLead: "あとは",
  subBold: "友だちと遊ぶだけ。",
  intro: "テーマを入力するだけでAIが数秒でデッキを作成。禁止ワード、おでこ当て、インポスターをスマホ1台で。",
  storeNote: "全デッキ3日間無料 · iPhone・Android · 広告なし",
  rating: "App Storeで5.0",
  phones: {
    tabooWord: "雪だるま",
    tabooRows: ["雪", "にんじん", "冬", "寒い"],
    santaRows: ["プレゼント", "ひげ", "トナカイ", "えんとつ"],
    foreheadWord: "サンタクロース",
    team: "チームA",
    secret: "極秘",
    agent: "エージェント03",
    youTop: "あなたは",
    youBig: "インポスター",
    forehead: "おでこ当て",
  },
  ai: {
    eyebrow: "AI Studio",
    title: "テーマを書けば、デッキ完成。",
    body: "仲間内のネタ、好きなドラマ、会社のパーティー。書くだけでAIが数秒で遊べるデッキを作ります。",
    ready: "デッキ完成",
    hint: "3つのモードで遊べる",
    examplesLabel: "みんなが作っているテーマ",
    topics: ["ホリデー気分", "ホラー映画", "有名人", "F1", "最新映画"],
    cta: "デッキを作る",
  },
  xmas: {
    eyebrow: "ホリデーイベント",
    deck: "クリスマスムード",
    body: "ホリデーの楽しさ、プレゼント、冬の定番。みんなで遊べる無料の季節デッキ、3モード対応。",
    free: "無料",
    words: ["雪だるま", "ツリー", "ジンジャーブレッド", "そり"],
    cta: "無料で遊ぶ",
    guide: "パーティーのアイデア",
    themeTitle: "クリスマステーマ",
    themeBody: "雪、あたたかな光、紫の冬の夜がアプリ全体に。",
    giftTitle: "ホリデーギフト",
    giftBody: "全デッキ3日間無料。その後は週額プラン。",
    faqQ: "クリスマスパーティーにおすすめのみんなで遊べるゲームは？",
    faqA: "Tadadoの無料デッキ「クリスマスムード」には雪だるま、ツリー、そりなどの言葉がたっぷり。禁止ワード、おでこ当て、インポスターとしてスマホ1台で遊べます。カード不要、広告なし。テーマを入力すればAIが数秒で新しいデッキも作ります。",
  },
  pitch: {
    title: "ボードゲームに飽きた？",
    body: "Tadadoは一度買えばずっと楽しめる。どこでも、どの言語でも、いつでも。スマホ1台で3つのゲームモード。箱もカードの紛失も準備もいらない。",
    perks: ["買い切り：一度買えばずっと", "すべての端末で使える", "17言語でプレイ", "スマホ1台で3モード"],
  },
  modesTitle: "3つの遊び方",
  modesMore: "遊び方",
  final: { title: "ゲームナイトはここから。", body: "スマホ1台。テーマは自由。まずは3日間無料。" },
};

const ko: HomeCopy = {
  meta: {
    title: "Tadado: AI 파티 단어 게임 | 어떤 주제든 한 번에",
    description:
      "어떤 주제든 AI가 단어 게임으로. 금지어 게임, 이마 퀴즈, 임포스터를 폰 하나로 친구들과. 크리스마스 덱 무료, 광고 없음. iOS·Android.",
  },
  pill: "신규: 크리스마스 무드 덱 무료",
  head: ["어떤 주제든", "{AI} 한 번에", "게임 완성!"],
  subLead: "그다음",
  subBold: "친구들과 플레이!",
  intro: "주제만 입력하면 AI가 몇 초 만에 덱을 만들어요. 금지어 게임, 이마 퀴즈, 임포스터를 폰 하나로 즐기세요.",
  storeNote: "모든 덱 3일 무료 · iPhone·Android · 광고 없음",
  rating: "App Store 5.0",
  phones: {
    tabooWord: "눈사람",
    tabooRows: ["눈", "당근", "겨울", "추위"],
    santaRows: ["선물", "수염", "순록", "굴뚝"],
    foreheadWord: "산타클로스",
    team: "A팀",
    secret: "극비",
    agent: "요원 03",
    youTop: "당신은",
    youBig: "임포스터",
    forehead: "이마 퀴즈",
  },
  ai: {
    eyebrow: "AI Studio",
    title: "주제를 쓰면, 덱 완성.",
    body: "우리끼리 밈, 좋아하는 드라마, 회사 파티. 적기만 하면 AI가 몇 초 만에 플레이할 덱을 만들어요.",
    ready: "덱 완성",
    hint: "3가지 모드 모두 플레이",
    examplesLabel: "플레이어들이 만드는 중",
    topics: ["크리스마스 감성", "공포 영화", "연예인", "F1", "최신 영화"],
    cta: "내 덱 만들기",
  },
  xmas: {
    eyebrow: "홀리데이 이벤트",
    deck: "크리스마스 무드",
    body: "연말 분위기, 선물, 겨울 클래식. 모두를 위한 무료 시즌 덱, 3가지 모드 지원.",
    free: "무료",
    words: ["눈사람", "트리", "진저브레드", "썰매"],
    cta: "무료로 플레이",
    guide: "파티 아이디어",
    themeTitle: "크리스마스 테마",
    themeBody: "눈송이, 따뜻한 조명, 보랏빛 겨울밤이 앱 전체에.",
    giftTitle: "홀리데이 선물",
    giftBody: "모든 덱 3일 무료. 이후 주간 플랜.",
    faqQ: "크리스마스 파티에 좋은 단체 게임은?",
    faqA: "Tadado의 무료 덱 '크리스마스 무드'에는 눈사람, 트리, 썰매 같은 단어가 가득해요. 금지어 게임, 이마 퀴즈, 임포스터로 폰 하나에서 플레이하세요. 카드도 광고도 없어요. 주제를 입력하면 AI가 몇 초 만에 새 덱도 만들어요.",
  },
  pitch: {
    title: "보드게임이 지겨워졌나요?",
    body: "Tadado는 한 번 구매로 끝. 어디서든, 어떤 언어로든, 언제든 즐기세요. 폰 하나로 3가지 게임 모드. 상자도, 잃어버릴 카드도, 준비도 필요 없어요.",
    perks: ["평생 이용권: 한 번 구매로 영원히", "모든 기기에서 사용", "17개 언어로 플레이", "폰 하나로 3가지 모드"],
  },
  modesTitle: "세 가지 플레이 방식",
  modesMore: "플레이 방법",
  final: { title: "게임 나이트는 여기서 시작.", body: "폰 하나. 어떤 주제든. 3일 무료로 시작하세요." },
};

const hi: HomeCopy = {
  meta: {
    title: "Tadado: पार्टी के लिए AI वर्ड गेम",
    description:
      "कोई भी विषय, AI बनाए वर्ड गेम। Forbidden Words, Heads Up और Imposter दोस्तों के साथ एक फ़ोन पर। क्रिसमस डेक मुफ़्त। कोई विज्ञापन नहीं।",
  },
  pill: "नया: क्रिसमस डेक मुफ़्त",
  head: ["कोई भी विषय।", "{AI} बनाए", "वर्ड गेम।"],
  subLead: "फिर खेलें",
  subBold: "दोस्तों के साथ।",
  intro: "कोई भी विषय लिखें, AI पलों में डेक बना देगा। एक ही फ़ोन पर Forbidden Words, Heads Up या Imposter खेलें।",
  storeNote: "3 दिन सभी डेक मुफ़्त · iPhone और Android · कोई विज्ञापन नहीं",
  rating: "App Store पर 5.0",
  phones: {
    tabooWord: "स्नोमैन",
    tabooRows: ["बर्फ़", "गाजर", "सर्दी", "ठंड"],
    santaRows: ["तोहफ़ा", "दाढ़ी", "रेनडियर", "चिमनी"],
    foreheadWord: "सांता क्लॉज़",
    team: "टीम A",
    secret: "टॉप सीक्रेट",
    agent: "एजेंट 03",
    youTop: "आप हैं",
    youBig: "इम्पोस्टर",
    forehead: "माथे पर अंदाज़ा",
  },
  ai: {
    eyebrow: "AI Studio",
    title: "विषय लिखें। डेक पाएं।",
    body: "दोस्तों के जोक्स, पसंदीदा शो, ऑफ़िस पार्टी। लिखिए और AI पलों में खेलने लायक डेक बना देगा।",
    ready: "डेक तैयार",
    hint: "तीनों मोड में खेलें",
    examplesLabel: "खिलाड़ी बना रहे हैं",
    topics: ["नए साल की रौनक", "हॉरर फ़िल्में", "सेलिब्रिटी", "फ़ॉर्मूला 1", "नई फ़िल्में"],
    cta: "अपना डेक बनाएं",
  },
  xmas: {
    eyebrow: "हॉलिडे इवेंट",
    deck: "क्रिसमस का जादू",
    body: "त्योहार की खुशी, तोहफ़े और सर्दियों के क्लासिक। सबके लिए मुफ़्त सीज़नल डेक, तीनों मोड में।",
    free: "मुफ़्त",
    words: ["स्नोमैन", "क्रिसमस ट्री", "जिंजरब्रेड", "स्लेज"],
    cta: "मुफ़्त खेलें",
    guide: "पार्टी आइडियाज़",
    themeTitle: "क्रिसमस थीम",
    themeBody: "बर्फ़बारी, गर्म रोशनी और पूरे ऐप में बैंगनी सर्द रात।",
    giftTitle: "आपका हॉलिडे तोहफ़ा",
    giftBody: "3 दिन सभी डेक मुफ़्त। फिर साप्ताहिक प्लान।",
    faqQ: "क्रिसमस पार्टी के लिए अच्छा ग्रुप गेम कौन सा है?",
    faqA: "Tadado का मुफ़्त 'क्रिसमस का जादू' डेक स्नोमैन, क्रिसमस ट्री, जिंजरब्रेड जैसे शब्दों से भरा है। इसे Forbidden Words, Heads Up या Imposter के रूप में एक फ़ोन पर खेलें, बिना कार्ड और विज्ञापन के। या कोई भी विषय लिखें, AI पलों में नया डेक बना देगा।",
  },
  pitch: {
    title: "बोर्ड गेम्स से ऊब गए?",
    body: "Tadado एक बार खरीदें और मज़ा हमेशा आपका: कहीं भी, किसी भी भाषा में, कभी भी। एक फ़ोन पर 3 गेम मोड। न डिब्बा, न खोए कार्ड, न कोई तैयारी।",
    perks: ["लाइफ़टाइम: एक बार खरीदें, हमेशा के लिए", "आपके हर डिवाइस पर", "17 भाषाओं में खेलें", "एक फ़ोन, 3 गेम मोड"],
  },
  modesTitle: "खेलने के तीन तरीके",
  modesMore: "कैसे खेलें",
  final: { title: "गेम नाइट यहीं से शुरू।", body: "एक फ़ोन। कोई भी विषय। 3 दिन मुफ़्त से शुरू करें।" },
};

const id: HomeCopy = {
  meta: {
    title: "Tadado: Game Kata AI untuk Pesta",
    description:
      "Topik apa saja, AI membuat game katanya. Main Kata Terlarang, Heads Up dan Imposter bareng teman di satu HP. Dek Natal gratis. Tanpa iklan. iOS & Android.",
  },
  pill: "Baru: dek Semangat Natal gratis",
  head: ["Topik apa saja.", "{AI} membuat", "game katanya."],
  subLead: "Lalu mainkan bareng",
  subBold: "teman.",
  intro: "Tulis topik apa saja dan AI menjadikannya dek dalam hitungan detik. Mainkan sebagai Kata Terlarang, Heads Up atau Imposter di satu HP.",
  storeNote: "3 hari gratis, semua dek · iPhone dan Android · Tanpa iklan",
  rating: "5.0 di App Store",
  phones: {
    tabooWord: "MANUSIA SALJU",
    tabooRows: ["Salju", "Wortel", "Musim dingin", "Dingin"],
    santaRows: ["Hadiah", "Janggut", "Rusa kutub", "Cerobong"],
    foreheadWord: "SINTERKLAS",
    team: "TIM A",
    secret: "RAHASIA",
    agent: "AGEN 03",
    youTop: "KAMU ADALAH",
    youBig: "IMPOSTER",
    forehead: "Tebak di Dahi",
  },
  ai: {
    eyebrow: "AI Studio",
    title: "Tulis topik. Dek jadi.",
    body: "Lelucon geng, serial favoritmu, pesta kantor. Tulis saja dan AI membuat dek siap main dalam hitungan detik.",
    ready: "Dek siap",
    hint: "Bisa dimainkan di 3 mode",
    examplesLabel: "Pemain sedang membuat",
    topics: ["Semangat Liburan", "Film Horor", "Selebriti", "Formula 1", "Film Terbaru"],
    cta: "Buat dekmu",
  },
  xmas: {
    eyebrow: "Event liburan",
    deck: "Semangat Natal",
    body: "Keceriaan liburan, hadiah dan klasik musim dingin. Dek musiman gratis untuk semua, di 3 mode.",
    free: "Gratis",
    words: ["Manusia salju", "Pohon Natal", "Kue jahe", "Kereta salju"],
    cta: "Main gratis",
    guide: "Ide pesta",
    themeTitle: "Tema Natal",
    themeBody: "Salju turun, lampu hangat dan malam musim dingin ungu di seluruh aplikasi.",
    giftTitle: "Hadiah liburanmu",
    giftBody: "Semua dek gratis 3 hari. Lalu paket mingguan.",
    faqQ: "Game grup apa yang seru untuk pesta Natal?",
    faqA: "Dek gratis Semangat Natal dari Tadado penuh kata seperti Manusia salju, Pohon Natal dan Kue jahe. Mainkan sebagai Kata Terlarang, Heads Up atau Imposter di satu HP, tanpa kartu dan tanpa iklan. Atau tulis topik apa saja dan AI membuat dek baru dalam hitungan detik.",
  },
  pitch: {
    title: "Bosan dengan board game?",
    body: "Beli Tadado sekali dan keseruannya milikmu: di mana saja, dalam bahasa apa saja, kapan saja. 3 mode permainan di satu HP. Tanpa kotak, tanpa kartu hilang, tanpa persiapan.",
    perks: ["Seumur Hidup: beli sekali, selamanya", "Milikmu di semua perangkat", "Main dalam 17 bahasa", "3 mode di satu HP"],
  },
  modesTitle: "Tiga cara bermain",
  modesMore: "Cara bermain",
  final: { title: "Malam game dimulai di sini.", body: "Satu HP. Topik apa saja. Mulai dengan 3 hari gratis." },
};

const vi: HomeCopy = {
  meta: {
    title: "Tadado: Game đoán từ AI cho tiệc",
    description:
      "Chủ đề bất kỳ, AI tạo game đoán từ. Chơi Từ cấm, Heads Up và Kẻ mạo danh cùng bạn bè trên một điện thoại. Bộ bài Giáng Sinh miễn phí. Không quảng cáo.",
  },
  pill: "Mới: bộ bài Giáng Sinh miễn phí",
  head: ["Chủ đề bất kỳ.", "{AI} tạo ra", "game đoán từ."],
  subLead: "Rồi chơi cùng",
  subBold: "bạn bè.",
  intro: "Nhập chủ đề bất kỳ, AI biến nó thành bộ bài trong vài giây. Chơi Từ cấm, Heads Up hoặc Kẻ mạo danh trên một điện thoại.",
  storeNote: "3 ngày miễn phí mọi bộ bài · iPhone và Android · Không quảng cáo",
  rating: "5.0 trên App Store",
  phones: {
    tabooWord: "NGƯỜI TUYẾT",
    tabooRows: ["Tuyết", "Cà rốt", "Mùa đông", "Lạnh"],
    santaRows: ["Quà", "Râu", "Tuần lộc", "Ống khói"],
    foreheadWord: "ÔNG GIÀ NOEL",
    team: "ĐỘI A",
    secret: "TUYỆT MẬT",
    agent: "ĐẶC VỤ 03",
    youTop: "BẠN LÀ",
    youBig: "KẺ MẠO DANH",
    forehead: "Đoán trên trán",
  },
  ai: {
    eyebrow: "AI Studio",
    title: "Nhập chủ đề. Có bộ bài.",
    body: "Câu đùa của nhóm, phim yêu thích, tiệc công ty. Viết ra và AI tạo bộ bài chơi được trong vài giây.",
    ready: "Bộ bài đã sẵn sàng",
    hint: "Chơi được ở cả 3 chế độ",
    examplesLabel: "Người chơi đang tạo",
    topics: ["Không khí Giáng sinh", "Phim kinh dị", "Người nổi tiếng", "Công thức 1", "Phim mới"],
    cta: "Tạo bộ bài của bạn",
  },
  xmas: {
    eyebrow: "Sự kiện lễ hội",
    deck: "Tinh thần Giáng Sinh",
    body: "Không khí lễ hội, quà tặng và kinh điển mùa đông. Bộ bài theo mùa miễn phí cho mọi người, ở cả 3 chế độ.",
    free: "Miễn phí",
    words: ["Người tuyết", "Cây thông", "Bánh gừng", "Xe trượt tuyết"],
    cta: "Chơi miễn phí",
    guide: "Ý tưởng cho bữa tiệc",
    themeTitle: "Giao diện Giáng Sinh",
    themeBody: "Tuyết rơi, ánh đèn ấm và đêm đông tím trên toàn ứng dụng.",
    giftTitle: "Quà lễ hội của bạn",
    giftBody: "Mọi bộ bài miễn phí 3 ngày. Sau đó gói theo tuần.",
    faqQ: "Trò chơi nhóm nào hợp cho tiệc Giáng Sinh?",
    faqA: "Bộ bài miễn phí Tinh thần Giáng Sinh của Tadado có các từ như Người tuyết, Cây thông và Bánh gừng. Chơi như Từ cấm, Heads Up hoặc Kẻ mạo danh trên một điện thoại, không cần bài giấy, không quảng cáo. Hoặc nhập chủ đề bất kỳ, AI tạo bộ bài mới trong vài giây.",
  },
  pitch: {
    title: "Chán board game rồi?",
    body: "Mua Tadado một lần, niềm vui là của bạn: ở bất cứ đâu, bằng mọi ngôn ngữ, bất cứ lúc nào. 3 chế độ chơi trên một điện thoại. Không hộp, không mất thẻ, không cần chuẩn bị.",
    perks: ["Trọn đời: mua một lần, dùng mãi", "Dùng trên mọi thiết bị", "Chơi bằng 17 ngôn ngữ", "3 chế độ trên một điện thoại"],
  },
  modesTitle: "Ba cách chơi",
  modesMore: "Cách chơi",
  final: { title: "Đêm trò chơi bắt đầu từ đây.", body: "Một điện thoại. Chủ đề bất kỳ. Bắt đầu với 3 ngày miễn phí." },
};

const pl: HomeCopy = {
  meta: {
    title: "Tadado: gra słowna z AI na imprezy",
    description:
      "Dowolny temat, AI tworzy grę słowną. Zakazane słowa, Heads Up i Oszust ze znajomymi na jednym telefonie. Darmowa talia świąteczna. Bez reklam.",
  },
  pill: "Nowość: darmowa talia świąteczna",
  head: ["Dowolny temat.", "{AI} tworzy", "grę słowną."],
  subLead: "Potem zagraj ze",
  subBold: "znajomymi.",
  intro: "Wpisz dowolny temat, a AI w kilka sekund zrobi z niego talię. Graj w Zakazane słowa, Heads Up albo Oszusta na jednym telefonie.",
  storeNote: "3 dni za darmo, wszystkie talie · iPhone i Android · Bez reklam",
  rating: "5,0 w App Store",
  phones: {
    tabooWord: "BAŁWAN",
    tabooRows: ["Śnieg", "Marchewka", "Zima", "Zimno"],
    santaRows: ["Prezent", "Broda", "Renifer", "Komin"],
    foreheadWord: "ŚWIĘTY MIKOŁAJ",
    team: "DRUŻYNA A",
    secret: "ŚCIŚLE TAJNE",
    agent: "AGENT 03",
    youTop: "JESTEŚ",
    youBig: "OSZUSTEM",
    forehead: "Zgadnij z czoła",
  },
  ai: {
    eyebrow: "AI Studio",
    title: "Wpisz temat. Masz talię.",
    body: "Wasze żarty, ulubiony serial, firmowa impreza. Wpisz, a AI w kilka sekund zbuduje talię do gry.",
    ready: "Talia gotowa",
    hint: "Grywalna we wszystkich 3 trybach",
    examplesLabel: "Gracze tworzą",
    topics: ["Magia Świąt", "Horrory", "Celebryci", "Formuła 1", "Nowe filmy"],
    cta: "Stwórz swoją talię",
  },
  xmas: {
    eyebrow: "Wydarzenie świąteczne",
    deck: "Nastrój świąteczny",
    body: "Świąteczna radość, prezenty i zimowe klasyki. Darmowa sezonowa talia dla każdego, we wszystkich 3 trybach.",
    free: "Za darmo",
    words: ["Bałwan", "Jemioła", "Piernik", "Sanie"],
    cta: "Graj za darmo",
    guide: "Pomysły na imprezę",
    themeTitle: "Motyw świąteczny",
    themeBody: "Padający śnieg, ciepłe światła i fioletowa zimowa noc w całej aplikacji.",
    giftTitle: "Twój świąteczny prezent",
    giftBody: "Wszystkie talie za darmo przez 3 dni. Potem plan tygodniowy.",
    faqQ: "Jaka gra grupowa sprawdzi się na świątecznej imprezie?",
    faqA: "Darmowa talia Nastrój świąteczny w Tadado jest pełna słów jak Bałwan, Jemioła i Piernik. Graj w Zakazane słowa, Heads Up lub Oszusta na jednym telefonie, bez kart i reklam. Możesz też wpisać dowolny temat, a AI w kilka sekund stworzy nową talię.",
  },
  pitch: {
    title: "Masz dość gier planszowych?",
    body: "Kup Tadado raz, a zabawa jest twoja: wszędzie, w każdym języku, o każdej porze. 3 tryby gry na jednym telefonie. Bez pudełka, bez zgubionych kart, bez przygotowań.",
    perks: ["Dożywotni: płacisz raz, na zawsze", "Twoje na każdym urządzeniu", "Graj w 17 językach", "3 tryby na jednym telefonie"],
  },
  modesTitle: "Trzy sposoby gry",
  modesMore: "Jak grać",
  final: { title: "Wieczór gier zaczyna się tutaj.", body: "Jeden telefon. Dowolny temat. Zacznij od 3 dni za darmo." },
};

export const HOME_COPY: Record<Locale, HomeCopy> = {
  en,
  tr,
  es,
  "pt-BR": ptBR,
  fr,
  de,
  zh,
  hi,
  id,
  vi,
  ar,
  ru,
  ja,
  ko,
  it,
  pl,
  el,
};

export function getHomeCopy(locale: Locale): HomeCopy {
  return HOME_COPY[locale] ?? en;
}

/** Writing system of the headline, so the right display face is used (Allo is Latin-only). */
export function headlineScript(locale: Locale): "latin" | "cyrgreek" | "arabic" | "cjk" | "devanagari" {
  if (locale === "ru" || locale === "el") return "cyrgreek";
  if (locale === "ar") return "arabic";
  if (locale === "zh" || locale === "ja" || locale === "ko") return "cjk";
  if (locale === "hi") return "devanagari";
  return "latin";
}
