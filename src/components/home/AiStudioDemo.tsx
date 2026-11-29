"use client";

import { Sparkles } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { cn } from "@/lib/utils";

export interface AiDemoCard {
  word: string;
  forbidden: readonly string[];
}

export interface AiDemoTopic {
  topic: string;
  cover: string;
  /** Card skin from tadado-v2 theme/card-skins.ts: "crimson" (default) or "holiday" (Christmas Spirit). */
  skin: "crimson" | "holiday" | "halloween";
  /** Proper names (e.g. "Messi") stay in English casing: no Turkish dotted İ when uppercased. */
  wordLang?: string;
  cards: readonly [AiDemoCard, AiDemoCard];
}

/**
 * AI Studio teaser: pick a topic and the mock deck swaps to its cards. The first topic is
 * server-rendered as selected, so the prerendered HTML is complete without JS.
 */
export function AiStudioDemo({
  topics,
  examplesLabel,
  ready,
  hint,
  locale,
}: {
  topics: readonly AiDemoTopic[];
  examplesLabel: string;
  ready: string;
  hint: string;
  locale: string;
}) {
  const [active, setActive] = useState(0);
  const current = topics[active] ?? topics[0];
  // "now" / "şimdi" / "jetzt": the system string iOS shows on a fresh notification.
  const now = new Intl.RelativeTimeFormat(locale, { numeric: "auto" }).format(0, "second");

  return (
    <div className="home-ai-demo">
      <div>
        <p className="text-xs font-bold tracking-[0.18em] text-[var(--h-lav-muted)] uppercase">{examplesLabel}</p>
        <div className="home-topics mt-3" role="radiogroup" aria-label={examplesLabel}>
          {topics.map((t, i) => (
            <button
              key={t.topic}
              type="button"
              role="radio"
              aria-checked={i === active}
              onClick={() => setActive(i)}
              className={cn("home-topic", i === active && "home-topic--active")}
            >
              <Image src={t.cover} alt="" width={480} height={360} sizes="160px" className="home-topic__img" />
              <span className="home-topic__label">{t.topic}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="home-ai-mock">
        <div className="home-ai-mock__input">
          <span key={current.topic} className="home-ai-mock__caret home-ai-mock__typed">
            {current.topic}
          </span>
          <span className="home-ai-badge" aria-hidden>
            <Sparkles className="size-3.5" />
            AI
          </span>
        </div>
        <ul key={`cards-${active}`} className="home-ai-mock__cards">
          {current.cards.map((card, i) => (
            <li
              key={card.word}
              className={cn("tcard", `tcard--${current.skin}`)}
              style={{ "--i": i } as React.CSSProperties}
            >
              <span className="tcard__no" aria-hidden>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="tcard__word" lang={current.wordLang}>
                {card.word}
              </span>
              <span className="tcard__rows">
                {card.forbidden.map((f) => (
                  <span key={f} className="tcard__row">
                    {f}
                  </span>
                ))}
              </span>
            </li>
          ))}
        </ul>
        <div key={`note-${active}`} className="home-notif" role="status">
          <Image src="/images/tadado-icon-160.png" alt="Tadado" width={80} height={80} className="home-notif__icon" />
          <div className="home-notif__text">
            <p className="home-notif__head">
              <span className="home-notif__title">{ready}</span>
              <span className="home-notif__time">{now}</span>
            </p>
            <p className="home-notif__body">
              <span lang={current.wordLang}>{current.topic}</span> · {hint}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
