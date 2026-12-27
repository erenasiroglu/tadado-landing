import type { ReactNode } from "react";

import { Kicker, Panel, RoomScreen } from "@/components/game-room/RoomParts";
import { FACES } from "@/components/letter-room/LetterDuel";
import { LetterWheel } from "@/components/letter-room/LetterWheel";
import type { Translate } from "@/lib/game-room/translate";
import type { LetterSide, RoomLetter } from "@/lib/letter-room";

interface LetterResultsProps {
  names: readonly [string, string];
  letters: readonly RoomLetter[];
  t: Translate;
  footer: ReactNode;
}

/** Who has more letters, the whole circle, and the answers nobody found. */
export function LetterResults({ names, letters, t, footer }: LetterResultsProps) {
  const score = (side: LetterSide) => letters.filter(({ owner }) => owner === side).length;
  const difference = score(0) - score(1);
  const winner = difference === 0 ? null : difference > 0 ? 0 : 1;
  const missed = letters.filter(({ owner }) => owner === null);

  return (
    <RoomScreen title={winner === null ? t("tie") : names[winner]} footer={footer}>
      <LetterWheel letters={letters} decided={letters.length}>
        <div className="grid grid-cols-2 gap-4">
          {([0, 1] as const).map((side) => (
            <div key={side} className="flex flex-col items-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={FACES[side]} alt={names[side]} className="size-14 rounded-full" />
              <p className="text-4xl font-black leading-[52px] tabular-nums">{score(side)}</p>
            </div>
          ))}
        </div>
      </LetterWheel>
      {missed.length > 0 ? (
        <Panel className="flex flex-col gap-3">
          <Kicker>{t("missed")}</Kicker>
          {missed.map(({ id, answer, clue }) => (
            <div key={id}>
              <p className="font-bold leading-6">{answer}</p>
              <p className="text-sm font-medium leading-5 text-[#C8BAFB]">{clue}</p>
            </div>
          ))}
        </Panel>
      ) : null}
    </RoomScreen>
  );
}
