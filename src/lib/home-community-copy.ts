import type { Locale } from "@/lib/i18n-config";

/** Product Hunt + contact block at the end of the home page. */
export const PRODUCT_HUNT_URL = "https://www.producthunt.com/products/tadado-ai-word-guessing-game";
export const CONTACT_EMAIL = "tadado.ai@gmail.com";

export interface HomeCommunityCopy {
  eyebrow: string;
  title: string;
  body: string;
  cta: string;
  contact: string;
}

const HOME_COMMUNITY_COPY: Record<Locale, HomeCommunityCopy> = {
  en: {
    eyebrow: "Find us on Product Hunt",
    title: "Tadado gets better every day.",
    body: "New decks, new words and new ideas ship all the time. If you enjoy Tadado, an upvote on Product Hunt helps more friends find it.",
    cta: "Upvote on Product Hunt",
    contact: "Ideas, feedback or a deck you want to see? Write to us:",
  },
  tr: {
    eyebrow: "Product Hunt'ta bizi bul",
    title: "Tadado her gün daha iyi oluyor.",
    body: "Yeni desteler, yeni kelimeler ve yeni fikirler sürekli geliyor. Tadado'yu seviyorsan Product Hunt'ta vereceğin bir oy, daha çok arkadaşın onu bulmasını sağlar.",
    cta: "Product Hunt'ta oy ver",
    contact: "Fikrin, geri bildirimin ya da görmek istediğin bir deste mi var? Bize yaz:",
  },
  es: {
    eyebrow: "Encuéntranos en Product Hunt",
    title: "Tadado mejora cada día.",
    body: "Siempre llegan mazos nuevos, palabras nuevas e ideas nuevas. Si te gusta Tadado, un voto en Product Hunt ayuda a que más amigos lo descubran.",
    cta: "Vota en Product Hunt",
    contact: "¿Ideas, comentarios o un mazo que quieras ver? Escríbenos:",
  },
  "pt-BR": {
    eyebrow: "Encontre a gente no Product Hunt",
    title: "O Tadado fica melhor a cada dia.",
    body: "Baralhos novos, palavras novas e ideias novas chegam o tempo todo. Se você curte o Tadado, um voto no Product Hunt ajuda mais amigos a encontrá-lo.",
    cta: "Vote no Product Hunt",
    contact: "Ideias, feedback ou um baralho que você quer ver? Escreva pra gente:",
  },
  fr: {
    eyebrow: "Retrouvez-nous sur Product Hunt",
    title: "Tadado s'améliore chaque jour.",
    body: "De nouveaux decks, de nouveaux mots et de nouvelles idées arrivent sans arrêt. Si vous aimez Tadado, un vote sur Product Hunt aide d'autres amis à le découvrir.",
    cta: "Voter sur Product Hunt",
    contact: "Une idée, un avis ou un deck que vous aimeriez voir ? Écrivez-nous :",
  },
  de: {
    eyebrow: "Finde uns auf Product Hunt",
    title: "Tadado wird jeden Tag besser.",
    body: "Neue Decks, neue Wörter und neue Ideen kommen ständig dazu. Wenn dir Tadado gefällt, hilft ein Upvote auf Product Hunt, dass mehr Freunde es finden.",
    cta: "Auf Product Hunt upvoten",
    contact: "Ideen, Feedback oder ein Deck, das du dir wünschst? Schreib uns:",
  },
  zh: {
    eyebrow: "在 Product Hunt 上找到我们",
    title: "Tadado 每天都在变得更好。",
    body: "新的卡组、新的词语和新的玩法不断上线。如果你喜欢 Tadado，在 Product Hunt 上点个赞，能让更多朋友发现它。",
    cta: "在 Product Hunt 上点赞",
    contact: "有想法、反馈或想要的卡组？写信给我们：",
  },
  hi: {
    eyebrow: "Product Hunt पर हमें ढूंढें",
    title: "Tadado हर दिन बेहतर हो रहा है।",
    body: "नए डेक, नए शब्द और नए आइडिया लगातार आते रहते हैं। अगर आपको Tadado पसंद है, तो Product Hunt पर एक अपवोट और दोस्तों तक इसे पहुंचाने में मदद करता है।",
    cta: "Product Hunt पर अपवोट करें",
    contact: "कोई आइडिया, फीडबैक या ऐसा डेक जो आप देखना चाहते हैं? हमें लिखें:",
  },
  id: {
    eyebrow: "Temukan kami di Product Hunt",
    title: "Tadado makin bagus setiap hari.",
    body: "Dek baru, kata baru, dan ide baru terus hadir. Kalau kamu suka Tadado, satu upvote di Product Hunt membantu lebih banyak teman menemukannya.",
    cta: "Upvote di Product Hunt",
    contact: "Punya ide, masukan, atau dek yang ingin kamu lihat? Tulis ke kami:",
  },
  vi: {
    eyebrow: "Tìm chúng tôi trên Product Hunt",
    title: "Tadado tốt hơn mỗi ngày.",
    body: "Bộ bài mới, từ mới và ý tưởng mới liên tục ra mắt. Nếu bạn thích Tadado, một lượt upvote trên Product Hunt sẽ giúp nhiều bạn bè tìm thấy nó hơn.",
    cta: "Upvote trên Product Hunt",
    contact: "Có ý tưởng, góp ý hay bộ bài bạn muốn có? Viết cho chúng tôi:",
  },
  ar: {
    eyebrow: "تجدنا على Product Hunt",
    title: "Tadado يتحسّن كل يوم.",
    body: "مجموعات جديدة وكلمات جديدة وأفكار جديدة تصل باستمرار. إن أعجبتك Tadado، فصوتك على Product Hunt يساعد المزيد من الأصدقاء على اكتشافها.",
    cta: "صوّت على Product Hunt",
    contact: "لديك فكرة أو ملاحظة أو مجموعة تتمنى رؤيتها؟ راسلنا:",
  },
  ru: {
    eyebrow: "Мы на Product Hunt",
    title: "Tadado становится лучше каждый день.",
    body: "Новые колоды, новые слова и новые идеи выходят постоянно. Если вам нравится Tadado, голос на Product Hunt поможет большему числу друзей найти игру.",
    cta: "Проголосовать на Product Hunt",
    contact: "Есть идея, отзыв или колода, которую хотите увидеть? Напишите нам:",
  },
  ja: {
    eyebrow: "Product Hunt に掲載中",
    title: "Tadado は毎日進化しています。",
    body: "新しいデッキ、新しいお題、新しいアイデアを次々に追加しています。Tadado を気に入ったら、Product Hunt での応援がもっと多くの仲間に届くきっかけになります。",
    cta: "Product Hunt で応援する",
    contact: "アイデア、ご意見、欲しいデッキはありますか？こちらまで：",
  },
  ko: {
    eyebrow: "Product Hunt에서 만나요",
    title: "Tadado는 매일 더 좋아지고 있어요.",
    body: "새 덱, 새 단어, 새 아이디어가 계속 추가돼요. Tadado가 마음에 든다면 Product Hunt 추천 한 번이 더 많은 친구에게 닿는 데 큰 힘이 돼요.",
    cta: "Product Hunt에서 추천하기",
    contact: "아이디어, 의견, 보고 싶은 덱이 있나요? 메일 주세요:",
  },
  it: {
    eyebrow: "Trovaci su Product Hunt",
    title: "Tadado migliora ogni giorno.",
    body: "Nuovi mazzi, nuove parole e nuove idee arrivano di continuo. Se Tadado ti piace, un voto su Product Hunt aiuta altri amici a scoprirlo.",
    cta: "Vota su Product Hunt",
    contact: "Idee, feedback o un mazzo che vorresti vedere? Scrivici:",
  },
  pl: {
    eyebrow: "Znajdziesz nas na Product Hunt",
    title: "Tadado z każdym dniem jest lepsze.",
    body: "Nowe talie, nowe słowa i nowe pomysły pojawiają się cały czas. Jeśli lubisz Tadado, głos na Product Hunt pomoże kolejnym znajomym je odkryć.",
    cta: "Zagłosuj na Product Hunt",
    contact: "Masz pomysł, opinię albo talię, którą chcesz zobaczyć? Napisz do nas:",
  },
  el: {
    eyebrow: "Βρείτε μας στο Product Hunt",
    title: "Το Tadado γίνεται καλύτερο κάθε μέρα.",
    body: "Νέες τράπουλες, νέες λέξεις και νέες ιδέες έρχονται συνεχώς. Αν σας αρέσει το Tadado, μια ψήφος στο Product Hunt βοηθά περισσότερους φίλους να το ανακαλύψουν.",
    cta: "Ψηφίστε στο Product Hunt",
    contact: "Έχετε ιδέα, σχόλιο ή τράπουλα που θέλετε να δείτε; Γράψτε μας:",
  },
};

export function getHomeCommunityCopy(locale: Locale): HomeCommunityCopy {
  return HOME_COMMUNITY_COPY[locale] ?? HOME_COMMUNITY_COPY.en;
}
