import type { Locale } from "@/lib/i18n-config";
import { modePageHref, modesHubHref, type ModePageId } from "@/lib/mode-pages";

/**
 * Home page FAQ (#faq), written for search and AI answer engines (SEO + GEO):
 * - every question is a real search query, phrased the way people ask it;
 * - `a` is a one-sentence direct answer that can be quoted on its own (shown in bold);
 * - `more` adds the detail a human wants next. JSON-LD and the .md twin use `a + more`.
 *
 * Trademark rule: never use third-party game names (e.g. the classic forbidden-words
 * board game or the forehead charades app) here. Describe the game instead.
 * Facts must match `pricing-plan.ts` and `mode-pages/content/*.json`.
 *
 * Item order is the same in every locale; `ITEM_LINKS` maps each index to a page.
 */
export interface HomeFaqItem {
  q: string;
  a: string;
  more: string;
}

export interface HomeFaqCopy {
  kicker: string;
  title: string;
  subtitle: string;
  /** Label of the small link under an answer. */
  more: string;
  /** Index 0 is the seasonal (Christmas) question, hidden after `SEASONAL_ENDS_AT`. */
  items: [HomeFaqItem, ...HomeFaqItem[]];
}

/** Christmas question shows until the holiday copy is swapped back to evergreen. */
const SEASONAL_ENDS_AT = "2027-01-08T00:00:00+03:00";

type FaqLink = "modes" | ModePageId | null;

const ITEM_LINKS: readonly FaqLink[] = [
  null, // Christmas party game (the #christmas section sits right above)
  null, // What is Tadado
  "modes", // Best word games on one phone
  "forbidden-words",
  "heads-up", // forehead guessing game (slug only, never shown as text)
  "imposter",
  "ai-decks",
  null, // Players
  null, // Free / pricing
  null, // Ads / cards
  null, // Languages
];

const en: HomeFaqCopy = {
  kicker: "FAQ",
  title: "Game night questions, answered.",
  subtitle:
    "How to play, how many players you need, what's free and how the AI builds a deck. Short answers first, the fun details right after.",
  more: "See how to play",
  items: [
    {
      q: "What is a good Christmas party game for a group?",
      a: "Tadado's free Christmas Soul deck is a one-phone party game made for holiday get-togethers.",
      more: "It's packed with words like Snowman, Mistletoe and Gingerbread, and plays as Forbidden Words, Forehead Guess or Imposter. No cards, no setup, no ads. Want it personal? Type “our family Christmas” and AI builds a custom deck in seconds.",
    },
    {
      q: "What is Tadado?",
      a: "Tadado is a party word game app for iPhone and Android where AI turns any topic into a playable deck.",
      more: "You get three game-night classics on one phone: Forbidden Words, Forehead Guess and Imposter. Pick a ready-made deck or type your own topic, pass the phone, and the first round starts in under a minute.",
    },
    {
      q: "What are the best word games to play with friends on one phone?",
      a: "The three favorites are describing a word without the forbidden clues, the forehead guessing game and the find-the-imposter game, and Tadado has all three.",
      more: "Forbidden Words is the team pick for loud groups, Forehead Guess is the quickest to explain to new players, and Imposter wins when your friends love bluffing. Every deck works in every mode.",
    },
    {
      q: "How do you play Forbidden Words?",
      a: "Describe the word on the card so your team guesses it, without saying any of the forbidden words listed under it.",
      more: "Split into two teams and take turns against the timer. A correct guess scores, a forbidden word costs you, and passes are limited. Tadado keeps the time and the score, so nobody has to.",
    },
    {
      q: "How do you play the forehead guessing game?",
      a: "Hold the phone to your forehead so you can't see the word, then guess it from your friends' clues before time runs out.",
      more: "Tilt the phone down when you get it and up to skip. It's the easiest mode for big groups and first-timers: no rules to read, instant laughs.",
    },
    {
      q: "How do you play Imposter, the find-the-spy word game?",
      a: "Everyone secretly sees the same word except the imposter, then the group gives one-word clues and votes on who is faking it.",
      more: "Pass one phone around so each player peeks at their card. The imposter has to blend in without knowing the word, and if caught can still steal the win by guessing it. Plays with 3 to 12 players.",
    },
    {
      q: "Can AI make a party game deck on any topic?",
      a: "Yes. Type any topic into Tadado's AI Studio and it writes a full, playable deck in about 30 seconds.",
      more: "Try your favorite show, a football club, 90s hits or your group chat's inside jokes. Every card gets a main word plus forbidden words, and the same deck plays in all three modes. One AI credit makes one deck.",
    },
    {
      q: "How many players do you need for Tadado?",
      a: "Two players are enough to start, and the games only get better as the group grows.",
      more: "Forehead Guess works from 2 players, Forbidden Words is best with 4 or more in two teams, and Imposter takes 3 to 12. Everyone shares one phone, so guests don't need to install anything.",
    },
    {
      q: "Is Tadado free?",
      a: "Yes. Tadado is free to download, and the Tadado Mix deck is free for everyone in all three modes.",
      more: "Tadado Premium unlocks every premium deck with a 3-day free trial, then $3.99 per week (US price). AI credits are optional one-time packs: 5 for $1.99, 15 for $4.99 or 40 for $9.99.",
    },
    {
      q: "Does Tadado have ads, and do you need cards?",
      a: "No ads and no cards: Tadado runs entirely on one phone, with nothing to print, shuffle or lose.",
      more: "You only pay if you choose Premium or AI credits. Purchases go through Apple or Google and can be restored on a new phone.",
    },
    {
      q: "Which languages does Tadado support?",
      a: "Tadado is available in 17 languages, including English, Spanish, Portuguese, French, German, Turkish and Japanese.",
      more: "Switch the language in the app and play with friends in your own. Mixed-language groups and language learners love it too.",
    },
  ],
};

const tr: HomeFaqCopy = {
  kicker: "SSS",
  title: "Oyun gecesi soruları, cevaplarıyla.",
  subtitle:
    "Nasıl oynanır, kaç kişi gerekir, ne ücretsiz, yapay zeka desteyi nasıl kurar? Önce kısa cevap, hemen ardından eğlenceli detaylar.",
  more: "Nasıl oynanır?",
  items: [
    {
      q: "Yılbaşı partisi için hangi grup oyunu oynanır?",
      a: "Tadado'nun ücretsiz Yılbaşı Ruhu destesi, yılbaşı buluşmaları için yapılmış tek telefonluk bir parti oyunu.",
      more: "Kardan adam, Çam ağacı, Zencefilli kurabiye gibi kelimelerle dolu; Yasaklı Kelimeler, Alnında Tahmin ya da Casus olarak oynanır. Kart yok, kurulum yok, reklam yok. Daha kişisel olsun mu? “Bizim ailenin yılbaşısı” yaz, yapay zeka saniyeler içinde size özel deste kursun.",
    },
    {
      q: "Tadado nedir?",
      a: "Tadado, yapay zekanın her konuyu oynanabilir bir desteye çevirdiği, iPhone ve Android için bir parti kelime oyunu uygulaması.",
      more: "Tek telefonda üç oyun gecesi klasiği var: Yasaklı Kelimeler, Alnında Tahmin ve Casus. Hazır bir deste seç ya da kendi konunu yaz, telefonu ortaya koy; ilk tur bir dakikadan kısa sürede başlar.",
    },
    {
      q: "Arkadaşlarla tek telefonda oynanacak en iyi kelime oyunları hangileri?",
      a: "En sevilen üçü; yasaklı kelimeleri söylemeden anlatma, alında tahmin ve aramızdaki casusu bulma oyunları. Tadado'da üçü de var.",
      more: "Yasaklı Kelimeler kalabalık ve gürültülü ekiplerin takım oyunu, Alnında Tahmin yeni gelenlere en hızlı anlatılan mod, Casus ise blöf sevenlerin favorisi. Her deste her modda oynanır.",
    },
    {
      q: "Yasaklı Kelimeler nasıl oynanır?",
      a: "Karttaki kelimeyi, altında yazan yasaklı kelimelerin hiçbirini söylemeden takımına anlatırsın; takımın bilmeye çalışır.",
      more: "İki takıma ayrılın ve süreye karşı sırayla oynayın. Doğru tahmin puan getirir, yasaklı kelime puan götürür, pas hakkı sınırlıdır. Süreyi ve skoru Tadado tutar, kimse kâğıt kalemle uğraşmaz.",
    },
    {
      q: "Alında kelime tahmin oyunu nasıl oynanır?",
      a: "Telefonu kelimeyi görmeyeceğin şekilde alnına tutarsın, süre bitmeden arkadaşlarının ipuçlarından kelimeyi bulursun.",
      more: "Bildiğinde telefonu aşağı, pas geçmek için yukarı eğ. Kalabalık gruplar ve ilk kez oynayanlar için en kolay mod: kural okumaya gerek yok, kahkaha anında başlar.",
    },
    {
      q: "Casus oyunu nasıl oynanır?",
      a: "Casus hariç herkes aynı gizli kelimeyi görür; sonra herkes tek kelimelik ipucu verir ve kimin rol yaptığını oylarsınız.",
      more: "Tek telefonu elden ele dolaştırın, herkes kartına gizlice baksın. Casus kelimeyi bilmeden aranıza karışmaya çalışır; yakalansa bile kelimeyi tahmin ederse oyunu kazanabilir. 3 ila 12 kişiyle oynanır.",
    },
    {
      q: "Yapay zeka her konuda oyun destesi hazırlayabilir mi?",
      a: "Evet. Tadado'nun AI Studio'suna herhangi bir konu yaz, yaklaşık 30 saniyede oynanabilir tam bir deste hazırlasın.",
      more: "Sevdiğin dizi, tuttuğun takım, 90'lar pop ya da grubunuzun iç şakaları; ne istersen. Her kartta bir ana kelime ve yasaklı kelimeler olur, aynı deste üç modda da oynanır. Bir AI kredisi bir deste oluşturur.",
    },
    {
      q: "Tadado kaç kişiyle oynanır?",
      a: "Başlamak için iki kişi yeterli; grup büyüdükçe oyun daha da eğlenceli olur.",
      more: "Alnında Tahmin 2 kişiden başlar, Yasaklı Kelimeler iki takımda 4 ve üzeri kişiyle en iyisidir, Casus 3 ila 12 kişiyle oynanır. Herkes tek telefonu paylaşır, misafirlerin bir şey indirmesine gerek yok.",
    },
    {
      q: "Tadado ücretsiz mi?",
      a: "Evet. Tadado'yu indirmek ücretsiz ve Tadado Mix destesi üç modda da herkese ücretsiz.",
      more: "Tadado Premium tüm premium desteleri 3 günlük ücretsiz denemeyle açar, sonrasında haftalık ücretlidir (ABD'de haftalık 3,99 $). AI kredileri isteğe bağlı tek seferlik paketlerdir: 5 kredi 1,99 $, 15 kredi 4,99 $, 40 kredi 9,99 $.",
    },
    {
      q: "Tadado'da reklam var mı, kart gerekiyor mu?",
      a: "Reklam da yok, kart da: Tadado tamamen tek telefonda oynanır; basılacak, karıştırılacak ya da kaybolacak bir şey yok.",
      more: "Yalnızca Premium ya da AI kredisi seçersen ödeme yaparsın. Satın alımlar Apple veya Google üzerinden yapılır ve yeni telefonda geri yüklenebilir.",
    },
    {
      q: "Tadado hangi dilleri destekliyor?",
      a: "Tadado; Türkçe, İngilizce, İspanyolca, Almanca, Fransızca ve Japonca dahil 17 dilde kullanılabilir.",
      more: "Uygulamada dili değiştir, arkadaşlarınla kendi dilinde oyna. Farklı dillerden arkadaş grupları ve dil öğrenenler de bayılıyor.",
    },
  ],
};

const es: HomeFaqCopy = {
  kicker: "Preguntas frecuentes",
  title: "Tus dudas de noche de juegos, resueltas.",
  subtitle:
    "Cómo se juega, cuántos jugadores hacen falta, qué es gratis y cómo la IA crea un mazo. Primero la respuesta corta, luego los detalles divertidos.",
  more: "Ver cómo se juega",
  items: [
    {
      q: "¿Qué juego de grupo es bueno para una fiesta de Navidad?",
      a: "El mazo gratis Espíritu navideño de Tadado es un juego de fiesta para un solo móvil pensado para las reuniones navideñas.",
      more: "Trae palabras como Muñeco de nieve, Muérdago y Trineo, y se juega como Palabras prohibidas, Adivina en la frente o Impostor. Sin cartas, sin preparación, sin anuncios. ¿Algo más personal? Escribe “la Navidad de mi familia” y la IA crea un mazo a medida en segundos.",
    },
    {
      q: "¿Qué es Tadado?",
      a: "Tadado es una app de juegos de palabras para fiestas, para iPhone y Android, donde la IA convierte cualquier tema en un mazo jugable.",
      more: "Tienes tres clásicos de la noche de juegos en un solo móvil: Palabras prohibidas, Adivina en la frente e Impostor. Elige un mazo listo o escribe tu tema, pasa el móvil y la primera ronda empieza en menos de un minuto.",
    },
    {
      q: "¿Cuáles son los mejores juegos de palabras para jugar con amigos en un móvil?",
      a: "Los tres favoritos son describir una palabra sin decir las pistas prohibidas, adivinar con el móvil en la frente y descubrir al impostor, y Tadado tiene los tres.",
      more: "Palabras prohibidas es el juego por equipos para grupos ruidosos, Adivina en la frente es el más rápido de explicar y Impostor gana cuando a tus amigos les encanta farolear. Cada mazo funciona en todos los modos.",
    },
    {
      q: "¿Cómo se juega a Palabras prohibidas?",
      a: "Describe la palabra de la carta para que tu equipo la adivine, sin decir ninguna de las palabras prohibidas que aparecen debajo.",
      more: "Formad dos equipos y jugad por turnos contra el reloj. Acertar suma, decir una palabra prohibida resta y los pases son limitados. Tadado lleva el tiempo y la puntuación por vosotros.",
    },
    {
      q: "¿Cómo se juega a adivinar la palabra en la frente?",
      a: "Ponte el móvil en la frente sin ver la palabra y adivínala con las pistas de tus amigos antes de que se acabe el tiempo.",
      more: "Inclina el móvil hacia abajo cuando aciertes y hacia arriba para pasar. Es el modo más fácil para grupos grandes y principiantes: nada de reglas largas, risas al instante.",
    },
    {
      q: "¿Cómo se juega a Impostor, el juego de encontrar al espía?",
      a: "Todos ven en secreto la misma palabra excepto el impostor; luego cada uno da una pista de una palabra y votáis quién está fingiendo.",
      more: "Pasad un solo móvil para que cada jugador mire su carta. El impostor debe disimular sin saber la palabra y, aunque lo pillen, puede ganar si la adivina. Para 3 a 12 jugadores.",
    },
    {
      q: "¿Puede la IA crear un mazo de juego sobre cualquier tema?",
      a: "Sí. Escribe cualquier tema en el AI Studio de Tadado y en unos 30 segundos tendrás un mazo completo y jugable.",
      more: "Prueba con tu serie favorita, un club de fútbol, éxitos de los 90 o las bromas internas de tu grupo. Cada carta trae una palabra principal y sus palabras prohibidas, y el mismo mazo sirve en los tres modos. Un crédito de IA crea un mazo.",
    },
    {
      q: "¿Cuántos jugadores hacen falta para Tadado?",
      a: "Con dos jugadores ya podéis empezar, y cuanto más grande es el grupo, mejor.",
      more: "Adivina en la frente funciona desde 2 jugadores, Palabras prohibidas es mejor con 4 o más en dos equipos e Impostor admite de 3 a 12. Todos comparten un móvil, así que los invitados no instalan nada.",
    },
    {
      q: "¿Tadado es gratis?",
      a: "Sí. Tadado se descarga gratis y el mazo Tadado Mix es gratis para todos en los tres modos.",
      more: "Tadado Premium desbloquea todos los mazos premium con 3 días de prueba gratis y después 3,99 $ a la semana (precio en EE. UU.). Los créditos de IA son packs opcionales de pago único: 5 por 1,99 $, 15 por 4,99 $ o 40 por 9,99 $.",
    },
    {
      q: "¿Tadado tiene anuncios? ¿Hacen falta cartas?",
      a: "Ni anuncios ni cartas: Tadado funciona entero en un móvil, sin nada que imprimir, barajar o perder.",
      more: "Solo pagas si eliges Premium o créditos de IA. Las compras se hacen con Apple o Google y se pueden restaurar en un móvil nuevo.",
    },
    {
      q: "¿En qué idiomas está Tadado?",
      a: "Tadado está disponible en 17 idiomas, entre ellos español, inglés, portugués, francés, alemán y turco.",
      more: "Cambia el idioma en la app y juega con tus amigos en el tuyo. También triunfa en grupos internacionales y entre quienes aprenden idiomas.",
    },
  ],
};

const ptBR: HomeFaqCopy = {
  kicker: "Perguntas frequentes",
  title: "Dúvidas da noite de jogos, respondidas.",
  subtitle:
    "Como jogar, quantos jogadores precisa, o que é grátis e como a IA monta um baralho. Primeiro a resposta curta, depois os detalhes divertidos.",
  more: "Veja como jogar",
  items: [
    {
      q: "Qual é um bom jogo em grupo para a festa de Natal?",
      a: "O baralho grátis Alma de Natal do Tadado é um jogo de festa para um celular feito para as reuniões de fim de ano.",
      more: "Ele vem cheio de palavras como Boneco de neve, Visco e Trenó, e dá para jogar como Palavras Proibidas, Na Testa ou Impostor. Sem cartas, sem preparação, sem anúncios. Quer algo mais pessoal? Escreva “o Natal da minha família” e a IA cria um baralho sob medida em segundos.",
    },
    {
      q: "O que é o Tadado?",
      a: "Tadado é um app de jogos de palavras para festas, no iPhone e no Android, em que a IA transforma qualquer tema em um baralho jogável.",
      more: "São três clássicos da noite de jogos em um celular: Palavras Proibidas, Na Testa e Impostor. Escolha um baralho pronto ou digite seu tema, passe o celular e a primeira rodada começa em menos de um minuto.",
    },
    {
      q: "Quais são os melhores jogos de palavras para jogar com amigos em um celular?",
      a: "Os três favoritos são descrever a palavra sem dizer as dicas proibidas, adivinhar com o celular na testa e descobrir o impostor, e o Tadado tem os três.",
      more: "Palavras Proibidas é o jogo de equipe para turmas animadas, Na Testa é o mais rápido de explicar e Impostor brilha quando seus amigos adoram blefar. Todo baralho funciona em todos os modos.",
    },
    {
      q: "Como se joga Palavras Proibidas?",
      a: "Descreva a palavra da carta para o seu time adivinhar, sem dizer nenhuma das palavras proibidas listadas embaixo.",
      more: "Dividam-se em dois times e joguem em turnos contra o tempo. Acerto soma ponto, palavra proibida tira ponto e os passes são limitados. O Tadado marca o tempo e o placar para vocês.",
    },
    {
      q: "Como se joga o jogo de adivinhar com o celular na testa?",
      a: "Coloque o celular na testa sem ver a palavra e adivinhe pelas dicas dos amigos antes que o tempo acabe.",
      more: "Incline o celular para baixo quando acertar e para cima para pular. É o modo mais fácil para grupos grandes e iniciantes: sem regras para ler, risada na hora.",
    },
    {
      q: "Como se joga Impostor, o jogo de achar o espião?",
      a: "Todos veem em segredo a mesma palavra, menos o impostor; depois cada um dá uma dica de uma palavra e o grupo vota em quem está fingindo.",
      more: "Passem um único celular para cada um espiar a sua carta. O impostor precisa disfarçar sem saber a palavra e, mesmo descoberto, pode vencer se adivinhá-la. De 3 a 12 jogadores.",
    },
    {
      q: "A IA consegue criar um baralho de jogo sobre qualquer tema?",
      a: "Sim. Digite qualquer tema no AI Studio do Tadado e ele escreve um baralho completo e jogável em cerca de 30 segundos.",
      more: "Experimente sua série favorita, um time de futebol, hits dos anos 90 ou as piadas internas do grupo. Cada carta tem uma palavra principal e palavras proibidas, e o mesmo baralho funciona nos três modos. Um crédito de IA cria um baralho.",
    },
    {
      q: "Quantos jogadores precisa para jogar Tadado?",
      a: "Dois jogadores já bastam para começar, e quanto maior o grupo, melhor fica.",
      more: "Na Testa funciona a partir de 2 jogadores, Palavras Proibidas é melhor com 4 ou mais em dois times e Impostor vai de 3 a 12. Todo mundo usa um celular só, então os convidados não precisam instalar nada.",
    },
    {
      q: "O Tadado é grátis?",
      a: "Sim. O Tadado é grátis para baixar e o baralho Tadado Mix é grátis para todos nos três modos.",
      more: "O Tadado Premium libera todos os baralhos premium com 3 dias de teste grátis e depois custa US$ 3,99 por semana (preço nos EUA). Créditos de IA são pacotes opcionais de compra única: 5 por US$ 1,99, 15 por US$ 4,99 ou 40 por US$ 9,99.",
    },
    {
      q: "O Tadado tem anúncios? Precisa de cartas?",
      a: "Nem anúncios nem cartas: o Tadado roda inteiro em um celular, sem nada para imprimir, embaralhar ou perder.",
      more: "Você só paga se escolher o Premium ou créditos de IA. As compras são feitas pela Apple ou pelo Google e podem ser restauradas em um celular novo.",
    },
    {
      q: "Em quais idiomas o Tadado está disponível?",
      a: "O Tadado está disponível em 17 idiomas, incluindo português, inglês, espanhol, francês, alemão e turco.",
      more: "Troque o idioma no app e jogue com os amigos no seu idioma. Também faz sucesso em grupos internacionais e com quem está aprendendo outra língua.",
    },
  ],
};

const fr: HomeFaqCopy = {
  kicker: "FAQ",
  title: "Vos questions de soirée jeux, nos réponses.",
  subtitle:
    "Comment jouer, combien de joueurs, ce qui est gratuit et comment l'IA crée un deck. La réponse courte d'abord, les détails sympas juste après.",
  more: "Voir comment jouer",
  items: [
    {
      q: "Quel jeu de groupe pour une soirée de Noël ?",
      a: "Le deck gratuit Esprit de Noël de Tadado est un jeu d'ambiance sur un seul téléphone, pensé pour les fêtes de fin d'année.",
      more: "Il regorge de mots comme Bonhomme de neige, Gui et Traîneau, et se joue en Mots interdits, Devine sur le front ou Imposteur. Pas de cartes, pas d'installation, pas de pub. Envie de plus perso ? Écris « le Noël de notre famille » et l'IA crée un deck sur mesure en quelques secondes.",
    },
    {
      q: "Qu'est-ce que Tadado ?",
      a: "Tadado est une appli de jeux de mots pour soirées, sur iPhone et Android, où l'IA transforme n'importe quel thème en deck jouable.",
      more: "Trois classiques des soirées jeux sur un seul téléphone : Mots interdits, Devine sur le front et Imposteur. Choisis un deck prêt ou tape ton thème, fais tourner le téléphone, et la première manche démarre en moins d'une minute.",
    },
    {
      q: "Quels sont les meilleurs jeux de mots à jouer entre amis sur un seul téléphone ?",
      a: "Les trois favoris sont faire deviner un mot sans les indices interdits, deviner le mot sur son front et démasquer l'imposteur, et Tadado propose les trois.",
      more: "Mots interdits est le jeu d'équipe des groupes bruyants, Devine sur le front le plus rapide à expliquer, et Imposteur gagne quand tes amis adorent bluffer. Chaque deck fonctionne dans tous les modes.",
    },
    {
      q: "Comment jouer à Mots interdits ?",
      a: "Fais deviner le mot de la carte à ton équipe sans prononcer aucun des mots interdits écrits dessous.",
      more: "Formez deux équipes et jouez à tour de rôle contre la montre. Une bonne réponse rapporte un point, un mot interdit en coûte un, et les passes sont limités. Tadado gère le chrono et les scores.",
    },
    {
      q: "Comment jouer au jeu du mot sur le front ?",
      a: "Pose le téléphone sur ton front sans voir le mot, puis devine-le grâce aux indices de tes amis avant la fin du temps.",
      more: "Penche le téléphone vers le bas quand tu trouves, vers le haut pour passer. C'est le mode le plus simple pour les grands groupes et les débutants : aucune règle à lire, fous rires immédiats.",
    },
    {
      q: "Comment jouer à Imposteur, le jeu où il faut trouver l'espion ?",
      a: "Tout le monde voit en secret le même mot sauf l'imposteur, puis chacun donne un indice d'un mot et le groupe vote pour démasquer le tricheur.",
      more: "Faites passer un seul téléphone pour que chacun regarde sa carte. L'imposteur doit se fondre dans le groupe sans connaître le mot et, même démasqué, il peut gagner en le devinant. De 3 à 12 joueurs.",
    },
    {
      q: "L'IA peut-elle créer un deck de jeu sur n'importe quel thème ?",
      a: "Oui. Tape n'importe quel thème dans l'AI Studio de Tadado et il écrit un deck complet et jouable en 30 secondes environ.",
      more: "Ta série préférée, un club de foot, les tubes des années 90 ou les blagues de ton groupe : tout marche. Chaque carte a un mot principal et ses mots interdits, et le même deck se joue dans les trois modes. Un crédit IA crée un deck.",
    },
    {
      q: "Combien de joueurs faut-il pour jouer à Tadado ?",
      a: "Deux joueurs suffisent pour commencer, et plus le groupe est grand, plus c'est drôle.",
      more: "Devine sur le front se joue dès 2 joueurs, Mots interdits est idéal à 4 ou plus en deux équipes, et Imposteur va de 3 à 12. Tout le monde partage un téléphone, les invités n'ont rien à installer.",
    },
    {
      q: "Tadado est-il gratuit ?",
      a: "Oui. Tadado se télécharge gratuitement et le deck Tadado Mix est gratuit pour tous dans les trois modes.",
      more: "Tadado Premium débloque tous les decks premium avec 3 jours d'essai gratuit, puis 3,99 $ par semaine (prix aux États-Unis). Les crédits IA sont des packs facultatifs à l'achat unique : 5 pour 1,99 $, 15 pour 4,99 $ ou 40 pour 9,99 $.",
    },
    {
      q: "Tadado a-t-il des pubs ? Faut-il des cartes ?",
      a: "Ni pub ni cartes : Tadado tient entièrement sur un téléphone, rien à imprimer, à mélanger ou à perdre.",
      more: "Tu ne paies que si tu choisis Premium ou des crédits IA. Les achats passent par Apple ou Google et se restaurent sur un nouveau téléphone.",
    },
    {
      q: "En quelles langues Tadado est-il disponible ?",
      a: "Tadado est disponible en 17 langues, dont le français, l'anglais, l'espagnol, l'allemand, l'italien et le portugais.",
      more: "Change la langue dans l'appli et joue avec tes amis dans la tienne. Parfait aussi pour les groupes internationaux et ceux qui apprennent une langue.",
    },
  ],
};

const de: HomeFaqCopy = {
  kicker: "FAQ",
  title: "Deine Spieleabend-Fragen, beantwortet.",
  subtitle:
    "Wie man spielt, wie viele Leute man braucht, was kostenlos ist und wie die KI ein Deck baut. Erst die kurze Antwort, dann die spaßigen Details.",
  more: "So wird gespielt",
  items: [
    {
      q: "Welches Gruppenspiel passt zur Weihnachtsfeier?",
      a: "Das kostenlose Deck Weihnachtsstimmung von Tadado ist ein Partyspiel für ein Handy, gemacht für Feiertagsrunden.",
      more: "Es steckt voller Wörter wie Schneemann, Mistelzweig und Lebkuchen und lässt sich als Verbotene Wörter, Stirnraten oder Hochstapler spielen. Keine Karten, kein Aufbau, keine Werbung. Lieber persönlich? Gib „unser Familien-Weihnachten“ ein und die KI baut in Sekunden ein eigenes Deck.",
    },
    {
      q: "Was ist Tadado?",
      a: "Tadado ist eine Partyspiel-App mit Wortspielen für iPhone und Android, in der KI jedes Thema in ein spielbares Deck verwandelt.",
      more: "Du bekommst drei Spieleabend-Klassiker auf einem Handy: Verbotene Wörter, Stirnraten und Hochstapler. Wähle ein fertiges Deck oder tippe dein eigenes Thema, reich das Handy weiter, und die erste Runde startet in unter einer Minute.",
    },
    {
      q: "Was sind die besten Wortspiele für Freunde auf einem Handy?",
      a: "Die drei Favoriten sind Begriffe erklären ohne verbotene Wörter, Stirnraten und den Hochstapler entlarven, und Tadado hat alle drei.",
      more: "Verbotene Wörter ist das Teamspiel für laute Runden, Stirnraten ist am schnellsten erklärt und Hochstapler gewinnt, wenn deine Freunde gern bluffen. Jedes Deck funktioniert in jedem Modus.",
    },
    {
      q: "Wie spielt man Verbotene Wörter?",
      a: "Erkläre deinem Team das Wort auf der Karte, ohne eines der darunter stehenden verbotenen Wörter zu sagen.",
      more: "Bildet zwei Teams und spielt abwechselnd gegen die Uhr. Ein richtiger Tipp bringt einen Punkt, ein verbotenes Wort kostet einen, und Pässe sind begrenzt. Zeit und Punkte zählt Tadado für euch.",
    },
    {
      q: "Wie funktioniert Stirnraten mit dem Handy?",
      a: "Halte das Handy an die Stirn, ohne das Wort zu sehen, und errate es aus den Hinweisen deiner Freunde, bevor die Zeit abläuft.",
      more: "Kipp das Handy nach unten, wenn du es hast, und nach oben zum Überspringen. Der einfachste Modus für große Gruppen und Neulinge: keine Regeln lesen, sofort Lacher.",
    },
    {
      q: "Wie spielt man Hochstapler, das Spiel, in dem man den Spion findet?",
      a: "Alle sehen heimlich dasselbe Wort, nur der Hochstapler nicht; dann gibt jeder einen Ein-Wort-Hinweis und die Gruppe stimmt ab, wer blufft.",
      more: "Gebt ein Handy herum, damit jeder seine Karte ansieht. Der Hochstapler muss mitspielen, ohne das Wort zu kennen, und kann selbst entlarvt noch gewinnen, wenn er es errät. Für 3 bis 12 Spieler.",
    },
    {
      q: "Kann KI ein Partyspiel-Deck zu jedem Thema erstellen?",
      a: "Ja. Gib ein beliebiges Thema in Tadados AI Studio ein und es schreibt in etwa 30 Sekunden ein komplettes, spielbares Deck.",
      more: "Deine Lieblingsserie, ein Fußballverein, 90er-Hits oder die Insider-Witze deiner Gruppe: alles geht. Jede Karte hat ein Hauptwort und verbotene Wörter, und dasselbe Deck läuft in allen drei Modi. Ein KI-Credit erstellt ein Deck.",
    },
    {
      q: "Wie viele Spieler braucht man für Tadado?",
      a: "Zu zweit könnt ihr schon loslegen, und je größer die Gruppe, desto besser wird es.",
      more: "Stirnraten geht ab 2 Spielern, Verbotene Wörter ist am besten ab 4 in zwei Teams, und Hochstapler spielt man zu 3 bis 12. Alle teilen sich ein Handy, Gäste müssen nichts installieren.",
    },
    {
      q: "Ist Tadado kostenlos?",
      a: "Ja. Tadado ist kostenlos herunterzuladen, und das Deck Tadado Mix ist für alle in allen drei Modi gratis.",
      more: "Tadado Premium schaltet alle Premium-Decks frei, mit 3 Tagen Gratis-Test, danach 3,99 $ pro Woche (US-Preis). KI-Credits sind optionale Einmalpakete: 5 für 1,99 $, 15 für 4,99 $ oder 40 für 9,99 $.",
    },
    {
      q: "Hat Tadado Werbung, und braucht man Karten?",
      a: "Keine Werbung, keine Karten: Tadado läuft komplett auf einem Handy, nichts zum Drucken, Mischen oder Verlieren.",
      more: "Du zahlst nur, wenn du Premium oder KI-Credits wählst. Käufe laufen über Apple oder Google und lassen sich auf einem neuen Handy wiederherstellen.",
    },
    {
      q: "In welchen Sprachen gibt es Tadado?",
      a: "Tadado gibt es in 17 Sprachen, darunter Deutsch, Englisch, Spanisch, Französisch, Italienisch und Türkisch.",
      more: "Stell die Sprache in der App um und spiel mit Freunden in deiner Sprache. Auch beliebt bei internationalen Gruppen und beim Sprachenlernen.",
    },
  ],
};

const it: HomeFaqCopy = {
  kicker: "FAQ",
  title: "Le domande della serata giochi, con risposta.",
  subtitle:
    "Come si gioca, quanti giocatori servono, cosa è gratis e come l'IA crea un mazzo. Prima la risposta breve, poi i dettagli divertenti.",
  more: "Scopri come si gioca",
  items: [
    {
      q: "Qual è un buon gioco di gruppo per la festa di Natale?",
      a: "Il mazzo gratuito Spirito natalizio di Tadado è un party game per un solo telefono pensato per le feste.",
      more: "È pieno di parole come Pupazzo di neve, Vischio e Slitta, e si gioca come Parole vietate, Indovina sulla fronte o Impostore. Niente carte, niente preparazione, niente pubblicità. Vuoi qualcosa di più personale? Scrivi “il Natale della nostra famiglia” e l'IA crea un mazzo su misura in pochi secondi.",
    },
    {
      q: "Che cos'è Tadado?",
      a: "Tadado è un'app di giochi di parole per feste, per iPhone e Android, in cui l'IA trasforma qualsiasi argomento in un mazzo giocabile.",
      more: "Hai tre classici della serata giochi su un solo telefono: Parole vietate, Indovina sulla fronte e Impostore. Scegli un mazzo pronto o scrivi il tuo argomento, passa il telefono e il primo round parte in meno di un minuto.",
    },
    {
      q: "Quali sono i migliori giochi di parole da fare con gli amici su un telefono?",
      a: "I tre preferiti sono far indovinare una parola senza dire gli indizi vietati, indovinare la parola sulla fronte e scovare l'impostore, e Tadado li ha tutti e tre.",
      more: "Parole vietate è il gioco a squadre per i gruppi rumorosi, Indovina sulla fronte è il più veloce da spiegare e Impostore vince quando i tuoi amici adorano bluffare. Ogni mazzo funziona in ogni modalità.",
    },
    {
      q: "Come si gioca a Parole vietate?",
      a: "Descrivi la parola sulla carta alla tua squadra senza dire nessuna delle parole vietate scritte sotto.",
      more: "Dividetevi in due squadre e giocate a turno contro il tempo. Una risposta giusta vale un punto, una parola vietata te lo toglie e i passi sono limitati. Tempo e punteggio li tiene Tadado.",
    },
    {
      q: "Come si gioca a indovinare la parola sulla fronte?",
      a: "Appoggia il telefono sulla fronte senza vedere la parola e indovinala dagli indizi degli amici prima che scada il tempo.",
      more: "Inclina il telefono in giù quando indovini e in su per passare. È la modalità più facile per gruppi numerosi e principianti: nessuna regola da leggere, risate immediate.",
    },
    {
      q: "Come si gioca a Impostore, il gioco in cui si scova la spia?",
      a: "Tutti vedono in segreto la stessa parola tranne l'impostore; poi ognuno dà un indizio di una parola e il gruppo vota chi sta fingendo.",
      more: "Passatevi un solo telefono perché ognuno guardi la sua carta. L'impostore deve mimetizzarsi senza conoscere la parola e, anche se scoperto, può vincere indovinandola. Da 3 a 12 giocatori.",
    },
    {
      q: "L'IA può creare un mazzo di gioco su qualsiasi argomento?",
      a: "Sì. Scrivi un argomento qualsiasi nell'AI Studio di Tadado e in circa 30 secondi avrai un mazzo completo e giocabile.",
      more: "La tua serie preferita, una squadra di calcio, le hit anni '90 o le battute del tuo gruppo: va bene tutto. Ogni carta ha una parola principale e le sue parole vietate, e lo stesso mazzo si gioca in tutte e tre le modalità. Un credito IA crea un mazzo.",
    },
    {
      q: "Quanti giocatori servono per Tadado?",
      a: "Bastano due giocatori per iniziare, e più il gruppo è grande più ci si diverte.",
      more: "Indovina sulla fronte funziona da 2 giocatori, Parole vietate rende al meglio con 4 o più in due squadre e Impostore va da 3 a 12. Tutti usano un solo telefono, gli ospiti non devono installare nulla.",
    },
    {
      q: "Tadado è gratis?",
      a: "Sì. Tadado si scarica gratis e il mazzo Tadado Mix è gratuito per tutti in tutte e tre le modalità.",
      more: "Tadado Premium sblocca tutti i mazzi premium con 3 giorni di prova gratuita, poi 3,99 $ a settimana (prezzo USA). I crediti IA sono pacchetti facoltativi a pagamento unico: 5 a 1,99 $, 15 a 4,99 $ o 40 a 9,99 $.",
    },
    {
      q: "Tadado ha pubblicità? Servono le carte?",
      a: "Niente pubblicità e niente carte: Tadado sta tutto in un telefono, niente da stampare, mescolare o perdere.",
      more: "Paghi solo se scegli Premium o i crediti IA. Gli acquisti passano da Apple o Google e si possono ripristinare su un nuovo telefono.",
    },
    {
      q: "In quali lingue è disponibile Tadado?",
      a: "Tadado è disponibile in 17 lingue, tra cui italiano, inglese, spagnolo, francese, tedesco e portoghese.",
      more: "Cambia lingua nell'app e gioca con gli amici nella tua. Piace molto anche ai gruppi internazionali e a chi studia una lingua.",
    },
  ],
};

const ru: HomeFaqCopy = {
  kicker: "Вопросы и ответы",
  title: "Вопросы об игровом вечере, с ответами.",
  subtitle:
    "Как играть, сколько нужно игроков, что бесплатно и как ИИ собирает колоду. Сначала короткий ответ, потом самое интересное.",
  more: "Как играть",
  items: [
    {
      q: "Во что поиграть компанией на Новый год?",
      a: "Бесплатная колода «Новогоднее настроение» в Tadado — это игра для вечеринки на одном телефоне, созданная для праздников.",
      more: "В ней слова вроде Снеговик, Ёлка и Мандарин, а играть можно в Запретные слова, Слово на лбу или Самозванца. Без карточек, без подготовки, без рекламы. Хочется чего-то своего? Напиши «наш семейный Новый год», и ИИ за секунды соберёт личную колоду.",
    },
    {
      q: "Что такое Tadado?",
      a: "Tadado — это приложение со словесными играми для вечеринок на iPhone и Android, где ИИ превращает любую тему в готовую колоду.",
      more: "На одном телефоне три классики игровых вечеров: Запретные слова, Слово на лбу и Самозванец. Выбери готовую колоду или впиши свою тему, передай телефон, и первый раунд начнётся меньше чем через минуту.",
    },
    {
      q: "Какие словесные игры лучше всего играть с друзьями на одном телефоне?",
      a: "Три любимые: объяснить слово, не называя запретных подсказок, угадать слово на лбу и вычислить самозванца, и все три есть в Tadado.",
      more: "Запретные слова — командная игра для шумных компаний, Слово на лбу проще всего объяснить новичкам, а Самозванец выигрывает, если друзья любят блефовать. Каждая колода работает во всех режимах.",
    },
    {
      q: "Как играть в Запретные слова?",
      a: "Объясни своей команде слово с карточки, не произнося ни одного из запретных слов, написанных под ним.",
      more: "Разделитесь на две команды и играйте по очереди на время. За угаданное слово очко, за запретное слово штраф, пропуски ограничены. Время и счёт Tadado ведёт сам.",
    },
    {
      q: "Как играть в игру «слово на лбу»?",
      a: "Приложи телефон ко лбу, не видя слова, и угадай его по подсказкам друзей, пока не кончилось время.",
      more: "Наклони телефон вниз, когда угадал, и вверх, чтобы пропустить. Самый простой режим для больших компаний и новичков: правила читать не нужно, смех с первой секунды.",
    },
    {
      q: "Как играть в Самозванца — игру, где надо найти шпиона?",
      a: "Все тайно видят одно и то же слово, кроме самозванца; затем каждый даёт подсказку из одного слова, и компания голосует, кто притворяется.",
      more: "Передавайте один телефон, чтобы каждый посмотрел свою карточку. Самозванец должен слиться с толпой, не зная слова, а если его раскрыли, он всё ещё может победить, угадав его. От 3 до 12 игроков.",
    },
    {
      q: "Может ли ИИ сделать колоду для игры на любую тему?",
      a: "Да. Впиши любую тему в AI Studio в Tadado, и примерно за 30 секунд он напишет полную колоду, готовую к игре.",
      more: "Любимый сериал, футбольный клуб, хиты 90-х или шутки вашей компании — подойдёт что угодно. На каждой карточке главное слово и запретные слова, а одна колода играется во всех трёх режимах. Один ИИ-кредит создаёт одну колоду.",
    },
    {
      q: "Сколько нужно игроков для Tadado?",
      a: "Чтобы начать, хватит двоих, а чем больше компания, тем веселее.",
      more: "Слово на лбу работает от 2 игроков, Запретные слова лучше всего от 4 человек в двух командах, Самозванец — от 3 до 12. Все играют на одном телефоне, гостям ничего не нужно устанавливать.",
    },
    {
      q: "Tadado бесплатный?",
      a: "Да. Tadado можно скачать бесплатно, а колода Tadado Mix бесплатна для всех во всех трёх режимах.",
      more: "Tadado Premium открывает все премиум-колоды с 3-дневным бесплатным пробным периодом, затем $3,99 в неделю (цена в США). ИИ-кредиты — необязательные разовые пакеты: 5 за $1,99, 15 за $4,99 или 40 за $9,99.",
    },
    {
      q: "Есть ли в Tadado реклама и нужны ли карточки?",
      a: "Ни рекламы, ни карточек: Tadado целиком работает на одном телефоне, ничего не нужно печатать, тасовать или терять.",
      more: "Платишь только если выберешь Premium или ИИ-кредиты. Покупки проходят через Apple или Google и восстанавливаются на новом телефоне.",
    },
    {
      q: "На каких языках доступен Tadado?",
      a: "Tadado доступен на 17 языках, включая русский, английский, немецкий, испанский, французский и турецкий.",
      more: "Переключи язык в приложении и играй с друзьями на своём. Отлично подходит и для интернациональных компаний, и для тех, кто учит язык.",
    },
  ],
};

const el: HomeFaqCopy = {
  kicker: "Συχνές ερωτήσεις",
  title: "Οι απορίες της βραδιάς παιχνιδιού, απαντημένες.",
  subtitle:
    "Πώς παίζεται, πόσοι παίκτες χρειάζονται, τι είναι δωρεάν και πώς το AI φτιάχνει τράπουλα. Πρώτα η σύντομη απάντηση, μετά οι διασκεδαστικές λεπτομέρειες.",
  more: "Δες πώς παίζεται",
  items: [
    {
      q: "Ποιο ομαδικό παιχνίδι ταιριάζει σε χριστουγεννιάτικο πάρτι;",
      a: "Η δωρεάν τράπουλα «Χριστουγεννιάτικη διάθεση» του Tadado είναι παιχνίδι για πάρτι σε ένα κινητό, φτιαγμένο για τις γιορτές.",
      more: "Έχει λέξεις όπως Χιονάνθρωπος, Γκι και Έλκηθρο, και παίζεται ως Απαγορευμένες λέξεις, Μάντεψε στο μέτωπο ή Απατεώνας. Χωρίς κάρτες, χωρίς προετοιμασία, χωρίς διαφημίσεις. Θες κάτι πιο προσωπικό; Γράψε «τα οικογενειακά μας Χριστούγεννα» και το AI φτιάχνει δική σας τράπουλα σε δευτερόλεπτα.",
    },
    {
      q: "Τι είναι το Tadado;",
      a: "Το Tadado είναι εφαρμογή με παιχνίδια λέξεων για πάρτι, για iPhone και Android, όπου το AI μετατρέπει οποιοδήποτε θέμα σε τράπουλα.",
      more: "Έχεις τρία κλασικά παιχνίδια σε ένα κινητό: Απαγορευμένες λέξεις, Μάντεψε στο μέτωπο και Απατεώνας. Διάλεξε έτοιμη τράπουλα ή γράψε το θέμα σου, δώσε το κινητό, και ο πρώτος γύρος ξεκινά σε λιγότερο από ένα λεπτό.",
    },
    {
      q: "Ποια είναι τα καλύτερα παιχνίδια λέξεων με φίλους σε ένα κινητό;",
      a: "Τα τρία αγαπημένα είναι να περιγράφεις λέξη χωρίς τις απαγορευμένες, να μαντεύεις τη λέξη στο μέτωπο και να βρίσκεις τον απατεώνα, και το Tadado τα έχει όλα.",
      more: "Οι Απαγορευμένες λέξεις είναι το ομαδικό για τις φασαριόζικες παρέες, το Μάντεψε στο μέτωπο εξηγείται πιο γρήγορα, και ο Απατεώνας κερδίζει όταν οι φίλοι σου λατρεύουν την μπλόφα. Κάθε τράπουλα παίζει σε κάθε τρόπο.",
    },
    {
      q: "Πώς παίζονται οι Απαγορευμένες λέξεις;",
      a: "Περιγράφεις τη λέξη της κάρτας στην ομάδα σου χωρίς να πεις καμία από τις απαγορευμένες λέξεις που γράφει από κάτω.",
      more: "Χωριστείτε σε δύο ομάδες και παίξτε εναλλάξ με χρονόμετρο. Η σωστή απάντηση φέρνει πόντο, η απαγορευμένη λέξη σου κοστίζει και τα πάσο είναι περιορισμένα. Χρόνο και σκορ τα κρατά το Tadado.",
    },
    {
      q: "Πώς παίζεται το παιχνίδι με τη λέξη στο μέτωπο;",
      a: "Βάζεις το κινητό στο μέτωπο χωρίς να βλέπεις τη λέξη και τη μαντεύεις από τα στοιχεία των φίλων πριν τελειώσει ο χρόνος.",
      more: "Γείρε το κινητό κάτω όταν τη βρεις και πάνω για πάσο. Ο πιο εύκολος τρόπος για μεγάλες παρέες και αρχάριους: δεν διαβάζεις κανόνες, γελάς αμέσως.",
    },
    {
      q: "Πώς παίζεται ο Απατεώνας, το παιχνίδι όπου βρίσκεις τον κατάσκοπο;",
      a: "Όλοι βλέπουν κρυφά την ίδια λέξη εκτός από τον απατεώνα· μετά ο καθένας δίνει ένα στοιχείο μίας λέξης και η παρέα ψηφίζει ποιος προσποιείται.",
      more: "Περάστε ένα κινητό για να δει ο καθένας την κάρτα του. Ο απατεώνας πρέπει να μπερδευτεί χωρίς να ξέρει τη λέξη και, ακόμα κι αν πιαστεί, κερδίζει αν τη μαντέψει. Για 3 έως 12 παίκτες.",
    },
    {
      q: "Μπορεί το AI να φτιάξει τράπουλα για παιχνίδι σε οποιοδήποτε θέμα;",
      a: "Ναι. Γράψε οποιοδήποτε θέμα στο AI Studio του Tadado και σε περίπου 30 δευτερόλεπτα έχεις πλήρη τράπουλα έτοιμη για παιχνίδι.",
      more: "Η αγαπημένη σου σειρά, μια ομάδα ποδοσφαίρου, επιτυχίες των 90s ή τα αστεία της παρέας: όλα κάνουν. Κάθε κάρτα έχει κύρια λέξη και απαγορευμένες λέξεις, και η ίδια τράπουλα παίζει και στους τρεις τρόπους. Ένα AI credit φτιάχνει μία τράπουλα.",
    },
    {
      q: "Πόσοι παίκτες χρειάζονται για το Tadado;",
      a: "Αρκούν δύο παίκτες για να ξεκινήσετε, και όσο μεγαλώνει η παρέα τόσο καλύτερα.",
      more: "Το Μάντεψε στο μέτωπο παίζεται από 2 παίκτες, οι Απαγορευμένες λέξεις είναι ιδανικές από 4 και πάνω σε δύο ομάδες, και ο Απατεώνας από 3 έως 12. Όλοι μοιράζονται ένα κινητό, οι καλεσμένοι δεν εγκαθιστούν τίποτα.",
    },
    {
      q: "Είναι δωρεάν το Tadado;",
      a: "Ναι. Το Tadado κατεβαίνει δωρεάν και η τράπουλα Tadado Mix είναι δωρεάν για όλους και στους τρεις τρόπους.",
      more: "Το Tadado Premium ξεκλειδώνει όλες τις premium τράπουλες με 3 ημέρες δωρεάν δοκιμή, μετά $3,99 την εβδομάδα (τιμή ΗΠΑ). Τα AI credits είναι προαιρετικά πακέτα εφάπαξ αγοράς: 5 για $1,99, 15 για $4,99 ή 40 για $9,99.",
    },
    {
      q: "Έχει διαφημίσεις το Tadado; Χρειάζονται κάρτες;",
      a: "Ούτε διαφημίσεις ούτε κάρτες: το Tadado τρέχει ολόκληρο σε ένα κινητό, τίποτα για εκτύπωση, ανακάτεμα ή χάσιμο.",
      more: "Πληρώνεις μόνο αν διαλέξεις Premium ή AI credits. Οι αγορές γίνονται μέσω Apple ή Google και επαναφέρονται σε νέο κινητό.",
    },
    {
      q: "Σε ποιες γλώσσες είναι διαθέσιμο το Tadado;",
      a: "Το Tadado είναι διαθέσιμο σε 17 γλώσσες, ανάμεσά τους ελληνικά, αγγλικά, γερμανικά, ισπανικά, γαλλικά και ιταλικά.",
      more: "Άλλαξε γλώσσα στην εφαρμογή και παίξε με φίλους στη δική σου. Αρέσει πολύ και σε διεθνείς παρέες και σε όσους μαθαίνουν γλώσσες.",
    },
  ],
};

const ar: HomeFaqCopy = {
  kicker: "الأسئلة الشائعة",
  title: "أسئلة سهرة الألعاب، مع أجوبتها.",
  subtitle:
    "كيف تلعب، كم لاعبًا تحتاج، ما المجاني، وكيف يبني الذكاء الاصطناعي المجموعة. الجواب المختصر أولًا، ثم التفاصيل الممتعة.",
  more: "شاهد طريقة اللعب",
  items: [
    {
      q: "ما لعبة جماعية مناسبة لحفلة رأس السنة؟",
      a: "مجموعة روح الميلاد المجانية في Tadado لعبة حفلات على هاتف واحد مصممة لتجمعات الأعياد.",
      more: "مليئة بكلمات مثل رجل الثلج وشجرة الميلاد والزلاجة، وتُلعب كالكلمات الممنوعة أو تخمين الجبين أو المحتال. بلا بطاقات ولا تجهيز ولا إعلانات. تريدها شخصية أكثر؟ اكتب «احتفال عائلتنا بالعيد» وسيبني الذكاء الاصطناعي مجموعة خاصة بكم في ثوانٍ.",
    },
    {
      q: "ما هو Tadado؟",
      a: "Tadado تطبيق ألعاب كلمات للحفلات على iPhone وAndroid، يحوّل فيه الذكاء الاصطناعي أي موضوع إلى مجموعة جاهزة للعب.",
      more: "ثلاث ألعاب كلاسيكية لسهرات الأصدقاء على هاتف واحد: الكلمات الممنوعة وتخمين الجبين والمحتال. اختر مجموعة جاهزة أو اكتب موضوعك، مرّر الهاتف، وتبدأ الجولة الأولى في أقل من دقيقة.",
    },
    {
      q: "ما أفضل ألعاب الكلمات للعب مع الأصدقاء على هاتف واحد؟",
      a: "الثلاث المفضلة هي وصف الكلمة دون قول التلميحات الممنوعة، وتخمين الكلمة على الجبين، وكشف المحتال، وكلها موجودة في Tadado.",
      more: "الكلمات الممنوعة لعبة فرق للمجموعات الصاخبة، وتخمين الجبين الأسرع في الشرح للمبتدئين، والمحتال يتألق عندما يحب أصدقاؤك الخداع. كل مجموعة تعمل في كل الأوضاع.",
    },
    {
      q: "كيف تُلعب الكلمات الممنوعة؟",
      a: "صِف الكلمة المكتوبة على البطاقة لفريقك حتى يخمّنها، دون أن تقول أيًا من الكلمات الممنوعة المكتوبة تحتها.",
      more: "انقسموا إلى فريقين والعبوا بالتناوب مع المؤقت. التخمين الصحيح يكسب نقطة، والكلمة الممنوعة تخسرك، والتمريرات محدودة. Tadado يحسب الوقت والنقاط عنكم.",
    },
    {
      q: "كيف تُلعب لعبة تخمين الكلمة على الجبين؟",
      a: "ضع الهاتف على جبينك دون أن ترى الكلمة، وخمّنها من تلميحات أصدقائك قبل انتهاء الوقت.",
      more: "أمِل الهاتف إلى الأسفل عندما تعرفها وإلى الأعلى للتخطي. أسهل وضع للمجموعات الكبيرة والمبتدئين: لا قواعد للقراءة، وضحك فوري.",
    },
    {
      q: "كيف تُلعب لعبة المحتال، لعبة كشف الجاسوس؟",
      a: "يرى الجميع سرًا الكلمة نفسها ما عدا المحتال، ثم يعطي كل لاعب تلميحًا من كلمة واحدة وتصوّت المجموعة على من يتظاهر.",
      more: "مرّروا هاتفًا واحدًا ليرى كل لاعب بطاقته. على المحتال أن يندمج دون أن يعرف الكلمة، وحتى إن انكشف يمكنه الفوز إذا خمّنها. من 3 إلى 12 لاعبًا.",
    },
    {
      q: "هل يستطيع الذكاء الاصطناعي صنع مجموعة لعب عن أي موضوع؟",
      a: "نعم. اكتب أي موضوع في AI Studio داخل Tadado وسيكتب مجموعة كاملة جاهزة للعب في نحو 30 ثانية.",
      more: "مسلسلك المفضل، نادي كرة قدم، أغاني التسعينيات أو نكات مجموعتكم الخاصة: كل شيء ينفع. كل بطاقة فيها كلمة رئيسية وكلمات ممنوعة، والمجموعة نفسها تُلعب في الأوضاع الثلاثة. رصيد ذكاء اصطناعي واحد يصنع مجموعة واحدة.",
    },
    {
      q: "كم لاعبًا تحتاج للعب Tadado؟",
      a: "لاعبان يكفيان للبدء، وكلما كبرت المجموعة صارت اللعبة أمتع.",
      more: "تخمين الجبين يُلعب من لاعبَين، والكلمات الممنوعة أفضل مع 4 لاعبين أو أكثر في فريقين، والمحتال من 3 إلى 12. الجميع يتشاركون هاتفًا واحدًا، فلا يحتاج الضيوف إلى تثبيت أي شيء.",
    },
    {
      q: "هل Tadado مجاني؟",
      a: "نعم. تنزيل Tadado مجاني، ومجموعة Tadado Mix مجانية للجميع في الأوضاع الثلاثة.",
      more: "يفتح Tadado Premium كل المجموعات المميزة مع تجربة مجانية لمدة 3 أيام، ثم 3.99 دولار أسبوعيًا (السعر في الولايات المتحدة). أرصدة الذكاء الاصطناعي حزم اختيارية تُشترى مرة واحدة: 5 مقابل 1.99 دولار، أو 15 مقابل 4.99 دولار، أو 40 مقابل 9.99 دولار.",
    },
    {
      q: "هل في Tadado إعلانات؟ وهل تحتاج إلى بطاقات؟",
      a: "لا إعلانات ولا بطاقات: Tadado يعمل بالكامل على هاتف واحد، لا شيء لطباعته أو خلطه أو فقدانه.",
      more: "لا تدفع إلا إذا اخترت Premium أو أرصدة الذكاء الاصطناعي. تتم المشتريات عبر Apple أو Google ويمكن استعادتها على هاتف جديد.",
    },
    {
      q: "ما اللغات التي يدعمها Tadado؟",
      a: "يتوفر Tadado بـ17 لغة، منها العربية والإنجليزية والفرنسية والإسبانية والتركية والألمانية.",
      more: "غيّر اللغة داخل التطبيق والعب مع أصدقائك بلغتك. ويحبه أيضًا الأصدقاء من جنسيات مختلفة ومن يتعلمون لغة جديدة.",
    },
  ],
};

const zh: HomeFaqCopy = {
  kicker: "常见问题",
  title: "游戏之夜的问题，这里都有答案。",
  subtitle: "怎么玩、需要几个人、什么免费、AI 如何生成卡组。先看简短答案，再看有趣细节。",
  more: "查看玩法",
  items: [
    {
      q: "圣诞聚会适合玩什么多人游戏？",
      a: "Tadado 的免费“圣诞氛围”卡组是一款专为节日聚会设计、一部手机就能玩的派对游戏。",
      more: "收录雪人、圣诞树、雪橇等节日词语，可以用禁忌词、额头猜词或卧底三种模式来玩。无需卡牌、无需准备、没有广告。想更有专属感？输入“我们家的圣诞节”，AI 几秒就生成专属卡组。",
    },
    {
      q: "Tadado 是什么？",
      a: "Tadado 是一款适用于 iPhone 和 Android 的派对猜词游戏应用，AI 能把任何主题变成可玩的卡组。",
      more: "一部手机就有三种经典聚会玩法：禁忌词、额头猜词和卧底。选择现成卡组或输入自己的主题，把手机传下去，不到一分钟就能开局。",
    },
    {
      q: "和朋友用一部手机玩，最好玩的猜词游戏有哪些？",
      a: "最受欢迎的三种是：不说禁忌提示词来描述词语、把手机贴在额头猜词，以及找出卧底，Tadado 三种都有。",
      more: "禁忌词适合热闹的组队对抗，额头猜词最容易给新手讲清楚，卧底则最适合爱虚张声势的朋友。每个卡组都能在所有模式中使用。",
    },
    {
      q: "禁忌词怎么玩？",
      a: "向队友描述卡片上的词，让他们猜出来，但不能说出卡片下方列出的任何禁忌词。",
      more: "分成两队，轮流限时比赛。猜对得分，说出禁忌词扣分，跳过次数有限。计时和计分都由 Tadado 负责。",
    },
    {
      q: "额头猜词游戏怎么玩？",
      a: "把手机贴在额头上，自己看不到词，在时间结束前根据朋友的提示猜出它。",
      more: "猜对就把手机向下翻，想跳过就向上翻。这是最适合大团体和新手的模式：不用看规则，马上就能笑起来。",
    },
    {
      q: "卧底（找出间谍）猜词游戏怎么玩？",
      a: "除卧底外，所有人都会秘密看到同一个词；随后每人说一个词作为提示，大家投票找出在装的人。",
      more: "传递同一部手机，每人偷偷看自己的卡片。卧底不知道词，必须努力伪装；即使被抓到，只要猜中词语依然能获胜。适合 3 到 12 人。",
    },
    {
      q: "AI 能根据任何主题生成游戏卡组吗？",
      a: "可以。在 Tadado 的 AI Studio 输入任意主题，大约 30 秒就能写出一套完整可玩的卡组。",
      more: "喜欢的剧、足球俱乐部、90 年代金曲，或者你们小圈子的梗都可以。每张卡都有主词和禁忌词，同一卡组可在三种模式中使用。一个 AI 点数生成一套卡组。",
    },
    {
      q: "玩 Tadado 需要几个人？",
      a: "两个人就能开始，人越多越好玩。",
      more: "额头猜词 2 人起就能玩，禁忌词最适合 4 人以上分两队，卧底支持 3 到 12 人。大家共用一部手机，客人无需安装任何东西。",
    },
    {
      q: "Tadado 免费吗？",
      a: "免费。Tadado 可免费下载，Tadado Mix 卡组在三种模式中对所有人免费。",
      more: "Tadado Premium 解锁全部高级卡组，可免费试用 3 天，之后每周 3.99 美元（美国价格）。AI 点数是可选的一次性购买包：5 个 1.99 美元、15 个 4.99 美元或 40 个 9.99 美元。",
    },
    {
      q: "Tadado 有广告吗？需要卡牌吗？",
      a: "没有广告，也不需要卡牌：Tadado 完全在一部手机上运行，无需打印、洗牌，也不会丢牌。",
      more: "只有选择 Premium 或 AI 点数时才需付费。购买通过 Apple 或 Google 完成，换新手机也能恢复。",
    },
    {
      q: "Tadado 支持哪些语言？",
      a: "Tadado 支持 17 种语言，包括中文、英语、日语、韩语、西班牙语和法语。",
      more: "在应用中切换语言，就能和朋友用母语开玩。也很适合多国朋友聚会和学外语的人。",
    },
  ],
};

const ja: HomeFaqCopy = {
  kicker: "よくある質問",
  title: "ゲームナイトの疑問、まとめて解決。",
  subtitle: "遊び方、必要な人数、無料で遊べる範囲、AIデッキの作り方。まず短い答え、続けて楽しい詳細を。",
  more: "遊び方を見る",
  items: [
    {
      q: "クリスマスパーティーにおすすめのみんなで遊べるゲームは？",
      a: "Tadadoの無料デッキ「クリスマスムード」は、スマホ1台で遊べるホリデーパーティー向けのゲームです。",
      more: "雪だるま、ツリー、そりなどの言葉がたっぷりで、禁止ワード、おでこ当て、インポスターの3モードで遊べます。カード不要、準備不要、広告なし。もっと身内ネタにしたいなら「うちの家族のクリスマス」と入力すれば、AIが数秒でオリジナルデッキを作ります。",
    },
    {
      q: "Tadadoとは？",
      a: "Tadadoは、AIがどんなテーマも遊べるデッキに変えてくれる、iPhone・Android向けのパーティー用ことばゲームアプリです。",
      more: "スマホ1台で、禁止ワード、おでこ当て、インポスターという3つの定番ゲームが楽しめます。用意されたデッキを選ぶかテーマを入力してスマホを回せば、1分以内に最初のラウンドが始まります。",
    },
    {
      q: "スマホ1台で友達と遊べるおすすめのことばゲームは？",
      a: "人気の3つは、禁止された言葉を使わずに説明するゲーム、おでこに当てて言葉を当てるゲーム、そしてインポスターを見つけるゲームで、Tadadoなら全部遊べます。",
      more: "禁止ワードはにぎやかなグループのチーム戦向け、おでこ当ては初めての人にも一番説明しやすく、インポスターはだまし合いが好きな仲間にぴったり。どのデッキも全モードで使えます。",
    },
    {
      q: "禁止ワードの遊び方は？",
      a: "カードのお題を、下に書かれた禁止ワードを一つも言わずに説明して、チームに当ててもらいます。",
      more: "2チームに分かれ、制限時間内に交代でプレイ。正解で得点、禁止ワードを言うと減点、パスの回数には限りがあります。時間も点数もTadadoが管理します。",
    },
    {
      q: "おでこに当てる言葉当てゲームの遊び方は？",
      a: "言葉が見えないようにスマホをおでこに当て、時間内に友達のヒントからお題を当てます。",
      more: "正解したらスマホを下に、パスするなら上に傾けます。大人数や初めての人にいちばん簡単なモードで、ルールを読む必要もなく、すぐに盛り上がります。",
    },
    {
      q: "インポスター（スパイを探す言葉ゲーム）の遊び方は？",
      a: "インポスター以外の全員がこっそり同じお題を見て、一人ひと言ずつヒントを出し、誰がふりをしているか投票します。",
      more: "スマホ1台を回して、各自がこっそり自分のカードを確認。インポスターはお題を知らないまま紛れ込み、見破られてもお題を当てれば逆転勝利できます。3〜12人で遊べます。",
    },
    {
      q: "AIはどんなテーマでもゲーム用デッキを作れる？",
      a: "はい。TadadoのAI Studioに好きなテーマを入力すると、約30秒で遊べるデッキが丸ごと完成します。",
      more: "好きなドラマ、サッカークラブ、90年代のヒット曲、仲間内のネタなど何でもOK。各カードにはお題と禁止ワードが入り、同じデッキを3モードすべてで遊べます。AIクレジット1つでデッキ1つを作成できます。",
    },
    {
      q: "Tadadoは何人で遊べる？",
      a: "2人から始められて、人数が増えるほど盛り上がります。",
      more: "おでこ当ては2人から、禁止ワードは2チームで4人以上がベスト、インポスターは3〜12人。みんなでスマホ1台を使うので、ゲストは何もインストール不要です。",
    },
    {
      q: "Tadadoは無料？",
      a: "はい。Tadadoは無料でダウンロードでき、Tadado Mixデッキは3モードすべてで誰でも無料です。",
      more: "Tadado Premiumはすべてのプレミアムデッキが使えて、3日間の無料トライアル後は週3.99ドル（米国価格）。AIクレジットは任意の買い切りパックで、5個1.99ドル、15個4.99ドル、40個9.99ドルです。",
    },
    {
      q: "Tadadoに広告はある？カードは必要？",
      a: "広告もカードもありません。Tadadoはスマホ1台で完結し、印刷もシャッフルも紛失の心配もありません。",
      more: "お金がかかるのはPremiumかAIクレジットを選んだときだけ。購入はAppleまたはGoogle経由で、新しいスマホでも復元できます。",
    },
    {
      q: "Tadadoは何語に対応している？",
      a: "Tadadoは日本語、英語、韓国語、中国語、スペイン語、フランス語を含む17言語に対応しています。",
      more: "アプリで言語を切り替えれば、友達と自分の言葉で遊べます。多国籍のグループや語学学習にも人気です。",
    },
  ],
};

const ko: HomeFaqCopy = {
  kicker: "자주 묻는 질문",
  title: "게임 나이트 궁금증, 여기서 해결.",
  subtitle: "플레이 방법, 필요한 인원, 무료 범위, AI 덱 만드는 법까지. 짧은 답 먼저, 재미있는 디테일은 바로 다음에.",
  more: "플레이 방법 보기",
  items: [
    {
      q: "크리스마스 파티에 좋은 단체 게임은?",
      a: "Tadado의 무료 덱 '크리스마스 무드'는 연말 모임을 위해 만든, 폰 하나로 즐기는 파티 게임이에요.",
      more: "눈사람, 트리, 썰매 같은 단어가 가득하고 금지어, 이마 퀴즈, 임포스터 모드로 플레이할 수 있어요. 카드도 준비도 광고도 없어요. 더 특별하게 하고 싶다면 '우리 가족 크리스마스'라고 입력해 보세요. AI가 몇 초 만에 맞춤 덱을 만들어 줘요.",
    },
    {
      q: "Tadado는 어떤 앱인가요?",
      a: "Tadado는 AI가 어떤 주제든 플레이 가능한 덱으로 바꿔 주는 iPhone·Android용 파티 단어 게임 앱이에요.",
      more: "폰 하나로 금지어, 이마 퀴즈, 임포스터 세 가지 게임 나이트 클래식을 즐길 수 있어요. 준비된 덱을 고르거나 주제를 입력하고 폰을 돌리면 1분 안에 첫 라운드가 시작돼요.",
    },
    {
      q: "친구들과 폰 하나로 하기 좋은 단어 게임은?",
      a: "가장 인기 있는 세 가지는 금지된 힌트 없이 단어 설명하기, 이마에 폰을 대고 단어 맞히기, 임포스터 찾기이고, Tadado에는 셋 다 있어요.",
      more: "금지어는 시끌벅적한 팀 대결용, 이마 퀴즈는 처음 하는 사람에게 설명하기 가장 쉽고, 임포스터는 블러핑 좋아하는 친구들에게 딱이에요. 모든 덱을 모든 모드에서 쓸 수 있어요.",
    },
    {
      q: "금지어 게임은 어떻게 하나요?",
      a: "카드 아래에 적힌 금지어를 하나도 말하지 않고 제시어를 설명해서 팀원이 맞히게 하면 돼요.",
      more: "두 팀으로 나눠 제한 시간 안에 번갈아 플레이해요. 맞히면 득점, 금지어를 말하면 감점, 패스는 횟수 제한이 있어요. 시간과 점수는 Tadado가 챙겨요.",
    },
    {
      q: "이마에 대고 하는 단어 맞히기 게임은 어떻게 하나요?",
      a: "단어가 안 보이게 폰을 이마에 대고, 시간이 끝나기 전에 친구들의 힌트로 단어를 맞혀요.",
      more: "맞히면 폰을 아래로, 패스하려면 위로 기울이세요. 인원이 많거나 처음 하는 사람들에게 가장 쉬운 모드예요. 규칙 읽을 필요 없이 바로 웃음이 터져요.",
    },
    {
      q: "임포스터(스파이 찾기) 단어 게임은 어떻게 하나요?",
      a: "임포스터만 빼고 모두가 몰래 같은 단어를 본 뒤, 한 단어씩 힌트를 말하고 누가 연기 중인지 투표해요.",
      more: "폰 하나를 돌려 가며 각자 카드를 몰래 확인해요. 임포스터는 단어를 모른 채 섞여야 하고, 들켜도 단어를 맞히면 역전승할 수 있어요. 3~12명이 함께해요.",
    },
    {
      q: "AI가 어떤 주제로든 게임 덱을 만들 수 있나요?",
      a: "네. Tadado의 AI Studio에 아무 주제나 입력하면 약 30초 만에 바로 플레이할 수 있는 덱이 완성돼요.",
      more: "좋아하는 드라마, 축구 클럽, 90년대 히트곡, 친구들끼리만 아는 드립까지 뭐든 돼요. 카드마다 제시어와 금지어가 들어가고, 같은 덱을 세 모드 모두에서 쓸 수 있어요. AI 크레딧 1개로 덱 1개를 만들어요.",
    },
    {
      q: "Tadado는 몇 명이서 할 수 있나요?",
      a: "두 명이면 시작할 수 있고, 인원이 많을수록 더 재밌어요.",
      more: "이마 퀴즈는 2명부터, 금지어는 두 팀으로 4명 이상일 때 가장 좋고, 임포스터는 3~12명이에요. 모두 폰 하나를 같이 쓰니 손님은 아무것도 설치할 필요가 없어요.",
    },
    {
      q: "Tadado는 무료인가요?",
      a: "네. Tadado는 무료로 다운로드할 수 있고, Tadado Mix 덱은 세 모드 모두에서 누구나 무료예요.",
      more: "Tadado Premium은 모든 프리미엄 덱을 열어 주며 3일 무료 체험 후 주 3.99달러(미국 가격)예요. AI 크레딧은 선택형 일회성 팩으로 5개 1.99달러, 15개 4.99달러, 40개 9.99달러예요.",
    },
    {
      q: "Tadado에 광고가 있나요? 카드가 필요한가요?",
      a: "광고도 카드도 없어요. Tadado는 폰 하나로 모두 해결돼서 인쇄하거나 섞거나 잃어버릴 것이 없어요.",
      more: "Premium이나 AI 크레딧을 선택할 때만 결제해요. 구매는 Apple 또는 Google을 통해 이뤄지고 새 폰에서도 복원할 수 있어요.",
    },
    {
      q: "Tadado는 어떤 언어를 지원하나요?",
      a: "Tadado는 한국어, 영어, 일본어, 중국어, 스페인어, 프랑스어를 포함해 17개 언어를 지원해요.",
      more: "앱에서 언어를 바꾸면 친구들과 내 언어로 플레이할 수 있어요. 다국적 모임이나 외국어 공부에도 인기예요.",
    },
  ],
};

const hi: HomeFaqCopy = {
  kicker: "FAQ",
  title: "गेम नाइट के सवाल, जवाब के साथ।",
  subtitle:
    "कैसे खेलें, कितने खिलाड़ी चाहिए, क्या मुफ़्त है और AI डेक कैसे बनाता है। पहले छोटा जवाब, फिर मज़ेदार डिटेल।",
  more: "खेलने का तरीका देखें",
  items: [
    {
      q: "क्रिसमस पार्टी के लिए अच्छा ग्रुप गेम कौन सा है?",
      a: "Tadado का मुफ़्त 'क्रिसमस का जादू' डेक त्योहारों की महफ़िल के लिए बना, एक फ़ोन पर खेला जाने वाला पार्टी गेम है।",
      more: "इसमें स्नोमैन, क्रिसमस ट्री, जिंजरब्रेड जैसे शब्द हैं, और इसे निषिद्ध शब्द, माथे पर अंदाज़ा या इम्पोस्टर के रूप में खेल सकते हैं। न कार्ड, न तैयारी, न विज्ञापन। कुछ और निजी चाहिए? 'हमारे परिवार का क्रिसमस' लिखें और AI पलों में आपका अपना डेक बना देगा।",
    },
    {
      q: "Tadado क्या है?",
      a: "Tadado iPhone और Android के लिए एक पार्टी वर्ड गेम ऐप है, जिसमें AI किसी भी विषय को खेलने लायक डेक में बदल देता है।",
      more: "एक फ़ोन पर तीन क्लासिक गेम नाइट खेल: निषिद्ध शब्द, माथे पर अंदाज़ा और इम्पोस्टर। तैयार डेक चुनें या अपना विषय लिखें, फ़ोन आगे बढ़ाएँ, और पहला राउंड एक मिनट से कम में शुरू।",
    },
    {
      q: "दोस्तों के साथ एक फ़ोन पर खेलने के लिए सबसे अच्छे वर्ड गेम कौन से हैं?",
      a: "तीन सबसे पसंदीदा हैं: निषिद्ध संकेत बोले बिना शब्द समझाना, माथे पर फ़ोन रखकर शब्द बूझना और इम्पोस्टर पकड़ना, और Tadado में तीनों हैं।",
      more: "निषिद्ध शब्द शोर-शराबे वाले ग्रुप का टीम गेम है, माथे पर अंदाज़ा नए खिलाड़ियों को सबसे जल्दी समझ आता है, और इम्पोस्टर तब जमता है जब दोस्तों को ब्लफ़ करना पसंद हो। हर डेक हर मोड में चलता है।",
    },
    {
      q: "निषिद्ध शब्द कैसे खेलते हैं?",
      a: "कार्ड पर लिखा शब्द अपनी टीम को समझाएँ ताकि वे बूझ लें, लेकिन नीचे लिखे निषिद्ध शब्दों में से कोई भी न बोलें।",
      more: "दो टीमों में बँटें और टाइमर के साथ बारी-बारी खेलें। सही जवाब पर पॉइंट, निषिद्ध शब्द बोलने पर नुकसान, और पास सीमित हैं। समय और स्कोर Tadado संभालता है।",
    },
    {
      q: "माथे पर फ़ोन रखकर शब्द बूझने वाला गेम कैसे खेलते हैं?",
      a: "फ़ोन को माथे पर ऐसे रखें कि शब्द आपको न दिखे, फिर समय खत्म होने से पहले दोस्तों के संकेतों से उसे बूझें।",
      more: "सही बूझने पर फ़ोन नीचे झुकाएँ, छोड़ने के लिए ऊपर। बड़े ग्रुप और पहली बार खेलने वालों के लिए सबसे आसान मोड: कोई नियम पढ़ने की ज़रूरत नहीं, तुरंत हँसी।",
    },
    {
      q: "इम्पोस्टर, यानी जासूस ढूँढने वाला वर्ड गेम, कैसे खेलते हैं?",
      a: "इम्पोस्टर को छोड़कर सब चुपके से एक ही शब्द देखते हैं, फिर हर कोई एक शब्द का संकेत देता है और ग्रुप वोट करता है कि कौन नाटक कर रहा है।",
      more: "एक ही फ़ोन घुमाएँ ताकि हर खिलाड़ी अपना कार्ड देख ले। इम्पोस्टर को शब्द जाने बिना घुलना-मिलना होता है, और पकड़े जाने पर भी शब्द बूझकर वह जीत सकता है। 3 से 12 खिलाड़ी।",
    },
    {
      q: "क्या AI किसी भी विषय पर गेम डेक बना सकता है?",
      a: "हाँ। Tadado के AI Studio में कोई भी विषय लिखें, और लगभग 30 सेकंड में पूरा खेलने लायक डेक तैयार।",
      more: "पसंदीदा शो, क्रिकेट या फ़ुटबॉल टीम, 90 के दशक के गाने या दोस्तों के अंदरूनी मज़ाक, कुछ भी चलेगा। हर कार्ड में मुख्य शब्द और निषिद्ध शब्द होते हैं, और वही डेक तीनों मोड में चलता है। एक AI क्रेडिट से एक डेक बनता है।",
    },
    {
      q: "Tadado खेलने के लिए कितने खिलाड़ी चाहिए?",
      a: "शुरू करने के लिए दो खिलाड़ी काफ़ी हैं, और ग्रुप जितना बड़ा, मज़ा उतना ज़्यादा।",
      more: "माथे पर अंदाज़ा 2 खिलाड़ियों से, निषिद्ध शब्द दो टीमों में 4 या ज़्यादा के साथ सबसे अच्छा, और इम्पोस्टर 3 से 12 के साथ। सब एक ही फ़ोन शेयर करते हैं, मेहमानों को कुछ इंस्टॉल नहीं करना पड़ता।",
    },
    {
      q: "क्या Tadado मुफ़्त है?",
      a: "हाँ। Tadado डाउनलोड करना मुफ़्त है, और Tadado Mix डेक तीनों मोड में सबके लिए मुफ़्त है।",
      more: "Tadado Premium सभी प्रीमियम डेक खोलता है, 3 दिन के मुफ़्त ट्रायल के बाद $3.99 प्रति सप्ताह (अमेरिकी कीमत)। AI क्रेडिट वैकल्पिक एक-बार वाले पैक हैं: 5 के $1.99, 15 के $4.99 या 40 के $9.99।",
    },
    {
      q: "क्या Tadado में विज्ञापन हैं, और क्या कार्ड चाहिए?",
      a: "न विज्ञापन, न कार्ड: Tadado पूरी तरह एक फ़ोन पर चलता है, कुछ प्रिंट करने, फेंटने या खोने की ज़रूरत नहीं।",
      more: "आप सिर्फ़ तब भुगतान करते हैं जब Premium या AI क्रेडिट चुनते हैं। खरीदारी Apple या Google से होती है और नए फ़ोन पर रिस्टोर की जा सकती है।",
    },
    {
      q: "Tadado किन भाषाओं में उपलब्ध है?",
      a: "Tadado हिंदी, अंग्रेज़ी, स्पेनिश, फ़्रेंच, जर्मन और जापानी समेत 17 भाषाओं में उपलब्ध है।",
      more: "ऐप में भाषा बदलें और दोस्तों के साथ अपनी भाषा में खेलें। अलग-अलग देशों के दोस्तों और भाषा सीखने वालों को भी यह खूब पसंद है।",
    },
  ],
};

const id: HomeFaqCopy = {
  kicker: "FAQ",
  title: "Pertanyaan malam permainan, terjawab.",
  subtitle:
    "Cara main, butuh berapa pemain, apa yang gratis dan bagaimana AI membuat dek. Jawaban singkat dulu, detail serunya setelah itu.",
  more: "Lihat cara main",
  items: [
    {
      q: "Game grup apa yang seru untuk pesta Natal?",
      a: "Dek gratis Semangat Natal dari Tadado adalah game pesta untuk satu HP yang dibuat khusus untuk kumpul liburan.",
      more: "Isinya kata-kata seperti Manusia salju, Pohon Natal dan Kue jahe, dan bisa dimainkan sebagai Kata Terlarang, Tebak di Dahi atau Penipu. Tanpa kartu, tanpa persiapan, tanpa iklan. Mau lebih personal? Ketik “Natal keluarga kami” dan AI membuat dek khusus dalam hitungan detik.",
    },
    {
      q: "Apa itu Tadado?",
      a: "Tadado adalah aplikasi game kata untuk pesta di iPhone dan Android, di mana AI mengubah topik apa pun menjadi dek yang siap dimainkan.",
      more: "Ada tiga game klasik malam permainan di satu HP: Kata Terlarang, Tebak di Dahi dan Penipu. Pilih dek siap pakai atau ketik topikmu sendiri, oper HP-nya, dan ronde pertama dimulai kurang dari satu menit.",
    },
    {
      q: "Apa game kata terbaik untuk dimainkan bersama teman di satu HP?",
      a: "Tiga favoritnya adalah menjelaskan kata tanpa petunjuk terlarang, menebak kata di dahi dan mencari si penipu, dan Tadado punya ketiganya.",
      more: "Kata Terlarang cocok untuk tim yang heboh, Tebak di Dahi paling cepat dijelaskan ke pemain baru, dan Penipu juaranya kalau temanmu suka menggertak. Setiap dek bisa dipakai di semua mode.",
    },
    {
      q: "Bagaimana cara bermain Kata Terlarang?",
      a: "Jelaskan kata di kartu agar timmu menebaknya, tanpa mengucapkan satu pun kata terlarang yang tertulis di bawahnya.",
      more: "Bagi jadi dua tim dan main bergantian melawan waktu. Tebakan benar dapat poin, kata terlarang bikin rugi, dan jatah lewati terbatas. Waktu dan skor diurus Tadado.",
    },
    {
      q: "Bagaimana cara bermain tebak kata di dahi?",
      a: "Tempelkan HP di dahi tanpa melihat katanya, lalu tebak dari petunjuk teman sebelum waktu habis.",
      more: "Miringkan HP ke bawah kalau benar dan ke atas untuk lewati. Mode paling gampang untuk grup besar dan pemula: tanpa baca aturan, langsung ketawa.",
    },
    {
      q: "Bagaimana cara bermain Penipu, game kata mencari mata-mata?",
      a: "Semua orang diam-diam melihat kata yang sama kecuali si penipu, lalu masing-masing memberi petunjuk satu kata dan grup memilih siapa yang berpura-pura.",
      more: "Oper satu HP supaya tiap pemain mengintip kartunya. Si penipu harus berbaur tanpa tahu katanya, dan meski ketahuan masih bisa menang kalau berhasil menebak kata itu. Untuk 3 sampai 12 pemain.",
    },
    {
      q: "Bisakah AI membuat dek game tentang topik apa pun?",
      a: "Bisa. Ketik topik apa saja di AI Studio Tadado dan dek lengkap yang siap dimainkan jadi dalam sekitar 30 detik.",
      more: "Serial favorit, klub sepak bola, lagu hits 90-an atau lelucon internal grupmu, semuanya bisa. Setiap kartu punya kata utama dan kata terlarang, dan dek yang sama bisa dimainkan di ketiga mode. Satu kredit AI membuat satu dek.",
    },
    {
      q: "Berapa pemain yang dibutuhkan untuk Tadado?",
      a: "Dua pemain sudah cukup untuk mulai, dan makin besar grupnya makin seru.",
      more: "Tebak di Dahi bisa mulai dari 2 pemain, Kata Terlarang paling seru dengan 4 orang atau lebih dalam dua tim, dan Penipu untuk 3 sampai 12. Semua berbagi satu HP, jadi tamu tidak perlu instal apa pun.",
    },
    {
      q: "Apakah Tadado gratis?",
      a: "Ya. Tadado gratis diunduh, dan dek Tadado Mix gratis untuk semua orang di ketiga mode.",
      more: "Tadado Premium membuka semua dek premium dengan uji coba gratis 3 hari, lalu $3,99 per minggu (harga AS). Kredit AI adalah paket opsional sekali beli: 5 seharga $1,99, 15 seharga $4,99 atau 40 seharga $9,99.",
    },
    {
      q: "Apakah Tadado ada iklannya, dan perlu kartu?",
      a: "Tanpa iklan dan tanpa kartu: Tadado berjalan sepenuhnya di satu HP, tidak ada yang perlu dicetak, dikocok atau hilang.",
      more: "Kamu hanya bayar kalau memilih Premium atau kredit AI. Pembelian lewat Apple atau Google dan bisa dipulihkan di HP baru.",
    },
    {
      q: "Tadado tersedia dalam bahasa apa saja?",
      a: "Tadado tersedia dalam 17 bahasa, termasuk Indonesia, Inggris, Spanyol, Prancis, Jerman dan Jepang.",
      more: "Ganti bahasa di aplikasi dan main bareng teman dalam bahasamu sendiri. Juga disukai grup lintas negara dan yang sedang belajar bahasa.",
    },
  ],
};

const vi: HomeFaqCopy = {
  kicker: "Câu hỏi thường gặp",
  title: "Thắc mắc cho đêm chơi game, giải đáp tại đây.",
  subtitle:
    "Cách chơi, cần bao nhiêu người, gì miễn phí và AI tạo bộ bài thế nào. Câu trả lời ngắn trước, chi tiết vui ngay sau.",
  more: "Xem cách chơi",
  items: [
    {
      q: "Trò chơi nhóm nào hợp cho tiệc Giáng Sinh?",
      a: "Bộ bài miễn phí Tinh thần Giáng Sinh của Tadado là trò chơi tiệc trên một điện thoại, làm riêng cho những buổi họp mặt cuối năm.",
      more: "Bộ bài có các từ như Người tuyết, Cây thông và Bánh gừng, chơi được ở chế độ Từ cấm, Đoán trên trán hoặc Kẻ mạo danh. Không cần bài giấy, không cần chuẩn bị, không quảng cáo. Muốn riêng tư hơn? Gõ “Giáng Sinh nhà mình” và AI tạo bộ bài riêng trong vài giây.",
    },
    {
      q: "Tadado là gì?",
      a: "Tadado là ứng dụng trò chơi từ ngữ cho tiệc trên iPhone và Android, nơi AI biến bất kỳ chủ đề nào thành bộ bài chơi được ngay.",
      more: "Một điện thoại có ba trò kinh điển của đêm chơi game: Từ cấm, Đoán trên trán và Kẻ mạo danh. Chọn bộ bài có sẵn hoặc gõ chủ đề của bạn, chuyền điện thoại, và vòng đầu bắt đầu chưa tới một phút.",
    },
    {
      q: "Trò chơi từ ngữ nào hay nhất để chơi cùng bạn bè trên một điện thoại?",
      a: "Ba trò được yêu thích nhất là mô tả từ mà không nói gợi ý bị cấm, đoán từ trên trán và tìm kẻ mạo danh, và Tadado có cả ba.",
      more: "Từ cấm là trò đồng đội cho nhóm sôi nổi, Đoán trên trán dễ giải thích nhất cho người mới, còn Kẻ mạo danh hợp với những ai thích nói dối khéo. Mỗi bộ bài chơi được ở mọi chế độ.",
    },
    {
      q: "Chơi Từ cấm như thế nào?",
      a: "Mô tả từ trên thẻ để đội bạn đoán ra, mà không được nói bất kỳ từ cấm nào ghi bên dưới.",
      more: "Chia làm hai đội và lần lượt chơi theo giờ. Đoán đúng được điểm, nói từ cấm bị trừ, lượt bỏ qua có giới hạn. Tadado lo thời gian và điểm số.",
    },
    {
      q: "Chơi trò đoán từ trên trán như thế nào?",
      a: "Đặt điện thoại lên trán để bạn không thấy từ, rồi đoán nó qua gợi ý của bạn bè trước khi hết giờ.",
      more: "Nghiêng điện thoại xuống khi đoán đúng và lên trên để bỏ qua. Đây là chế độ dễ nhất cho nhóm đông và người mới: không cần đọc luật, cười ngay lập tức.",
    },
    {
      q: "Chơi Kẻ mạo danh, trò tìm gián điệp, như thế nào?",
      a: "Mọi người bí mật xem cùng một từ trừ kẻ mạo danh, sau đó mỗi người nói một từ gợi ý và cả nhóm bỏ phiếu xem ai đang giả vờ.",
      more: "Chuyền một điện thoại để từng người xem thẻ của mình. Kẻ mạo danh phải trà trộn mà không biết từ, và dù bị lộ vẫn có thể thắng nếu đoán ra từ. Dành cho 3 đến 12 người.",
    },
    {
      q: "AI có tạo được bộ bài trò chơi về bất kỳ chủ đề nào không?",
      a: "Có. Gõ chủ đề bất kỳ vào AI Studio của Tadado, khoảng 30 giây là có một bộ bài hoàn chỉnh để chơi.",
      more: "Phim bạn thích, một câu lạc bộ bóng đá, nhạc hit thập niên 90 hay những câu đùa riêng của nhóm, gì cũng được. Mỗi thẻ có từ chính và các từ cấm, và cùng một bộ bài chơi được ở cả ba chế độ. Một tín dụng AI tạo một bộ bài.",
    },
    {
      q: "Tadado cần bao nhiêu người chơi?",
      a: "Hai người là đủ để bắt đầu, nhóm càng đông càng vui.",
      more: "Đoán trên trán chơi từ 2 người, Từ cấm hay nhất với 4 người trở lên chia hai đội, còn Kẻ mạo danh từ 3 đến 12 người. Mọi người dùng chung một điện thoại nên khách không cần cài gì.",
    },
    {
      q: "Tadado có miễn phí không?",
      a: "Có. Tadado tải về miễn phí, và bộ bài Tadado Mix miễn phí cho mọi người ở cả ba chế độ.",
      more: "Tadado Premium mở khóa mọi bộ bài cao cấp với 3 ngày dùng thử miễn phí, sau đó 3,99 USD mỗi tuần (giá tại Mỹ). Tín dụng AI là gói mua một lần tùy chọn: 5 giá 1,99 USD, 15 giá 4,99 USD hoặc 40 giá 9,99 USD.",
    },
    {
      q: "Tadado có quảng cáo không, có cần bài giấy không?",
      a: "Không quảng cáo, không bài giấy: Tadado chạy hoàn toàn trên một điện thoại, không phải in, xáo hay sợ mất.",
      more: "Bạn chỉ trả tiền nếu chọn Premium hoặc tín dụng AI. Giao dịch qua Apple hoặc Google và có thể khôi phục trên điện thoại mới.",
    },
    {
      q: "Tadado hỗ trợ những ngôn ngữ nào?",
      a: "Tadado có 17 ngôn ngữ, gồm tiếng Việt, tiếng Anh, tiếng Tây Ban Nha, tiếng Pháp, tiếng Đức và tiếng Nhật.",
      more: "Đổi ngôn ngữ trong ứng dụng và chơi cùng bạn bè bằng tiếng của bạn. Nhóm bạn quốc tế và người học ngoại ngữ cũng rất thích.",
    },
  ],
};

const pl: HomeFaqCopy = {
  kicker: "FAQ",
  title: "Pytania o wieczór gier, z odpowiedziami.",
  subtitle:
    "Jak grać, ilu graczy potrzeba, co jest darmowe i jak AI tworzy talię. Najpierw krótka odpowiedź, potem zabawne szczegóły.",
  more: "Zobacz, jak grać",
  items: [
    {
      q: "Jaka gra grupowa sprawdzi się na świątecznej imprezie?",
      a: "Darmowa talia Nastrój świąteczny w Tadado to gra imprezowa na jeden telefon, stworzona na świąteczne spotkania.",
      more: "Jest pełna słów jak Bałwan, Jemioła i Piernik, a grać można w Zakazane słowa, Zgadnij z czoła lub Oszusta. Bez kart, bez przygotowań, bez reklam. Chcesz bardziej osobiście? Wpisz „nasze rodzinne święta”, a AI w kilka sekund stworzy waszą własną talię.",
    },
    {
      q: "Czym jest Tadado?",
      a: "Tadado to aplikacja z grami słownymi na imprezy, na iPhone'a i Androida, w której AI zamienia dowolny temat w gotową talię.",
      more: "Na jednym telefonie masz trzy klasyki wieczoru gier: Zakazane słowa, Zgadnij z czoła i Oszusta. Wybierz gotową talię albo wpisz własny temat, podaj telefon dalej, a pierwsza runda zacznie się w niecałą minutę.",
    },
    {
      q: "Jakie są najlepsze gry słowne do grania ze znajomymi na jednym telefonie?",
      a: "Trzy ulubione to opisywanie słowa bez zakazanych podpowiedzi, zgadywanie słowa z czoła i szukanie oszusta, a Tadado ma je wszystkie.",
      more: "Zakazane słowa to gra drużynowa dla głośnych ekip, Zgadnij z czoła najszybciej wytłumaczysz nowym graczom, a Oszust wygrywa, gdy znajomi uwielbiają blefować. Każda talia działa w każdym trybie.",
    },
    {
      q: "Jak grać w Zakazane słowa?",
      a: "Opisz słowo z karty tak, by drużyna je zgadła, nie mówiąc żadnego z zakazanych słów wypisanych pod nim.",
      more: "Podzielcie się na dwie drużyny i grajcie na zmianę na czas. Trafienie daje punkt, zakazane słowo kosztuje, a liczba pominięć jest ograniczona. Czas i wynik liczy Tadado.",
    },
    {
      q: "Jak grać w zgadywanie słowa z czoła?",
      a: "Przyłóż telefon do czoła tak, by nie widzieć słowa, i zgadnij je z podpowiedzi znajomych, zanim skończy się czas.",
      more: "Przechyl telefon w dół, gdy zgadniesz, i w górę, by pominąć. To najprostszy tryb dla dużych grup i początkujących: żadnych zasad do czytania, śmiech od razu.",
    },
    {
      q: "Jak grać w Oszusta, grę w szukanie szpiega?",
      a: "Wszyscy w sekrecie widzą to samo słowo oprócz oszusta, potem każdy daje jednowyrazową podpowiedź, a grupa głosuje, kto udaje.",
      more: "Podawajcie sobie jeden telefon, żeby każdy zerknął na swoją kartę. Oszust musi się wtopić, nie znając słowa, a nawet zdemaskowany może wygrać, jeśli je zgadnie. Dla 3 do 12 graczy.",
    },
    {
      q: "Czy AI może stworzyć talię do gry na dowolny temat?",
      a: "Tak. Wpisz dowolny temat w AI Studio w Tadado, a w około 30 sekund powstanie kompletna talia gotowa do gry.",
      more: "Ulubiony serial, klub piłkarski, hity lat 90. albo wewnętrzne żarty waszej paczki: wszystko się nada. Każda karta ma główne słowo i zakazane słowa, a ta sama talia działa we wszystkich trzech trybach. Jeden kredyt AI tworzy jedną talię.",
    },
    {
      q: "Ilu graczy potrzeba do Tadado?",
      a: "Na start wystarczą dwie osoby, a im większa grupa, tym lepsza zabawa.",
      more: "Zgadnij z czoła działa od 2 graczy, Zakazane słowa najlepiej sprawdzają się od 4 osób w dwóch drużynach, a Oszust od 3 do 12. Wszyscy korzystają z jednego telefonu, goście nie muszą nic instalować.",
    },
    {
      q: "Czy Tadado jest darmowe?",
      a: "Tak. Tadado można pobrać za darmo, a talia Tadado Mix jest darmowa dla wszystkich we wszystkich trzech trybach.",
      more: "Tadado Premium odblokowuje wszystkie talie premium z 3-dniowym darmowym okresem próbnym, potem 3,99 $ tygodniowo (cena w USA). Kredyty AI to opcjonalne jednorazowe pakiety: 5 za 1,99 $, 15 za 4,99 $ lub 40 za 9,99 $.",
    },
    {
      q: "Czy Tadado ma reklamy i czy potrzebne są karty?",
      a: "Ani reklam, ani kart: Tadado działa w całości na jednym telefonie, nic do drukowania, tasowania ani gubienia.",
      more: "Płacisz tylko wtedy, gdy wybierzesz Premium lub kredyty AI. Zakupy idą przez Apple lub Google i można je przywrócić na nowym telefonie.",
    },
    {
      q: "W jakich językach dostępne jest Tadado?",
      a: "Tadado jest dostępne w 17 językach, w tym po polsku, angielsku, niemiecku, hiszpańsku, francusku i włosku.",
      more: "Zmień język w aplikacji i graj ze znajomymi w swoim. Sprawdza się też w międzynarodowych paczkach i przy nauce języków.",
    },
  ],
};

const FAQ: Record<Locale, HomeFaqCopy> = {
  en,
  tr,
  es,
  "pt-BR": ptBR,
  fr,
  de,
  it,
  ru,
  el,
  ar,
  zh,
  ja,
  ko,
  hi,
  id,
  vi,
  pl,
};

export interface HomeFaqEntry extends HomeFaqItem {
  /** Site path for the "how to play" link, if any. */
  href?: string;
}

function linkFor(locale: Locale, link: FaqLink): string | undefined {
  if (!link) return undefined;
  if (link === "modes") return modesHubHref(locale);
  return modePageHref(locale, link);
}

export function getHomeFaq(locale: Locale, now: Date = new Date()): HomeFaqCopy & { entries: HomeFaqEntry[] } {
  const copy = FAQ[locale] ?? FAQ.en;
  const showSeasonal = now < new Date(SEASONAL_ENDS_AT);
  const entries = copy.items
    .map((item, i) => ({ ...item, href: linkFor(locale, ITEM_LINKS[i] ?? null) }))
    .filter((_, i) => showSeasonal || i !== 0);
  return { ...copy, entries };
}

/** Plain question/answer pairs for FAQPage JSON-LD, the .md twin and llms.txt. */
export function homeFaqPlain(locale: Locale, now?: Date): { q: string; a: string }[] {
  return getHomeFaq(locale, now).entries.map(({ q, a, more }) => ({ q, a: `${a} ${more}` }));
}
