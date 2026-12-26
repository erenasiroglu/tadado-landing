import { useEffect, useState, type ReactNode } from "react";

import styles from "@/components/auction-room/auction.module.css";
import { SIDES } from "@/components/auction-room/auction-sides";
import type { AuctionSide } from "@/lib/auction-room";
import { HAND_SIZE, type AuctionTable } from "@/lib/auction-room/table";
import type { Translate } from "@/lib/game-room/translate";
import { cn } from "@/lib/utils";

const FIRST_VALUE_MS = 900;
const NEXT_VALUE_MS = 480;

interface AuctionResultsProps {
  names: readonly [string, string];
  hands: AuctionTable["hands"];
  t: Translate;
  footer: ReactNode;
}

/** The values open row by row, then the higher total wins. */
export function AuctionResults({ names, hands, t, footer }: AuctionResultsProps) {
  /** One step more than there are rows: the winner. */
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (step > HAND_SIZE) return;
    const timer = setTimeout(
      () => setStep(step + 1),
      step === 0 ? FIRST_VALUE_MS : NEXT_VALUE_MS,
    );
    return () => clearTimeout(timer);
  }, [step]);

  const totalOf = (side: AuctionSide, count: number) =>
    hands[side].won.slice(0, count).reduce((sum, { value }) => sum + (value ?? 0), 0);
  const difference = totalOf(0, HAND_SIZE) - totalOf(1, HAND_SIZE);
  const isDecided = step > HAND_SIZE;
  const winner = !isDecided || difference === 0 ? null : difference > 0 ? 0 : 1;
  const title = !isDecided ? t("reveal_title") : winner === null ? t("tie") : names[winner];

  return (
    <div className="relative mx-auto flex w-full max-w-md flex-1 flex-col gap-3 px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(1.25rem,env(safe-area-inset-top))]">
      <div className={styles.glow} data-on={winner !== null} />
      <header className="relative flex flex-col items-center gap-1">
        <div className="flex h-20 items-center justify-center gap-3">
          {([0, 1] as const)
            .filter((side) => winner === null || winner === side)
            .map((side) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={`${side}-${winner}`}
                src={SIDES[side].face}
                alt=""
                className={cn("rounded-full", winner === side ? cn(styles.winner, "size-20") : "size-16")}
              />
            ))}
        </div>
        <p
          className={cn(
            "rounded-full bg-[#E6D3A6] px-4 py-1 text-sm font-bold text-[#1B1030]",
            winner === null && "invisible",
          )}
        >
          {t("winner")}
        </p>
        <h1 className="text-balance break-words text-center text-3xl font-black leading-10">{title}</h1>
      </header>

      <div className="relative grid grid-cols-2 gap-2.5">
        {([0, 1] as const).map((side) => (
          <section key={side} className={cn(styles.seat, SIDES[side].className, "min-w-0 px-3 py-1")}>
            <header className="flex items-center gap-2 py-1.5">
              <p className="min-w-0 flex-1 truncate text-[15px] font-bold">{names[side]}</p>
              <p className="text-[28px] font-black leading-9 tabular-nums">{totalOf(side, step)}</p>
            </header>
            <ol>
              {hands[side].won.map(({ id, name, value }, row) => (
                <li key={id} className="flex h-11 items-center gap-2 border-t border-(--line)">
                  <span className="line-clamp-2 min-w-0 flex-1 text-[13px] font-bold leading-4">{name}</span>
                  <span className={styles.chip} data-open={row < step}>
                    <span>?</span>
                    <span>{row < step ? value : null}</span>
                  </span>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
      <footer className="relative mt-auto flex flex-col gap-3 pt-2">{footer}</footer>
    </div>
  );
}
