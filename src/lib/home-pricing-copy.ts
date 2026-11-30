import type { Locale } from "@/lib/i18n-config";

/**
 * Copy for the home "worldwide" + "pricing" sections (Christmas 2026 / New Year 2027 campaign).
 * Prices themselves live in `pricing-plan.ts` (USD); local store prices vary by country.
 * `{xmas}` = the locale's Christmas deck name, `{n}` = credits, `{price}` = formatted price, `{pct}` = saving.
 */
export interface HomePricingCopy {
  world: {
    eyebrow: string;
    title: string;
    body: string;
    points: [Point, Point, Point];
    wordsLabel: string;
  };
  pricing: {
    eyebrow: string;
    title: string;
    body: string;
    popular: string;
    best: string;
    trialBadge: string;
    weekly: { name: string; period: string; note: string; cta: string; extra: string };
    lifetime: { name: string; period: string; note: string; cta: string; extra: string; save: string };
    features: [string, string, string, string];
    ai: { title: string; body: string; decks: string; per: string; save: string; cta: string };
    trust: [string, string, string];
    fine: string;
  };
}

interface Point {
  title: string;
  body: string;
}

const en: HomePricingCopy = {
  world: {
    eyebrow: "One game, the whole world",
    title: "Buy once. Play in any language, with anyone.",
    body: "Tadado speaks 17 languages. Switch in a tap and play with family abroad, friends from every country or the cousin who just moved away. This Christmas, nobody sits out.",
    points: [
      { title: "17 languages, one app", body: "Every deck and every mode, translated. Change the language in a tap." },
      { title: "Buy once, yours everywhere", body: "Lifetime stays on your Apple or Google account. Restore it on all your devices." },
      { title: "Christmas with everyone", body: "One phone around the table. Kids, grandparents, new friends: everyone plays." },
    ],
    wordsLabel: "Snowman, in every language Tadado speaks",
  },
  pricing: {
    eyebrow: "2027's first gift from Tadado",
    title: "Start with 3 days free.",
    body: "Every premium deck, all 3 modes, no ads. Try it all free for 3 days, then pick the plan that fits your crew.",
    popular: "Most popular",
    best: "Best value",
    trialBadge: "3 days free",
    weekly: { name: "Weekly", period: "/ week", note: "after your 3-day free trial", cta: "Start 3 days free", extra: "Cancel anytime" },
    lifetime: { name: "Lifetime", period: "one time", note: "Pay once. Yours forever.", cta: "Get Lifetime", extra: "No renewals, ever", save: "Pays for itself in 7 weeks" },
    features: ["Every premium deck", "All 3 game modes", "New seasonal decks", "17 languages, no ads"],
    ai: {
      title: "AI deck packs",
      body: "Type any topic and AI builds the deck. 1 credit = 1 deck, playable in all 3 modes. One-time purchase.",
      decks: "{n} AI decks",
      per: "{price} per deck",
      save: "Save {pct}%",
      cta: "Create with AI",
    },
    trust: ["Secure payment by Apple & Google", "No ads", "Restore purchases anytime"],
    fine: "Prices in USD. Local prices vary by country and appear in the App Store and Google Play. Weekly renews until you cancel in your store settings. The {xmas} and Tadado Mix decks stay free.",
  },
};

const tr: HomePricingCopy = {
  world: {
    eyebrow: "Tek oyun, bütün dünya",
    title: "Bir kez al. Her dilde, herkesle oyna.",
    body: "Tadado 17 dil konuşuyor. Tek dokunuşla dili değiştir; yurt dışındaki ailenle, her ülkeden arkadaşlarınla ya da yeni taşınan kuzeninle oyna. Bu yılbaşı kimse dışarıda kalmasın.",
    points: [
      { title: "17 dil, tek uygulama", body: "Her deste ve her mod çevrildi. Dili tek dokunuşla değiştir." },
      { title: "Bir kez al, her yerde senin", body: "Ömür boyu plan Apple veya Google hesabına bağlı. Tüm cihazlarına geri yükle." },
      { title: "Herkesle yılbaşı", body: "Masada tek telefon. Çocuklar, büyükler, yeni arkadaşlar: herkes oyunda." },
    ],
    wordsLabel: "Tadado'nun konuştuğu her dilde kardan adam",
  },
  pricing: {
    eyebrow: "Tadado'dan 2027'nin ilk hediyesi",
    title: "3 gün ücretsiz başla.",
    body: "Tüm premium desteler, 3 oyun modu, reklam yok. 3 gün boyunca hepsini ücretsiz dene, sonra ekibine uyan planı seç.",
    popular: "En popüler",
    best: "En avantajlı",
    trialBadge: "3 gün ücretsiz",
    weekly: { name: "Haftalık", period: "/ hafta", note: "3 günlük ücretsiz denemeden sonra", cta: "3 gün ücretsiz başla", extra: "İstediğin zaman iptal et" },
    lifetime: { name: "Ömür boyu", period: "tek sefer", note: "Bir kez öde. Sonsuza dek senin.", cta: "Ömür boyu al", extra: "Yenileme yok, asla", save: "7 haftada kendini öder" },
    features: ["Tüm premium desteler", "3 oyun modunun hepsi", "Yeni sezon desteleri", "17 dil, reklamsız"],
    ai: {
      title: "AI deste paketleri",
      body: "Herhangi bir konu yaz, yapay zeka desteyi kursun. 1 hak = 1 deste, 3 modda da oynanır. Tek seferlik satın alma.",
      decks: "{n} AI deste",
      per: "deste başı {price}",
      save: "%{pct} tasarruf",
      cta: "AI ile oluştur",
    },
    trust: ["Apple ve Google ile güvenli ödeme", "Reklam yok", "Satın alımları geri yükle"],
    fine: "Fiyatlar USD cinsindendir. Yerel fiyatlar ülkeye göre değişir ve App Store ile Google Play'de gösterilir. Haftalık plan, mağaza ayarlarından iptal edene kadar yenilenir. {xmas} ve Tadado Mix desteleri ücretsiz kalır.",
  },
};

const es: HomePricingCopy = {
  world: {
    eyebrow: "Un juego, el mundo entero",
    title: "Paga una vez. Juega en cualquier idioma, con quien sea.",
    body: "Tadado habla 17 idiomas. Cámbialo con un toque y juega con la familia que vive fuera, amigos de cualquier país o el primo que acaba de mudarse. Esta Navidad, nadie se queda fuera.",
    points: [
      { title: "17 idiomas, una app", body: "Cada mazo y cada modo, traducidos. Cambia de idioma con un toque." },
      { title: "Paga una vez, tuyo en todas partes", body: "Vitalicio va con tu cuenta de Apple o Google. Restáuralo en todos tus dispositivos." },
      { title: "Navidad con todos", body: "Un móvil en la mesa. Niños, abuelos, amigos nuevos: todos juegan." },
    ],
    wordsLabel: "Muñeco de nieve, en cada idioma de Tadado",
  },
  pricing: {
    eyebrow: "El primer regalo de 2027, de Tadado",
    title: "Empieza con 3 días gratis.",
    body: "Todos los mazos premium, los 3 modos y sin anuncios. Pruébalo todo gratis 3 días y luego elige el plan que mejor va con tu grupo.",
    popular: "Más popular",
    best: "Mejor precio",
    trialBadge: "3 días gratis",
    weekly: { name: "Semanal", period: "/ semana", note: "tras tu prueba gratis de 3 días", cta: "Empieza 3 días gratis", extra: "Cancela cuando quieras" },
    lifetime: { name: "Vitalicio", period: "pago único", note: "Paga una vez. Tuyo para siempre.", cta: "Obtener Vitalicio", extra: "Sin renovaciones, nunca", save: "Se amortiza en 7 semanas" },
    features: ["Todos los mazos premium", "Los 3 modos de juego", "Nuevos mazos de temporada", "17 idiomas, sin anuncios"],
    ai: {
      title: "Packs de mazos con IA",
      body: "Escribe cualquier tema y la IA crea el mazo. 1 crédito = 1 mazo, jugable en los 3 modos. Pago único.",
      decks: "{n} mazos con IA",
      per: "{price} por mazo",
      save: "Ahorra un {pct} %",
      cta: "Crear con IA",
    },
    trust: ["Pago seguro con Apple y Google", "Sin anuncios", "Restaura tus compras"],
    fine: "Precios en USD. Los precios locales varían según el país y aparecen en App Store y Google Play. El plan semanal se renueva hasta que lo canceles en los ajustes de la tienda. Los mazos {xmas} y Tadado Mix siguen siendo gratis.",
  },
};

const ptBR: HomePricingCopy = {
  world: {
    eyebrow: "Um jogo, o mundo inteiro",
    title: "Pague uma vez. Jogue em qualquer idioma, com qualquer pessoa.",
    body: "O Tadado fala 17 idiomas. Troque com um toque e jogue com a família que mora fora, amigos de qualquer país ou o primo que acabou de se mudar. Neste Natal, ninguém fica de fora.",
    points: [
      { title: "17 idiomas, um app", body: "Todo baralho e todo modo, traduzidos. Troque o idioma com um toque." },
      { title: "Pague uma vez, seu em todo lugar", body: "O Vitalício fica na sua conta Apple ou Google. Restaure em todos os seus aparelhos." },
      { title: "Natal com todo mundo", body: "Um celular na mesa. Crianças, avós, amigos novos: todo mundo joga." },
    ],
    wordsLabel: "Boneco de neve, em cada idioma do Tadado",
  },
  pricing: {
    eyebrow: "O primeiro presente de 2027, do Tadado",
    title: "Comece com 3 dias grátis.",
    body: "Todos os baralhos premium, os 3 modos e sem anúncios. Teste tudo grátis por 3 dias e depois escolha o plano ideal para a sua turma.",
    popular: "Mais popular",
    best: "Melhor custo",
    trialBadge: "3 dias grátis",
    weekly: { name: "Semanal", period: "/ semana", note: "depois do teste grátis de 3 dias", cta: "Comece 3 dias grátis", extra: "Cancele quando quiser" },
    lifetime: { name: "Vitalício", period: "pagamento único", note: "Pague uma vez. Seu para sempre.", cta: "Quero o Vitalício", extra: "Sem renovação, nunca", save: "Se paga em 7 semanas" },
    features: ["Todos os baralhos premium", "Os 3 modos de jogo", "Novos baralhos sazonais", "17 idiomas, sem anúncios"],
    ai: {
      title: "Pacotes de baralhos com IA",
      body: "Digite qualquer tema e a IA cria o baralho. 1 crédito = 1 baralho, jogável nos 3 modos. Compra única.",
      decks: "{n} baralhos com IA",
      per: "{price} por baralho",
      save: "Economize {pct}%",
      cta: "Criar com IA",
    },
    trust: ["Pagamento seguro via Apple e Google", "Sem anúncios", "Restaure suas compras"],
    fine: "Preços em USD. Os preços locais variam por país e aparecem na App Store e no Google Play. O plano semanal é renovado até você cancelar nas configurações da loja. Os baralhos {xmas} e Tadado Mix continuam grátis.",
  },
};

const fr: HomePricingCopy = {
  world: {
    eyebrow: "Un jeu, le monde entier",
    title: "Achète une fois. Joue dans toutes les langues, avec tout le monde.",
    body: "Tadado parle 17 langues. Change en un geste et joue avec la famille à l'étranger, des amis de tous les pays ou le cousin qui vient de déménager. Ce Noël, personne n'est mis de côté.",
    points: [
      { title: "17 langues, une appli", body: "Chaque deck et chaque mode, traduits. Change de langue en un geste." },
      { title: "Achète une fois, à toi partout", body: "L'accès à vie reste lié à ton compte Apple ou Google. Restaure-le sur tous tes appareils." },
      { title: "Noël avec tout le monde", body: "Un téléphone sur la table. Enfants, grands-parents, nouveaux amis : tout le monde joue." },
    ],
    wordsLabel: "Bonhomme de neige, dans chaque langue de Tadado",
  },
  pricing: {
    eyebrow: "Le premier cadeau de 2027, signé Tadado",
    title: "Commence avec 3 jours gratuits.",
    body: "Tous les decks premium, les 3 modes, sans pub. Essaie tout gratuitement pendant 3 jours, puis choisis la formule qui convient à ta bande.",
    popular: "Le plus populaire",
    best: "Meilleur prix",
    trialBadge: "3 jours gratuits",
    weekly: { name: "Hebdo", period: "/ semaine", note: "après ton essai gratuit de 3 jours", cta: "Essai gratuit de 3 jours", extra: "Annulable à tout moment" },
    lifetime: { name: "À vie", period: "paiement unique", note: "Paie une fois. À toi pour toujours.", cta: "Choisir l'accès à vie", extra: "Aucun renouvellement", save: "Rentabilisé en 7 semaines" },
    features: ["Tous les decks premium", "Les 3 modes de jeu", "Nouveaux decks de saison", "17 langues, sans pub"],
    ai: {
      title: "Packs de decks IA",
      body: "Écris n'importe quel sujet, l'IA crée le deck. 1 crédit = 1 deck, jouable dans les 3 modes. Achat unique.",
      decks: "{n} decks IA",
      per: "{price} par deck",
      save: "−{pct} %",
      cta: "Créer avec l'IA",
    },
    trust: ["Paiement sécurisé par Apple et Google", "Sans pub", "Restaure tes achats"],
    fine: "Prix en USD. Les prix locaux varient selon le pays et s'affichent sur l'App Store et Google Play. La formule hebdo se renouvelle jusqu'à résiliation dans les réglages du store. Les decks {xmas} et Tadado Mix restent gratuits.",
  },
};

const de: HomePricingCopy = {
  world: {
    eyebrow: "Ein Spiel, die ganze Welt",
    title: "Einmal kaufen. In jeder Sprache spielen, mit allen.",
    body: "Tadado spricht 17 Sprachen. Wechsle mit einem Tipp und spiel mit der Familie im Ausland, Freunden aus aller Welt oder dem Cousin, der gerade weggezogen ist. Diese Weihnachten bleibt niemand außen vor.",
    points: [
      { title: "17 Sprachen, eine App", body: "Jedes Deck und jeder Modus übersetzt. Sprache mit einem Tipp wechseln." },
      { title: "Einmal kaufen, überall deins", body: "Lifetime hängt an deinem Apple- oder Google-Konto. Auf all deinen Geräten wiederherstellen." },
      { title: "Weihnachten mit allen", body: "Ein Handy am Tisch. Kinder, Großeltern, neue Freunde: alle spielen mit." },
    ],
    wordsLabel: "Schneemann, in jeder Sprache von Tadado",
  },
  pricing: {
    eyebrow: "Das erste Geschenk 2027, von Tadado",
    title: "Starte mit 3 Tagen gratis.",
    body: "Alle Premium-Decks, alle 3 Modi, keine Werbung. Teste alles 3 Tage gratis und wähl dann den Plan, der zu deiner Runde passt.",
    popular: "Am beliebtesten",
    best: "Bester Preis",
    trialBadge: "3 Tage gratis",
    weekly: { name: "Wöchentlich", period: "/ Woche", note: "nach deinem 3-tägigen Gratis-Test", cta: "3 Tage gratis starten", extra: "Jederzeit kündbar" },
    lifetime: { name: "Lifetime", period: "einmalig", note: "Einmal zahlen. Für immer deins.", cta: "Lifetime holen", extra: "Nie eine Verlängerung", save: "Lohnt sich nach 7 Wochen" },
    features: ["Alle Premium-Decks", "Alle 3 Spielmodi", "Neue Saison-Decks", "17 Sprachen, keine Werbung"],
    ai: {
      title: "KI-Deck-Pakete",
      body: "Gib ein beliebiges Thema ein und die KI baut das Deck. 1 Credit = 1 Deck, spielbar in allen 3 Modi. Einmalkauf.",
      decks: "{n} KI-Decks",
      per: "{price} pro Deck",
      save: "{pct} % sparen",
      cta: "Mit KI erstellen",
    },
    trust: ["Sichere Zahlung über Apple und Google", "Keine Werbung", "Käufe wiederherstellen"],
    fine: "Preise in USD. Lokale Preise variieren je nach Land und werden im App Store und bei Google Play angezeigt. Der Wochenplan verlängert sich, bis du ihn in den Store-Einstellungen kündigst. Die Decks {xmas} und Tadado Mix bleiben gratis.",
  },
};

const it: HomePricingCopy = {
  world: {
    eyebrow: "Un gioco, il mondo intero",
    title: "Compra una volta. Gioca in ogni lingua, con chiunque.",
    body: "Tadado parla 17 lingue. Cambiala con un tocco e gioca con la famiglia all'estero, amici di ogni paese o il cugino che si è appena trasferito. Questo Natale nessuno resta escluso.",
    points: [
      { title: "17 lingue, un'app", body: "Ogni mazzo e ogni modalità, tradotti. Cambia lingua con un tocco." },
      { title: "Compra una volta, tuo ovunque", body: "Il piano A vita resta sul tuo account Apple o Google. Ripristinalo su tutti i tuoi dispositivi." },
      { title: "Natale con tutti", body: "Un telefono sul tavolo. Bambini, nonni, nuovi amici: giocano tutti." },
    ],
    wordsLabel: "Pupazzo di neve, in ogni lingua di Tadado",
  },
  pricing: {
    eyebrow: "Il primo regalo del 2027, da Tadado",
    title: "Inizia con 3 giorni gratis.",
    body: "Tutti i mazzi premium, tutte e 3 le modalità, niente pubblicità. Prova tutto gratis per 3 giorni, poi scegli il piano giusto per il tuo gruppo.",
    popular: "Il più scelto",
    best: "Miglior prezzo",
    trialBadge: "3 giorni gratis",
    weekly: { name: "Settimanale", period: "/ settimana", note: "dopo la prova gratuita di 3 giorni", cta: "Inizia 3 giorni gratis", extra: "Disdici quando vuoi" },
    lifetime: { name: "A vita", period: "pagamento unico", note: "Paghi una volta. Tuo per sempre.", cta: "Prendi A vita", extra: "Nessun rinnovo, mai", save: "Si ripaga in 7 settimane" },
    features: ["Tutti i mazzi premium", "Tutte e 3 le modalità", "Nuovi mazzi stagionali", "17 lingue, senza pubblicità"],
    ai: {
      title: "Pacchetti di mazzi IA",
      body: "Scrivi un tema qualsiasi e l'IA crea il mazzo. 1 credito = 1 mazzo, giocabile in tutte e 3 le modalità. Acquisto unico.",
      decks: "{n} mazzi IA",
      per: "{price} a mazzo",
      save: "Risparmi il {pct}%",
      cta: "Crea con l'IA",
    },
    trust: ["Pagamento sicuro con Apple e Google", "Senza pubblicità", "Ripristina gli acquisti"],
    fine: "Prezzi in USD. I prezzi locali variano in base al paese e sono indicati su App Store e Google Play. Il piano settimanale si rinnova finché non lo disdici nelle impostazioni dello store. I mazzi {xmas} e Tadado Mix restano gratis.",
  },
};

const ru: HomePricingCopy = {
  world: {
    eyebrow: "Одна игра, весь мир",
    title: "Купи один раз. Играй на любом языке, с кем угодно.",
    body: "Tadado говорит на 17 языках. Переключи язык одним касанием и играй с родными за границей, друзьями из разных стран или кузеном, который только что переехал. В это Рождество никто не останется в стороне.",
    points: [
      { title: "17 языков, одно приложение", body: "Каждая колода и каждый режим переведены. Язык меняется одним касанием." },
      { title: "Купил один раз, твоё везде", body: "Тариф «Навсегда» привязан к аккаунту Apple или Google. Восстанавливай его на всех своих устройствах." },
      { title: "Рождество со всеми", body: "Один телефон на столе. Дети, бабушки, новые друзья: играют все." },
    ],
    wordsLabel: "Снеговик на каждом языке Tadado",
  },
  pricing: {
    eyebrow: "Первый подарок 2027 года от Tadado",
    title: "Начни с 3 бесплатных дней.",
    body: "Все премиум-колоды, все 3 режима, без рекламы. Попробуй всё бесплатно 3 дня, а потом выбери план для своей компании.",
    popular: "Популярный",
    best: "Выгоднее всего",
    trialBadge: "3 дня бесплатно",
    weekly: { name: "Неделя", period: "/ неделя", note: "после 3 бесплатных дней", cta: "3 дня бесплатно", extra: "Отмена в любой момент" },
    lifetime: { name: "Навсегда", period: "один раз", note: "Платишь один раз. Твоё навсегда.", cta: "Купить навсегда", extra: "Никаких продлений", save: "Окупается за 7 недель" },
    features: ["Все премиум-колоды", "Все 3 режима игры", "Новые сезонные колоды", "17 языков, без рекламы"],
    ai: {
      title: "Пакеты ИИ-колод",
      body: "Напиши любую тему, и ИИ соберёт колоду. 1 кредит = 1 колода, играется во всех 3 режимах. Разовая покупка.",
      decks: "{n} ИИ-колод",
      per: "{price} за колоду",
      save: "Экономия {pct}%",
      cta: "Создать с ИИ",
    },
    trust: ["Безопасная оплата через Apple и Google", "Без рекламы", "Восстановление покупок"],
    fine: "Цены в USD. Местные цены зависят от страны и указаны в App Store и Google Play. Недельный план продлевается, пока ты не отменишь его в настройках магазина. Колоды «{xmas}» и Tadado Mix остаются бесплатными.",
  },
};

const el: HomePricingCopy = {
  world: {
    eyebrow: "Ένα παιχνίδι, όλος ο κόσμος",
    title: "Αγόρασε μία φορά. Παίξε σε όποια γλώσσα θες, με όποιον θες.",
    body: "Το Tadado μιλά 17 γλώσσες. Άλλαξε γλώσσα με ένα άγγιγμα και παίξε με την οικογένεια στο εξωτερικό, φίλους από κάθε χώρα ή τον ξάδερφο που μόλις μετακόμισε. Αυτά τα Χριστούγεννα κανείς δεν μένει απέξω.",
    points: [
      { title: "17 γλώσσες, μία εφαρμογή", body: "Κάθε τράπουλα και κάθε τρόπος, μεταφρασμένα. Άλλαξε γλώσσα με ένα άγγιγμα." },
      { title: "Μία αγορά, δικό σου παντού", body: "Το Εφ' όρου ζωής μένει στον λογαριασμό σου Apple ή Google. Επανάφερέ το σε όλες τις συσκευές σου." },
      { title: "Χριστούγεννα με όλους", body: "Ένα κινητό στο τραπέζι. Παιδιά, παππούδες, νέοι φίλοι: παίζουν όλοι." },
    ],
    wordsLabel: "Χιονάνθρωπος, σε κάθε γλώσσα του Tadado",
  },
  pricing: {
    eyebrow: "Το πρώτο δώρο του 2027, από το Tadado",
    title: "Ξεκίνα με 3 ημέρες δωρεάν.",
    body: "Όλες οι premium τράπουλες, και οι 3 τρόποι, χωρίς διαφημίσεις. Δοκίμασέ τα όλα δωρεάν για 3 ημέρες και μετά διάλεξε το πλάνο για την παρέα σου.",
    popular: "Το πιο δημοφιλές",
    best: "Καλύτερη τιμή",
    trialBadge: "3 ημέρες δωρεάν",
    weekly: { name: "Εβδομαδιαίο", period: "/ εβδομάδα", note: "μετά τη δωρεάν δοκιμή 3 ημερών", cta: "3 ημέρες δωρεάν", extra: "Ακύρωση όποτε θες" },
    lifetime: { name: "Εφ' όρου ζωής", period: "μία πληρωμή", note: "Πληρώνεις μία φορά. Δικό σου για πάντα.", cta: "Πάρε το εφ' όρου ζωής", extra: "Καμία ανανέωση, ποτέ", save: "Αποσβένεται σε 7 εβδομάδες" },
    features: ["Όλες οι premium τράπουλες", "Και οι 3 τρόποι παιχνιδιού", "Νέες εποχικές τράπουλες", "17 γλώσσες, χωρίς διαφημίσεις"],
    ai: {
      title: "Πακέτα τραπουλών AI",
      body: "Γράψε οποιοδήποτε θέμα και το AI φτιάχνει την τράπουλα. 1 πίστωση = 1 τράπουλα, παίζεται και στους 3 τρόπους. Εφάπαξ αγορά.",
      decks: "{n} τράπουλες AI",
      per: "{price} ανά τράπουλα",
      save: "Κέρδος {pct}%",
      cta: "Δημιούργησε με AI",
    },
    trust: ["Ασφαλής πληρωμή μέσω Apple και Google", "Χωρίς διαφημίσεις", "Επαναφορά αγορών"],
    fine: "Τιμές σε USD. Οι τοπικές τιμές διαφέρουν ανά χώρα και εμφανίζονται στο App Store και στο Google Play. Το εβδομαδιαίο πλάνο ανανεώνεται μέχρι να το ακυρώσεις στις ρυθμίσεις του store. Οι τράπουλες {xmas} και Tadado Mix μένουν δωρεάν.",
  },
};

const ar: HomePricingCopy = {
  world: {
    eyebrow: "لعبة واحدة، والعالم كله",
    title: "اشترِ مرة واحدة. العب بأي لغة، مع أي شخص.",
    body: "يتحدث Tadado ‏17 لغة. بدّل اللغة بلمسة والعب مع عائلتك في الخارج أو أصدقائك من كل بلد أو قريبك الذي انتقل للتو. في هذه الأعياد، لا أحد يبقى خارج اللعبة.",
    points: [
      { title: "17 لغة، تطبيق واحد", body: "كل مجموعة وكل نمط مترجم. غيّر اللغة بلمسة." },
      { title: "اشترِ مرة، وهو لك في كل مكان", body: "خطة مدى الحياة مرتبطة بحسابك على Apple أو Google. استعدها على كل أجهزتك." },
      { title: "أعياد مع الجميع", body: "هاتف واحد على الطاولة. الأطفال والأجداد والأصدقاء الجدد: الجميع يلعب." },
    ],
    wordsLabel: "رجل الثلج بكل لغة يتحدثها Tadado",
  },
  pricing: {
    eyebrow: "أول هدية في 2027 من Tadado",
    title: "ابدأ بـ3 أيام مجانًا.",
    body: "كل المجموعات المميزة، والأنماط الثلاثة، وبدون إعلانات. جرّب كل شيء مجانًا لمدة 3 أيام، ثم اختر الخطة التي تناسب مجموعتك.",
    popular: "الأكثر شيوعًا",
    best: "أفضل قيمة",
    trialBadge: "3 أيام مجانًا",
    weekly: { name: "أسبوعي", period: "/ أسبوع", note: "بعد التجربة المجانية لمدة 3 أيام", cta: "ابدأ 3 أيام مجانًا", extra: "ألغِ في أي وقت" },
    lifetime: { name: "مدى الحياة", period: "دفعة واحدة", note: "ادفع مرة واحدة. لك إلى الأبد.", cta: "احصل على مدى الحياة", extra: "بلا تجديد أبدًا", save: "يعوّض تكلفته في 7 أسابيع" },
    features: ["كل المجموعات المميزة", "أنماط اللعب الثلاثة", "مجموعات موسمية جديدة", "17 لغة، بدون إعلانات"],
    ai: {
      title: "حزم مجموعات الذكاء الاصطناعي",
      body: "اكتب أي موضوع ويبني الذكاء الاصطناعي المجموعة. رصيد واحد = مجموعة واحدة، تُلعب بالأنماط الثلاثة. شراء لمرة واحدة.",
      decks: "{n} مجموعة بالذكاء الاصطناعي",
      per: "{price} للمجموعة",
      save: "وفّر {pct}%",
      cta: "أنشئ بالذكاء الاصطناعي",
    },
    trust: ["دفع آمن عبر Apple وGoogle", "بدون إعلانات", "استعادة المشتريات"],
    fine: "الأسعار بالدولار الأمريكي. تختلف الأسعار المحلية حسب البلد وتظهر في App Store وGoogle Play. تتجدد الخطة الأسبوعية حتى تلغيها من إعدادات المتجر. تبقى مجموعتا {xmas} وTadado Mix مجانيتين.",
  },
};

const zh: HomePricingCopy = {
  world: {
    eyebrow: "一款游戏，全世界一起玩",
    title: "一次购买，任何语言，和任何人一起玩。",
    body: "Tadado 支持 17 种语言。一键切换，和海外的家人、来自各国的朋友，或刚搬走的表亲一起玩。这个圣诞，谁都不会落单。",
    points: [
      { title: "17 种语言，一个应用", body: "每个卡组、每种玩法都已翻译。一键切换语言。" },
      { title: "一次购买，处处可用", body: "终身版绑定你的 Apple 或 Google 账号，可在你的所有设备上恢复。" },
      { title: "和所有人过圣诞", body: "一部手机放桌上。孩子、长辈、新朋友，人人都能玩。" },
    ],
    wordsLabel: "雪人，用 Tadado 支持的每种语言",
  },
  pricing: {
    eyebrow: "Tadado 送你的 2027 第一份礼物",
    title: "先免费玩 3 天。",
    body: "全部高级卡组、3 种玩法、无广告。先免费体验 3 天，再选最适合你们的方案。",
    popular: "最受欢迎",
    best: "最划算",
    trialBadge: "免费 3 天",
    weekly: { name: "周订阅", period: "/ 周", note: "3 天免费试用结束后", cta: "免费试用 3 天", extra: "随时取消" },
    lifetime: { name: "终身版", period: "一次性", note: "一次付费，永久拥有。", cta: "获取终身版", extra: "永不续费", save: "7 周即回本" },
    features: ["全部高级卡组", "全部 3 种玩法", "新的季节卡组", "17 种语言，无广告"],
    ai: {
      title: "AI 卡组包",
      body: "输入任意话题，AI 生成卡组。1 点 = 1 个卡组，3 种玩法都能玩。一次性购买。",
      decks: "{n} AI 卡组",
      per: "每个卡组 {price}",
      save: "省 {pct}%",
      cta: "用 AI 创建",
    },
    trust: ["Apple 与 Google 安全支付", "无广告", "可恢复购买"],
    fine: "价格以美元计。各国当地价格不同，以 App Store 和 Google Play 显示为准。周订阅会自动续订，直到你在商店设置中取消。{xmas}和 Tadado Mix 卡组持续免费。",
  },
};

const ja: HomePricingCopy = {
  world: {
    eyebrow: "ひとつのゲームで、世界中と",
    title: "一度買えば、どの言語でも、誰とでも。",
    body: "Tadadoは17言語に対応。ワンタップで切り替えて、海外に住む家族や世界中の友だち、引っ越したばかりのいとことも遊べます。このクリスマス、仲間外れはゼロ。",
    points: [
      { title: "17言語、ひとつのアプリ", body: "すべてのデッキとモードを翻訳済み。言語はワンタップで切り替え。" },
      { title: "一度買えば、どこでも使える", body: "買い切りプランはApple / Googleアカウントに紐づき、手持ちの端末で復元できます。" },
      { title: "みんなでクリスマス", body: "テーブルにスマホ1台。子どもも祖父母も新しい友だちも、みんなで遊べる。" },
    ],
    wordsLabel: "Tadadoの全言語で「雪だるま」",
  },
  pricing: {
    eyebrow: "Tadadoから、2027年最初のプレゼント",
    title: "まずは3日間無料。",
    body: "すべてのプレミアムデッキ、3つのモード、広告なし。3日間すべて無料で試して、仲間に合ったプランを選ぼう。",
    popular: "いちばん人気",
    best: "いちばんお得",
    trialBadge: "3日間無料",
    weekly: { name: "週額", period: "/ 週", note: "3日間の無料トライアル後", cta: "3日間無料で始める", extra: "いつでも解約OK" },
    lifetime: { name: "買い切り", period: "1回のみ", note: "一度払えば、ずっと使える。", cta: "買い切りにする", extra: "自動更新なし", save: "7週間で元が取れる" },
    features: ["すべてのプレミアムデッキ", "3つのゲームモード", "新しい季節のデッキ", "17言語・広告なし"],
    ai: {
      title: "AIデッキパック",
      body: "好きなテーマを入力するとAIがデッキを作成。1クレジット＝1デッキ、3モードすべてで遊べます。買い切り。",
      decks: "{n} AIデッキ",
      per: "1デッキ{price}",
      save: "{pct}%お得",
      cta: "AIで作る",
    },
    trust: ["AppleとGoogleで安全に決済", "広告なし", "購入の復元OK"],
    fine: "価格は米ドル表記です。現地価格は国によって異なり、App StoreとGoogle Playに表示されます。週額プランはストア設定で解約するまで自動更新されます。{xmas}とTadado Mixのデッキは引き続き無料です。",
  },
};

const ko: HomePricingCopy = {
  world: {
    eyebrow: "하나의 게임, 온 세상과",
    title: "한 번 구매로, 어떤 언어로든 누구와도.",
    body: "Tadado는 17개 언어를 지원해요. 탭 한 번으로 바꾸고 해외에 사는 가족, 전 세계 친구, 막 이사 간 사촌과도 함께 즐기세요. 이번 크리스마스엔 아무도 소외되지 않아요.",
    points: [
      { title: "17개 언어, 하나의 앱", body: "모든 덱과 모드가 번역되어 있어요. 언어는 탭 한 번으로 변경." },
      { title: "한 번 구매, 어디서나 내 것", body: "평생 이용권은 Apple 또는 Google 계정에 연결돼요. 모든 기기에서 복원하세요." },
      { title: "모두와 함께하는 크리스마스", body: "테이블 위 폰 하나. 아이도, 어르신도, 새 친구도 모두 함께." },
    ],
    wordsLabel: "Tadado의 모든 언어로 쓴 '눈사람'",
  },
  pricing: {
    eyebrow: "Tadado가 드리는 2027년 첫 선물",
    title: "3일 무료로 시작하세요.",
    body: "모든 프리미엄 덱, 3가지 모드, 광고 없음. 3일 동안 전부 무료로 써 보고 우리 모임에 맞는 플랜을 고르세요.",
    popular: "가장 인기",
    best: "최고의 가성비",
    trialBadge: "3일 무료",
    weekly: { name: "주간", period: "/ 주", note: "3일 무료 체험 후", cta: "3일 무료로 시작", extra: "언제든 해지" },
    lifetime: { name: "평생 이용권", period: "1회 결제", note: "한 번 결제로 평생 내 것.", cta: "평생 이용권 받기", extra: "갱신 없음", save: "7주면 본전" },
    features: ["모든 프리미엄 덱", "3가지 게임 모드 전부", "새로운 시즌 덱", "17개 언어, 광고 없음"],
    ai: {
      title: "AI 덱 팩",
      body: "어떤 주제든 입력하면 AI가 덱을 만들어요. 크레딧 1개 = 덱 1개, 3가지 모드 모두 플레이 가능. 1회 구매.",
      decks: "{n} AI 덱",
      per: "덱당 {price}",
      save: "{pct}% 절약",
      cta: "AI로 만들기",
    },
    trust: ["Apple·Google 안전 결제", "광고 없음", "구매 복원"],
    fine: "가격은 USD 기준입니다. 현지 가격은 국가별로 다르며 App Store와 Google Play에 표시됩니다. 주간 플랜은 스토어 설정에서 해지할 때까지 자동 갱신됩니다. {xmas}와 Tadado Mix 덱은 계속 무료입니다.",
  },
};

const hi: HomePricingCopy = {
  world: {
    eyebrow: "एक गेम, पूरी दुनिया",
    title: "एक बार खरीदें। किसी भी भाषा में, किसी के भी साथ खेलें।",
    body: "Tadado 17 भाषाएँ बोलता है। एक टैप में भाषा बदलें और विदेश में रहने वाले परिवार, हर देश के दोस्तों या अभी-अभी शिफ़्ट हुए कज़िन के साथ खेलें। इस क्रिसमस कोई पीछे नहीं छूटेगा।",
    points: [
      { title: "17 भाषाएँ, एक ऐप", body: "हर डेक और हर मोड अनुवादित। एक टैप में भाषा बदलें।" },
      { title: "एक बार खरीदें, हर जगह आपका", body: "लाइफ़टाइम आपके Apple या Google अकाउंट से जुड़ा है। इसे अपने सभी डिवाइस पर रिस्टोर करें।" },
      { title: "सबके साथ क्रिसमस", body: "टेबल पर एक फ़ोन। बच्चे, दादा-दादी, नए दोस्त: सब खेलते हैं।" },
    ],
    wordsLabel: "Tadado की हर भाषा में स्नोमैन",
  },
  pricing: {
    eyebrow: "2027 का पहला तोहफ़ा, Tadado की ओर से",
    title: "3 दिन मुफ़्त से शुरू करें।",
    body: "सभी प्रीमियम डेक, तीनों मोड, कोई विज्ञापन नहीं। 3 दिन सब कुछ मुफ़्त आज़माएँ, फिर अपनी टोली के लिए सही प्लान चुनें।",
    popular: "सबसे लोकप्रिय",
    best: "सबसे किफ़ायती",
    trialBadge: "3 दिन मुफ़्त",
    weekly: { name: "साप्ताहिक", period: "/ हफ़्ता", note: "3 दिन के मुफ़्त ट्रायल के बाद", cta: "3 दिन मुफ़्त शुरू करें", extra: "कभी भी कैंसल करें" },
    lifetime: { name: "लाइफ़टाइम", period: "एक बार", note: "एक बार भुगतान। हमेशा के लिए आपका।", cta: "लाइफ़टाइम लें", extra: "कोई रिन्यूअल नहीं", save: "7 हफ़्तों में पैसा वसूल" },
    features: ["सभी प्रीमियम डेक", "तीनों गेम मोड", "नए सीज़नल डेक", "17 भाषाएँ, कोई विज्ञापन नहीं"],
    ai: {
      title: "AI डेक पैक",
      body: "कोई भी विषय लिखें और AI डेक बना देगा। 1 क्रेडिट = 1 डेक, तीनों मोड में खेलें। एक बार की खरीद।",
      decks: "{n} AI डेक",
      per: "{price} प्रति डेक",
      save: "{pct}% बचत",
      cta: "AI से बनाएँ",
    },
    trust: ["Apple और Google से सुरक्षित भुगतान", "कोई विज्ञापन नहीं", "खरीदारी रिस्टोर करें"],
    fine: "कीमतें USD में हैं। स्थानीय कीमतें देश के हिसाब से अलग होती हैं और App Store व Google Play में दिखती हैं। साप्ताहिक प्लान तब तक रिन्यू होता है जब तक आप स्टोर सेटिंग्स में कैंसल न करें। {xmas} और Tadado Mix डेक मुफ़्त रहेंगे।",
  },
};

const id: HomePricingCopy = {
  world: {
    eyebrow: "Satu game, seluruh dunia",
    title: "Beli sekali. Main dalam bahasa apa pun, dengan siapa pun.",
    body: "Tadado bicara 17 bahasa. Ganti dengan sekali ketuk dan main bareng keluarga di luar negeri, teman dari berbagai negara, atau sepupu yang baru pindah. Natal ini, tidak ada yang ketinggalan.",
    points: [
      { title: "17 bahasa, satu aplikasi", body: "Setiap dek dan mode sudah diterjemahkan. Ganti bahasa sekali ketuk." },
      { title: "Beli sekali, milikmu di mana saja", body: "Paket Seumur Hidup terhubung ke akun Apple atau Google-mu. Pulihkan di semua perangkatmu." },
      { title: "Natal bersama semua orang", body: "Satu HP di meja. Anak-anak, kakek-nenek, teman baru: semua ikut main." },
    ],
    wordsLabel: "Manusia salju, dalam setiap bahasa Tadado",
  },
  pricing: {
    eyebrow: "Hadiah pertama 2027 dari Tadado",
    title: "Mulai dengan 3 hari gratis.",
    body: "Semua dek premium, 3 mode, tanpa iklan. Coba semuanya gratis selama 3 hari, lalu pilih paket yang pas untuk gengmu.",
    popular: "Paling populer",
    best: "Paling hemat",
    trialBadge: "3 hari gratis",
    weekly: { name: "Mingguan", period: "/ minggu", note: "setelah uji coba gratis 3 hari", cta: "Mulai 3 hari gratis", extra: "Batalkan kapan saja" },
    lifetime: { name: "Seumur Hidup", period: "sekali bayar", note: "Bayar sekali. Milikmu selamanya.", cta: "Ambil Seumur Hidup", extra: "Tanpa perpanjangan", save: "Balik modal dalam 7 minggu" },
    features: ["Semua dek premium", "Ketiga mode permainan", "Dek musiman baru", "17 bahasa, tanpa iklan"],
    ai: {
      title: "Paket dek AI",
      body: "Ketik topik apa saja dan AI membuat deknya. 1 kredit = 1 dek, bisa dimainkan di 3 mode. Sekali beli.",
      decks: "{n} dek AI",
      per: "{price} per dek",
      save: "Hemat {pct}%",
      cta: "Buat dengan AI",
    },
    trust: ["Pembayaran aman lewat Apple dan Google", "Tanpa iklan", "Pulihkan pembelian"],
    fine: "Harga dalam USD. Harga lokal berbeda di tiap negara dan tampil di App Store dan Google Play. Paket mingguan diperpanjang sampai kamu batalkan di pengaturan toko. Dek {xmas} dan Tadado Mix tetap gratis.",
  },
};

const vi: HomePricingCopy = {
  world: {
    eyebrow: "Một trò chơi, cả thế giới",
    title: "Mua một lần. Chơi bằng mọi ngôn ngữ, với bất kỳ ai.",
    body: "Tadado nói 17 ngôn ngữ. Đổi chỉ với một chạm và chơi cùng gia đình ở nước ngoài, bạn bè khắp nơi hay người anh họ vừa chuyển đi. Giáng sinh này, không ai bị bỏ lại.",
    points: [
      { title: "17 ngôn ngữ, một ứng dụng", body: "Mọi bộ bài và chế độ đều đã dịch. Đổi ngôn ngữ chỉ với một chạm." },
      { title: "Mua một lần, dùng ở mọi nơi", body: "Gói Trọn đời gắn với tài khoản Apple hoặc Google của bạn. Khôi phục trên mọi thiết bị." },
      { title: "Giáng sinh cùng mọi người", body: "Một điện thoại trên bàn. Trẻ nhỏ, ông bà, bạn mới: ai cũng chơi được." },
    ],
    wordsLabel: "Người tuyết, bằng mọi ngôn ngữ của Tadado",
  },
  pricing: {
    eyebrow: "Món quà đầu tiên của 2027, từ Tadado",
    title: "Bắt đầu với 3 ngày miễn phí.",
    body: "Mọi bộ bài premium, cả 3 chế độ, không quảng cáo. Dùng thử miễn phí 3 ngày, rồi chọn gói hợp với hội của bạn.",
    popular: "Phổ biến nhất",
    best: "Đáng giá nhất",
    trialBadge: "3 ngày miễn phí",
    weekly: { name: "Theo tuần", period: "/ tuần", note: "sau 3 ngày dùng thử miễn phí", cta: "Bắt đầu 3 ngày miễn phí", extra: "Hủy bất cứ lúc nào" },
    lifetime: { name: "Trọn đời", period: "một lần", note: "Trả một lần. Của bạn mãi mãi.", cta: "Chọn gói Trọn đời", extra: "Không bao giờ gia hạn", save: "Hoàn vốn sau 7 tuần" },
    features: ["Mọi bộ bài premium", "Cả 3 chế độ chơi", "Bộ bài theo mùa mới", "17 ngôn ngữ, không quảng cáo"],
    ai: {
      title: "Gói bộ bài AI",
      body: "Nhập chủ đề bất kỳ và AI tạo bộ bài. 1 lượt = 1 bộ bài, chơi được ở cả 3 chế độ. Mua một lần.",
      decks: "{n} bộ bài AI",
      per: "{price} mỗi bộ",
      save: "Tiết kiệm {pct}%",
      cta: "Tạo bằng AI",
    },
    trust: ["Thanh toán an toàn qua Apple và Google", "Không quảng cáo", "Khôi phục giao dịch"],
    fine: "Giá tính bằng USD. Giá địa phương khác nhau theo quốc gia và hiển thị trên App Store và Google Play. Gói theo tuần tự gia hạn cho đến khi bạn hủy trong cài đặt cửa hàng. Bộ bài {xmas} và Tadado Mix vẫn miễn phí.",
  },
};

const pl: HomePricingCopy = {
  world: {
    eyebrow: "Jedna gra, cały świat",
    title: "Kup raz. Graj w dowolnym języku, z kim chcesz.",
    body: "Tadado mówi w 17 językach. Zmień język jednym dotknięciem i graj z rodziną za granicą, znajomymi z każdego kraju albo kuzynem, który właśnie się wyprowadził. W te święta nikt nie zostaje z boku.",
    points: [
      { title: "17 języków, jedna aplikacja", body: "Każda talia i każdy tryb przetłumaczone. Zmień język jednym dotknięciem." },
      { title: "Kup raz, twoje wszędzie", body: "Plan Dożywotni jest przypisany do konta Apple lub Google. Przywróć go na wszystkich urządzeniach." },
      { title: "Święta ze wszystkimi", body: "Jeden telefon na stole. Dzieci, dziadkowie, nowi znajomi: grają wszyscy." },
    ],
    wordsLabel: "Bałwan w każdym języku Tadado",
  },
  pricing: {
    eyebrow: "Pierwszy prezent 2027 od Tadado",
    title: "Zacznij od 3 dni za darmo.",
    body: "Wszystkie talie premium, 3 tryby, bez reklam. Wypróbuj wszystko za darmo przez 3 dni, a potem wybierz plan dla swojej ekipy.",
    popular: "Najpopularniejszy",
    best: "Najbardziej opłacalny",
    trialBadge: "3 dni za darmo",
    weekly: { name: "Tygodniowy", period: "/ tydzień", note: "po 3-dniowym darmowym okresie próbnym", cta: "Zacznij 3 dni za darmo", extra: "Anuluj w dowolnej chwili" },
    lifetime: { name: "Dożywotni", period: "jednorazowo", note: "Płacisz raz. Twoje na zawsze.", cta: "Wybierz Dożywotni", extra: "Żadnych odnowień", save: "Zwraca się w 7 tygodni" },
    features: ["Wszystkie talie premium", "Wszystkie 3 tryby gry", "Nowe talie sezonowe", "17 języków, bez reklam"],
    ai: {
      title: "Pakiety talii AI",
      body: "Wpisz dowolny temat, a AI zbuduje talię. 1 kredyt = 1 talia, grywalna we wszystkich 3 trybach. Zakup jednorazowy.",
      decks: "{n} talii AI",
      per: "{price} za talię",
      save: "Oszczędzasz {pct}%",
      cta: "Stwórz z AI",
    },
    trust: ["Bezpieczna płatność przez Apple i Google", "Bez reklam", "Przywracanie zakupów"],
    fine: "Ceny w USD. Ceny lokalne różnią się w zależności od kraju i są widoczne w App Store i Google Play. Plan tygodniowy odnawia się, dopóki nie anulujesz go w ustawieniach sklepu. Talie {xmas} i Tadado Mix pozostają darmowe.",
  },
};

const HOME_PRICING_COPY: Record<Locale, HomePricingCopy> = {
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

export function getHomePricingCopy(locale: Locale): HomePricingCopy {
  return HOME_PRICING_COPY[locale] ?? en;
}
