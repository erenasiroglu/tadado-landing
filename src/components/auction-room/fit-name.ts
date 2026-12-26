/** In hundredths of the card's width. */
const LARGEST = 16;
const SMALLEST = 7;
const ROOM = { width: 84, height: 45 } as const;
const LINE_HEIGHT = 1.14;
/** Thai, Chinese and Japanese are written without spaces and may break anywhere. */
const WITHOUT_SPACES = /[\u0E00-\u0E7F\u3040-\u30FF\u3400-\u9FFF]/;

let canvas: CanvasRenderingContext2D | null = null;

/** Widths in em, in the page's heaviest weight. */
function measure(texts: readonly string[]): number[] {
  canvas ??= document.createElement("canvas").getContext("2d");
  if (!canvas) return texts.map(({ length }) => length * 0.8);
  canvas.font = `900 100px ${getComputedStyle(document.body).fontFamily}`;
  return texts.map((text) => (canvas?.measureText(text).width ?? 0) / 100);
}

/** The largest type in which a name fits on its card, with every word in one piece. */
export function fitName(name: string): number {
  const isUnbroken = WITHOUT_SPACES.test(name);
  const [space, ...words] = measure([" ", ...(isUnbroken ? name : name.split(" "))]);
  const gap = isUnbroken ? 0 : space;

  for (let size = LARGEST; size > SMALLEST; size -= 0.5) {
    const lineWidth = ROOM.width / size;
    if (Math.max(...words) > lineWidth) continue;
    let lines = 1;
    let used = 0;
    for (const word of words) {
      const next = used === 0 ? word : used + gap + word;
      if (next > lineWidth) lines += 1;
      used = next > lineWidth ? word : next;
    }
    if (lines * LINE_HEIGHT * size <= ROOM.height) return size;
  }
  return SMALLEST;
}
