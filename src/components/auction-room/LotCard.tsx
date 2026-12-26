import { useEffect, useEffectEvent, useMemo, useRef, useState, type CSSProperties } from "react";

import styles from "@/components/auction-room/auction.module.css";
import { dollars, placeId, SIDES } from "@/components/auction-room/auction-sides";
import { fitName } from "@/components/auction-room/fit-name";
import type { AuctionLot } from "@/lib/auction-room";
import { MYSTERY_MS, showMs, type AuctionTable } from "@/lib/auction-room/table";
import type { Translate } from "@/lib/game-room/translate";

const STAMP_DELAY_MS = 60;

interface LotCardProps {
  table: AuctionTable;
  lot: AuctionLot;
  language: string;
  t: Translate;
}

/** The card under the hammer: it leans towards whoever leads and flies to whoever takes it. */
export function LotCard({ table, lot, language, t }: LotCardProps) {
  const { phase, price, leader } = table;
  const card = useRef<HTMLDivElement>(null);
  const [travel, setTravel] = useState<{ x: number; y: number } | null>(null);
  const isSold = phase === "sold";
  const isStamped = isSold && price > 0;
  const wait = `${(lot.isMystery ? MYSTERY_MS : 0) + STAMP_DELAY_MS}ms`;
  const lean = leader === null ? 0 : leader === 0 ? -1 : 1;

  const plan = useEffectEvent(() =>
    setTimeout(() => {
      if (lot.owner === null) return;
      const place = placeId(lot.owner, table.hands[lot.owner].won.length);
      const from = card.current?.getBoundingClientRect();
      const to = document.getElementById(place)?.getBoundingClientRect();
      if (!from || !to) return;
      setTravel({
        x: to.x + to.width / 2 - from.x - from.width / 2,
        y: to.y + to.height / 2 - from.y - from.height / 2,
      });
    }, showMs(table)),
  );
  useEffect(() => {
    if (!isSold) return;
    const timer = plan();
    return () => clearTimeout(timer);
  }, [isSold]);

  return (
    <div className={styles.lot}>
      <div
        ref={card}
        className={styles.flight}
        data-leaving={travel !== null}
        style={travel ? cssVariables({ x: `${travel.x}px`, y: `${travel.y}px` }) : undefined}
      >
        <div className={styles.lean} style={cssVariables({ lean, wait })}>
          <div className={`${styles.face} ${styles.back}`} />
          {lot.isMystery ? (
            <div className={`${styles.face} ${styles.front} ${styles.mystery}`} data-open={isSold}>
              <p className="flex flex-col items-center gap-[1cqw] text-[#F4ECE0]">
                <span className="text-[26cqw] font-black leading-none">?</span>
                <span className="text-[7cqw] font-bold leading-tight">{t("mystery")}</span>
              </p>
            </div>
          ) : null}
          {lot.name !== null && (!lot.isMystery || isSold) ? (
            <div
              className={`${styles.face} ${styles.front} ${lot.isMystery ? styles.revealed : ""}`}
            >
              <Name name={lot.name.toLocaleUpperCase(language)} isFaded={isStamped} />
            </div>
          ) : null}
          {isStamped ? (
            <p className={styles.stamp}>{t("sold").toLocaleUpperCase(language)}</p>
          ) : null}
          {price > 0 && leader !== null ? (
            <div
              className={styles.price}
              style={cssVariables({ accent: SIDES[leader].accent, lean })}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={SIDES[0].face} alt="" className="left-1.5" data-on={leader === 0} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={SIDES[1].face} alt="" className="right-1.5" data-on={leader === 1} />
              <p className={styles.amount}>
                <span key={price}>{dollars(price)}</span>
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function Name({ name, isFaded }: { name: string; isFaded: boolean }) {
  const size = useMemo(() => fitName(name), [name]);
  return (
    <p className={styles.name} data-faded={isFaded} style={cssVariables({ size })}>
      {name}
    </p>
  );
}

function cssVariables(values: Record<string, string | number>): CSSProperties {
  return Object.fromEntries(Object.entries(values).map(([name, value]) => [`--${name}`, value]));
}
