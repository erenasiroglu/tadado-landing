"use client";

import { EyeOff, Fingerprint } from "lucide-react";
import { useState } from "react";

import type { ImposterRoom } from "@/lib/imposter-room";
import type { Translate } from "@/lib/imposter-room/translate";
import { cn } from "@/lib/utils";

interface RoleCardProps {
  me: ImposterRoom["me"];
  language: string;
  t: Translate;
  /** One line high: to look again while the group talks. */
  isCompact?: boolean;
  /** The finger is off the card: it has been read. */
  onCovered?: () => void;
}

/** The secret card: open only while it is held, so nobody reads it over a shoulder. */
export function RoleCard({ me, language, t, isCompact = false, onCovered }: RoleCardProps) {
  const [isHeld, setIsHeld] = useState(false);
  const cover = () => {
    if (!isHeld) return;
    setIsHeld(false);
    onCovered?.();
  };
  const title = me.isImposter ? t("you_are") : (me.word ?? "");

  return (
    <button
      type="button"
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        navigator.vibrate?.(12);
        setIsHeld(true);
      }}
      onPointerUp={cover}
      onPointerCancel={cover}
      onKeyDown={(event) => {
        if (event.key === " " || event.key === "Enter") setIsHeld(true);
      }}
      onKeyUp={cover}
      onBlur={cover}
      onContextMenu={(event) => event.preventDefault()}
      className={cn(
        "flex w-full touch-none select-none items-center justify-center gap-4 rounded-[28px] px-6 text-center transition-[background,transform] duration-150 [-webkit-touch-callout:none]",
        isCompact ? "min-h-16 flex-row" : "min-h-60 flex-1 flex-col",
        isHeld && me.isImposter
          ? "bg-[linear-gradient(145deg,#6A1636,#45102A)]"
          : "bg-[linear-gradient(145deg,#4A2482,#3A1C6C_55%,#2A1450)]",
        isHeld && "scale-[0.985]",
      )}
    >
      {isHeld ? (
        <>
          {isCompact ? null : me.isImposter ? (
            <EyeOff aria-hidden className="size-11 text-[#FF8B76]" />
          ) : (
            <span className="text-sm font-semibold text-[#C8BAFB]">{t("secret_word")}</span>
          )}
          <span
            className={cn(
              "max-w-full break-words font-black leading-tight tracking-tight",
              isCompact ? "text-xl" : "text-[40px]",
            )}
          >
            {title.toLocaleUpperCase(language)}
          </span>
          {isCompact ? null : (
            <span className="max-w-72 text-balance text-base font-semibold leading-6">
              {t(me.isImposter ? "spy_mission" : "crew_mission")}
            </span>
          )}
        </>
      ) : (
        <>
          <Fingerprint aria-hidden className={cn("text-[#C8BAFB]", isCompact ? "size-6" : "size-14")} />
          <span className="text-base font-semibold text-[#D9CFF6]">{t("hold_to_reveal")}</span>
        </>
      )}
    </button>
  );
}
