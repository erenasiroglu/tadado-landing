import { useEffect, useMemo, useState, type CSSProperties } from "react";

import styles from "@/components/letter-room/letters.module.css";
import { drawKeys, getBlanks } from "@/lib/letter-room/typing";
import { cn } from "@/lib/utils";

/** How long a wrong word stands before its wrong letters fall out. */
const WRONG_MS = 460;
/** The gap between two words, against a box. */
const SPACE_SHARE = 0.45;

interface LetterTypingProps {
  /** In capitals. */
  answer: string;
  /** Letters of the circle: the keys are filled up from them. */
  circle: readonly string[];
  passLabel: string;
  eraseLabel: string;
  onSolved: () => void;
  onPass: () => void;
}

/** The answer from twelve letters. Mount it anew for every question. */
export function LetterTyping({
  answer,
  circle,
  passLabel,
  eraseLabel,
  onSolved,
  onPass,
}: LetterTypingProps) {
  const target = useMemo(() => Array.from(answer), [answer]);
  const blanks = useMemo(() => getBlanks(answer), [answer]);
  const [keys] = useState(() => drawKeys(answer, circle));
  /** For every blank the key that filled it. */
  const [filled, setFilled] = useState<readonly (number | null)[]>(() => blanks.map(() => null));

  const isRight = (key: number | null, blank: number) =>
    key !== null && keys[key] === target[blanks[blank]];
  const isFull = !filled.includes(null);
  const isSolved = filled.every(isRight);
  const isWrong = isFull && !isSolved;

  // Letters on their right place stay after a wrong word, the others come back.
  useEffect(() => {
    if (!isWrong) return;
    const timer = setTimeout(
      () =>
        setFilled((current) =>
          current.map((key, blank) =>
            key !== null && keys[key] === target[blanks[blank]] ? key : null,
          ),
        ),
      WRONG_MS,
    );
    return () => clearTimeout(timer);
  }, [blanks, isWrong, keys, target]);

  const type = (key: number) => {
    const blank = filled.indexOf(null);
    if (blank < 0 || filled.includes(key)) return;
    const next = filled.map((current, place) => (place === blank ? key : current));
    setFilled(next);
    navigator.vibrate?.(next.includes(null) || next.every(isRight) ? 8 : [30, 40, 30]);
    if (!next.includes(null) && next.every(isRight)) onSolved();
  };
  const erase = () => {
    if (isFull) return;
    const last = filled.findLastIndex((key) => key !== null);
    setFilled(filled.map((key, blank) => (blank === last ? null : key)));
  };

  const units = target.reduce((sum, letter) => sum + (letter === " " ? SPACE_SHARE : 1), 0);
  return (
    <div className="flex flex-col gap-3">
      <div
        className={cn(styles.boxes, isWrong && styles.wrong)}
        style={{ "--units": units, "--gaps": target.length - 1 } as CSSProperties}
      >
        {target.map((letter, place) => {
          if (letter === " ") return <span key={place} className={styles.gap} />;
          const key = place === 0 ? undefined : filled[blanks.indexOf(place)];
          const shown = place === 0 ? letter : key == null ? "" : keys[key];
          return (
            <span
              key={place}
              className={styles.box}
              data-kind={place === 0 ? "given" : shown ? "typed" : "empty"}
              data-lit={isSolved}
              style={{ "--place": place } as CSSProperties}
            >
              {shown}
            </span>
          );
        })}
      </div>
      <div className="grid grid-cols-6 gap-2">
        {keys.map((letter, key) => (
          <TapButton
            key={key}
            isDisabled={filled.includes(key) || isSolved}
            onTap={() => type(key)}
            className={cn(styles.key, "h-[50px] text-[21px]")}
          >
            {letter}
          </TapButton>
        ))}
      </div>
      <div className="flex gap-2">
        <TapButton
          onTap={erase}
          label={eraseLabel}
          className={cn(styles.key, "h-14 w-14 shrink-0 text-xl")}
        >
          ⌫
        </TapButton>
        <TapButton onTap={onPass} className={cn(styles.key, "h-14 flex-1 text-[17px]")}>
          {passLabel}
        </TapButton>
      </div>
    </div>
  );
}

interface TapButtonProps {
  onTap: () => void;
  isDisabled?: boolean;
  label?: string;
  className: string;
  children: string;
}

/** Answers the moment the finger lands; a keyboard has no pointer and clicks. */
function TapButton({ onTap, isDisabled = false, label, className, children }: TapButtonProps) {
  return (
    <button
      type="button"
      disabled={isDisabled}
      aria-label={label}
      onPointerDown={onTap}
      onClick={(event) => {
        if (event.detail === 0) onTap();
      }}
      className={className}
    >
      {children}
    </button>
  );
}
