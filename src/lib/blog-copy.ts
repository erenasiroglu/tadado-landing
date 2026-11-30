import type { ArticleId } from "@/lib/article-registry";
import type { Locale } from "@/lib/i18n-config";

/** Topic buckets used on /blog (anchor sections), post pills and related posts. */
export const BLOG_CATEGORIES = ["how-to", "word-lists", "game-night", "seasonal", "ai"] as const;
export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

/** Default category per article; a post can override it with `category:` front matter. */
export const ARTICLE_CATEGORY: Record<ArticleId, BlogCategory> = {
  "how-to-play-taboo": "how-to",
  "how-to-play-heads-up": "how-to",
  "how-to-play-imposter": "how-to",
  "taboo-vs-heads-up": "how-to",
  "play-taboo-online": "how-to",
  "word-guessing-game": "game-night",
  "best-party-games": "game-night",
  "game-night-ideas": "game-night",
  "games-to-play-with-friends": "game-night",
  "icebreaker-games": "game-night",
  "word-games-like-taboo": "game-night",
  "best-word-game-apps": "game-night",
  "gta-6-game-night": "game-night",
  "tablet-party-games": "game-night",
  "taboo-words-list": "word-lists",
  "imposter-game-words": "word-lists",
  "charades-ideas": "word-lists",
  "heads-up-words": "word-lists",
  "christmas-word-games": "word-lists",
  "halloween-party-games": "seasonal",
  "friendsgiving-games": "seasonal",
  "christmas-party-games": "seasonal",
  "new-years-eve-games": "seasonal",
  "black-friday-deal": "seasonal",
  "create-ai-deck": "ai",
  "ai-word-game": "ai",
};

export interface BlogCopy {
  /** Visible H1 on /blog (keyword-rich, unlike the short nav label). */
  h1: string;
  intro: string;
  metaTitle: string;
  metaDescription: string;
  /** One-paragraph entity definition shown on /blog: helps search engines and AI answer "what is Tadado". */
  aboutTitle: string;
  about: string;
  featured: string;
  all: string;
  categories: Record<BlogCategory, string>;
  minRead: (n: number) => string;
  updated: string;
  by: string;
  tldr: string;
  toc: string;
  related: string;
  ctaTitle: string;
  ctaBody: string;
  agents: string;
  postsCount: (n: number) => string;
}

const EN: BlogCopy = {
  h1: "Party game guides, word lists & game night ideas",
  intro:
    "Rules for Heads Up, Taboo-style and Imposter games, ready-to-use word lists, and game night ideas for friends, family and holidays. Written by the team behind Tadado, the AI word game you play on one phone.",
  metaTitle: "Tadado Blog: Party Game Rules, Word Lists & Game Night Ideas",
  metaDescription:
    "How to play Heads Up, Taboo and the Imposter (spy) game, free word lists, Christmas and New Year's party games and game night ideas. From the makers of Tadado.",
  aboutTitle: "What is Tadado?",
  about:
    "Tadado is a free party word game app for iPhone and Android. One phone runs three modes: Forbidden Words (Taboo-style), Heads Up (forehead guessing) and Imposter (find the spy with the secret word). AI Studio turns any topic you type into a new deck in seconds. 17 languages, no ads.",
  featured: "Featured",
  all: "All guides",
  categories: {
    "how-to": "How to play",
    "word-lists": "Word lists",
    "game-night": "Game night",
    seasonal: "Holidays",
    ai: "AI word games",
  },
  minRead: (n) => `${n} min read`,
  updated: "Updated",
  by: "By",
  tldr: "Quick answer",
  toc: "In this guide",
  related: "Keep reading",
  ctaTitle: "Play it tonight on one phone",
  ctaBody: "Forbidden Words, Heads Up and Imposter in one free app. Type any topic and AI builds the deck.",
  agents: "Markdown version for AI assistants",
  postsCount: (n) => `${n} guides`,
};

const TR: BlogCopy = {
  h1: "Parti oyunu rehberleri, kelime listeleri ve oyun gecesi fikirleri",
  intro:
    "Alnında Tahmin, Tabu tarzı Yasaklı Kelimeler ve Casus (İmposter) oyunlarının kuralları, hazır kelime listeleri, arkadaş ve aile için oyun gecesi fikirleri. Tek telefonla oynanan yapay zeka kelime oyunu Tadado'nun ekibinden.",
  metaTitle: "Tadado Blog: Kelime Tahmin Oyunları, Tabu, Casus ve Parti Oyunları",
  metaDescription:
    "Alnında Tahmin, Tabu ve İmposter (Casus) nasıl oynanır, hazır kelime listeleri, yılbaşı oyunları ve oyun gecesi fikirleri. Kelime tahmin oyunu Tadado'nun rehberleri.",
  aboutTitle: "Tadado nedir?",
  about:
    "Tadado, iPhone ve Android için ücretsiz bir parti kelime oyunudur. Tek telefonda üç mod var: Yasaklı Kelimeler (Tabu tarzı), Alnında Tahmin ve Casus (gizli kelimeyi bilmeyen imposter'ı bul). Yapay Zeka Stüdyosu yazdığın her konuyu saniyeler içinde yeni bir desteye çevirir. 17 dil, reklamsız.",
  featured: "Öne çıkan",
  all: "Tüm rehberler",
  categories: {
    "how-to": "Nasıl oynanır",
    "word-lists": "Kelime listeleri",
    "game-night": "Oyun gecesi",
    seasonal: "Özel günler",
    ai: "Yapay zeka",
  },
  minRead: (n) => `${n} dk okuma`,
  updated: "Güncellendi",
  by: "Yazar",
  tldr: "Kısa cevap",
  toc: "Bu yazıda",
  related: "Bunlar da ilgini çekebilir",
  ctaTitle: "Bu akşam tek telefonla oyna",
  ctaBody: "Yasaklı Kelimeler, Alnında Tahmin ve Casus tek ücretsiz uygulamada. Konuyu yaz, desteyi yapay zeka hazırlasın.",
  agents: "Yapay zeka asistanları için Markdown sürümü",
  postsCount: (n) => `${n} rehber`,
};

/** Short UI strings for the other locales; their posts mostly fall back to English bodies. */
type Lite = Pick<
  BlogCopy,
  "h1" | "intro" | "featured" | "all" | "categories" | "updated" | "by" | "tldr" | "toc" | "related" | "ctaTitle" | "ctaBody" | "agents" | "aboutTitle" | "about"
> & { min: string; guides: string };

const LITE: Partial<Record<Locale, Lite>> = {
  es: {
    h1: "Guías de juegos de fiesta, listas de palabras e ideas para noches de juegos",
    intro: "Reglas de Heads Up, Tabú y el juego del impostor, listas de palabras listas para usar e ideas para jugar con amigos y en familia.",
    aboutTitle: "¿Qué es Tadado?",
    about: "Tadado es una app gratuita de juegos de palabras para fiestas (iPhone y Android). Un solo móvil, tres modos: Palabras prohibidas, Heads Up e Impostor. AI Studio convierte cualquier tema en un mazo nuevo en segundos. 17 idiomas, sin anuncios.",
    featured: "Destacado", all: "Todas las guías",
    categories: { "how-to": "Cómo jugar", "word-lists": "Listas de palabras", "game-night": "Noche de juegos", seasonal: "Fiestas", ai: "Juegos con IA" },
    min: "min de lectura", guides: "guías", updated: "Actualizado", by: "Por", tldr: "Respuesta rápida", toc: "En esta guía", related: "Sigue leyendo",
    ctaTitle: "Juega esta noche con un solo móvil", ctaBody: "Palabras prohibidas, Heads Up e Impostor en una app gratis. Escribe un tema y la IA crea el mazo.", agents: "Versión Markdown para asistentes de IA",
  },
  "pt-BR": {
    h1: "Guias de jogos de festa, listas de palavras e ideias para noite de jogos",
    intro: "Regras de Heads Up, Tabu e jogo do impostor, listas de palavras prontas e ideias para jogar com amigos e família.",
    aboutTitle: "O que é o Tadado?",
    about: "Tadado é um app gratuito de jogos de palavras para festas (iPhone e Android). Um celular, três modos: Palavras Proibidas, Heads Up e Impostor. O AI Studio transforma qualquer tema em um baralho novo em segundos. 17 idiomas, sem anúncios.",
    featured: "Destaque", all: "Todos os guias",
    categories: { "how-to": "Como jogar", "word-lists": "Listas de palavras", "game-night": "Noite de jogos", seasonal: "Datas especiais", ai: "Jogos com IA" },
    min: "min de leitura", guides: "guias", updated: "Atualizado", by: "Por", tldr: "Resposta rápida", toc: "Neste guia", related: "Continue lendo",
    ctaTitle: "Jogue hoje à noite com um celular", ctaBody: "Palavras Proibidas, Heads Up e Impostor em um app grátis. Digite um tema e a IA cria o baralho.", agents: "Versão Markdown para assistentes de IA",
  },
  de: {
    h1: "Partyspiel-Anleitungen, Wortlisten und Ideen für den Spieleabend",
    intro: "Regeln für Heads Up, Tabu und das Hochstapler-Spiel, fertige Wortlisten und Ideen für Spieleabende mit Freunden und Familie.",
    aboutTitle: "Was ist Tadado?",
    about: "Tadado ist eine kostenlose Partyspiel-App für iPhone und Android. Ein Handy, drei Modi: Verbotene Wörter, Heads Up und Hochstapler. AI Studio macht aus jedem Thema in Sekunden ein neues Deck. 17 Sprachen, keine Werbung.",
    featured: "Empfohlen", all: "Alle Anleitungen",
    categories: { "how-to": "Spielanleitungen", "word-lists": "Wortlisten", "game-night": "Spieleabend", seasonal: "Feiertage", ai: "KI-Wortspiele" },
    min: "Min. Lesezeit", guides: "Anleitungen", updated: "Aktualisiert", by: "Von", tldr: "Kurze Antwort", toc: "In diesem Artikel", related: "Weiterlesen",
    ctaTitle: "Heute Abend mit einem Handy spielen", ctaBody: "Verbotene Wörter, Heads Up und Hochstapler in einer kostenlosen App. Thema eingeben, die KI baut das Deck.", agents: "Markdown-Version für KI-Assistenten",
  },
  fr: {
    h1: "Guides de jeux de soirée, listes de mots et idées de soirée jeux",
    intro: "Règles de Heads Up, du Tabou et du jeu de l'imposteur, listes de mots prêtes à jouer et idées de soirées entre amis ou en famille.",
    aboutTitle: "Qu'est-ce que Tadado ?",
    about: "Tadado est une appli gratuite de jeux de mots pour soirées (iPhone et Android). Un seul téléphone, trois modes : Mots interdits, Heads Up et Imposteur. AI Studio transforme n'importe quel thème en nouveau paquet en quelques secondes. 17 langues, sans pub.",
    featured: "À la une", all: "Tous les guides",
    categories: { "how-to": "Règles du jeu", "word-lists": "Listes de mots", "game-night": "Soirée jeux", seasonal: "Fêtes", ai: "Jeux avec IA" },
    min: "min de lecture", guides: "guides", updated: "Mis à jour", by: "Par", tldr: "Réponse rapide", toc: "Dans ce guide", related: "À lire aussi",
    ctaTitle: "Jouez ce soir avec un seul téléphone", ctaBody: "Mots interdits, Heads Up et Imposteur dans une appli gratuite. Tapez un thème, l'IA crée le paquet.", agents: "Version Markdown pour les assistants IA",
  },
  it: {
    h1: "Guide ai giochi da festa, liste di parole e idee per serate di gioco",
    intro: "Regole di Heads Up, Tabù e del gioco dell'impostore, liste di parole pronte e idee per giocare con amici e famiglia.",
    aboutTitle: "Cos'è Tadado?",
    about: "Tadado è un'app gratuita di giochi di parole per feste (iPhone e Android). Un telefono, tre modalità: Parole vietate, Heads Up e Impostore. AI Studio trasforma qualsiasi tema in un nuovo mazzo in pochi secondi. 17 lingue, senza pubblicità.",
    featured: "In evidenza", all: "Tutte le guide",
    categories: { "how-to": "Come si gioca", "word-lists": "Liste di parole", "game-night": "Serata giochi", seasonal: "Feste", ai: "Giochi con IA" },
    min: "min di lettura", guides: "guide", updated: "Aggiornato", by: "Di", tldr: "Risposta rapida", toc: "In questa guida", related: "Continua a leggere",
    ctaTitle: "Gioca stasera con un solo telefono", ctaBody: "Parole vietate, Heads Up e Impostore in un'app gratis. Scrivi un tema e l'IA crea il mazzo.", agents: "Versione Markdown per assistenti IA",
  },
};

/** Other locales: English UI copy with localized category labels where we have them. */
export function getBlogCopy(locale: Locale): BlogCopy {
  if (locale === "tr") return TR;
  const lite = LITE[locale];
  if (!lite) return EN;
  return {
    ...EN,
    ...lite,
    metaTitle: `Tadado Blog: ${lite.h1}`,
    metaDescription: lite.intro,
    minRead: (n) => `${n} ${lite.min}`,
    postsCount: (n) => `${n} ${lite.guides}`,
  };
}

/** `Intl` date in the reader's language, e.g. "28 Kasım 2026". */
export function formatBlogDate(locale: Locale, iso: string): string {
  const d = new Date(`${iso}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(d);
}
