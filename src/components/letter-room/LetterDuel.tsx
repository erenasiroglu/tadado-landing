import { useEffect, useEffectEvent, useRef } from "react";

import styles from "@/components/letter-room/letters.module.css";
import { LetterTyping } from "@/components/letter-room/LetterTyping";
import { LetterWheel } from "@/components/letter-room/LetterWheel";
import type { LiveLetterRoom } from "@/components/letter-room/use-letter-room";
import type { Translate } from "@/lib/game-room/translate";
import type { LetterSide } from "@/lib/letter-room";
import { cn } from "@/lib/utils";

/** The time for one letter; the room keeps it (`letter_room_next`). */
const LETTER_MS = 15_000;
export const FACES = [
  "/images/auction/face-violet.webp",
  "/images/auction/face-cream.webp",
] as const;

interface LetterDuelProps {
  room: LiveLetterRoom;
  names: readonly [string, string];
  /** Whose phone this is. */
  side: LetterSide;
  language: string;
  t: Translate;
  /** The question is open. In between the last answer is shown. */
  isAsking: boolean;
  isOffline: boolean;
  onSolve: () => void;
  onPass: () => void;
}

/** The duel on the friend's phone: the same question on both, the first one takes the letter. */
export function LetterDuel({
  room,
  names,
  side,
  language,
  t,
  isAsking,
  isOffline,
  onSolve,
  onPass,
}: LetterDuelProps) {
  const { index, letters, passedBy } = room;
  const hasPassed = isAsking && passedBy === side;
  const place = isAsking ? index : index - 1;
  /** On the phone right now: the open question, or the one that was just decided. */
  const shown = letters.at(place < 0 ? letters.length : place);
  const answer = (shown?.answer ?? "").toLocaleUpperCase(language);

  return (
    <div
      className={cn(
        styles.duel,
        "mx-auto flex h-dvh w-full max-w-md flex-col gap-2.5 overflow-hidden px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-[max(0.75rem,env(safe-area-inset-top))]",
      )}
    >
      <h1 className="text-center text-[17px] font-bold leading-6">
        {isOffline ? t("join_reconnecting") : room.topic}
      </h1>
      <div className="grid grid-cols-2 gap-2.5">
        {([0, 1] as const).map((who) => {
          const score = letters.filter(({ owner }) => owner === who).length;
          return (
            <section key={who} className={styles.seat} data-side={who}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={FACES[who]} alt="" className="size-[34px] rounded-full" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[15px] font-bold leading-5">{names[who]}</p>
                {isAsking && passedBy === who ? (
                  <p className="text-xs font-semibold leading-4 opacity-70">{t("pass")}</p>
                ) : null}
              </div>
              <p key={score} className={styles.score}>
                {score}
              </p>
            </section>
          );
        })}
      </div>

      <div className={styles.stage}>
        <LetterWheel
          letters={letters}
          decided={index}
          current={isAsking ? index : undefined}
        >
          {isAsking && shown?.clue ? (
            <div key={place} className={styles.question} aria-live="polite">
              <p className={styles.now}>{shown.letter}</p>
              <p className={styles.clue}>{shown.clue}</p>
            </div>
          ) : shown ? (
            <div key={`${place}-decided`} className={styles.question} aria-live="polite">
              <p className={styles.answer}>{answer}</p>
              <p className="mt-2.5 flex items-center justify-center gap-2 text-[17px] font-bold">
                {shown.owner === null ? null : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={FACES[shown.owner]} alt="" className="size-[30px] rounded-full" />
                )}
                {shown.owner === null ? t("nobody") : names[shown.owner]}
              </p>
            </div>
          ) : (
            <p className="text-balance text-center text-2xl font-black leading-8">{t("rule")}</p>
          )}
        </LetterWheel>
      </div>

      <Clock closesAt={isAsking ? room.closesAt : null} />

      <div className="relative min-h-[236px]">
        {shown?.answer ? (
          <div inert={!isAsking || hasPassed} className={styles.controls}>
            <LetterTyping
              key={place}
              answer={answer}
              circle={letters.map(({ letter }) => letter)}
              passLabel={t("pass")}
              eraseLabel={t("erase")}
              onSolved={onSolve}
              onPass={onPass}
            />
          </div>
        ) : null}
        {hasPassed ? (
          <p className="absolute inset-0 grid place-items-center text-balance px-6 text-center text-lg font-bold">
            {t("passed", { name: names[side === 0 ? 1 : 0] })}
          </p>
        ) : null}
      </div>
    </div>
  );
}

/** Melts from both ends while a letter is open. */
function Clock({ closesAt }: { closesAt: number | null }) {
  const bar = useRef<HTMLDivElement>(null);
  const run = useEffectEvent((until: number) => {
    const ms = Math.max(0, until - Date.now());
    const left = Math.min(1, ms / LETTER_MS);
    return bar.current?.animate([{ transform: `scaleX(${left})` }, { transform: "scaleX(0)" }], {
      duration: ms,
      fill: "forwards",
    });
  });
  useEffect(() => {
    if (closesAt === null) return;
    const animation = run(closesAt);
    return () => animation?.cancel();
  }, [closesAt]);

  return (
    <div className={cn(styles.clock, closesAt === null && "opacity-0")}>
      <div ref={bar} />
    </div>
  );
}
