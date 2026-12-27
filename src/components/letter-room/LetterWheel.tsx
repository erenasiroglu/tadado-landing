import type { CSSProperties, ReactNode } from "react";

import styles from "@/components/letter-room/letters.module.css";
import type { RoomLetter } from "@/lib/letter-room";

interface LetterWheelProps {
  letters: readonly RoomLetter[];
  /** So many letters are decided. */
  decided: number;
  /** The letter that is asked now. */
  current?: number;
  children?: ReactNode;
}

/** The alphabet in a circle: in the colours of whoever has a letter, an outline when nobody does. */
export function LetterWheel({ letters, decided, current, children }: LetterWheelProps) {
  return (
    <div className={styles.wheel} style={{ "--count": letters.length } as CSSProperties}>
      {letters.map(({ letter, owner }, place) => (
        <span
          key={letter}
          className={styles.letter}
          style={{ "--place": place } as CSSProperties}
          data-tone={place >= decided ? "open" : owner === null ? "passed" : owner}
          data-now={place === current}
          aria-hidden
        >
          {letter}
        </span>
      ))}
      <div className={styles.middle}>{children}</div>
    </div>
  );
}
