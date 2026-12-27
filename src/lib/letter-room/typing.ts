/** As in the app (`hooks/useLetterTyping.ts`): the first letter is given, a space is only a gap. */
export const KEY_COUNT = 12;

function shuffled<Item>(items: readonly Item[]): Item[] {
  return items
    .map((item) => ({ item, order: Math.random() }))
    .sort((a, b) => a.order - b.order)
    .map(({ item }) => item);
}

/** Places of the answer that have to be typed. */
export function getBlanks(answer: string): number[] {
  return Array.from(answer).flatMap((letter, place) =>
    place === 0 || letter === " " ? [] : [place],
  );
}

/** The letters of the answer, and others of the circle to hide them among. */
export function drawKeys(answer: string, circle: readonly string[]): string[] {
  const letters = Array.from(answer);
  const needed = getBlanks(answer).map((place) => letters[place]);
  const others = shuffled(circle.filter((letter) => !needed.includes(letter)));
  return shuffled([...needed, ...others.slice(0, Math.max(0, KEY_COUNT - needed.length))]);
}
