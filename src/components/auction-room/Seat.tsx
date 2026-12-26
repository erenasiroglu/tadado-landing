import styles from "@/components/auction-room/auction.module.css";
import { dollars, placeId, SIDES } from "@/components/auction-room/auction-sides";
import type { AuctionSide } from "@/lib/auction-room";
import { HAND_SIZE, type Hand } from "@/lib/auction-room/table";
import { cn } from "@/lib/utils";

interface SeatProps {
  side: AuctionSide;
  name: string;
  hand: Hand;
  isLeading: boolean;
  /** Reading direction of the names; the table itself never turns around. */
  dir: "ltr" | "rtl";
}

/** What one side has: its money and five places. It stands out while its player leads. */
export function Seat({ side, name, hand, isLeading, dir }: SeatProps) {
  const { face, className } = SIDES[side];
  return (
    <section
      dir={dir}
      data-leading={isLeading}
      className={cn(styles.seat, className, "flex min-w-0 flex-col gap-1.5 p-2.5")}
    >
      <header className="flex items-center gap-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={face} alt="" width={40} height={40} className="size-10 rounded-full" />
        <div className="min-w-0">
          <p className="truncate text-[13px] font-semibold leading-4 text-(--faint)">{name}</p>
          <p className="text-[23px] font-black leading-7 tabular-nums">{dollars(hand.budget)}</p>
        </div>
      </header>
      <ol className="flex min-h-0 flex-1 flex-col px-1">
        {Array.from({ length: HAND_SIZE }, (_, place) => {
          const lot = hand.won[place];
          return (
            <li
              key={place}
              id={placeId(side, place)}
              className="flex min-h-0 flex-1 items-center gap-2 border-t border-(--line) first:border-t-0"
            >
              {lot ? (
                <>
                  <span
                    className={cn(
                      styles.won,
                      "line-clamp-2 min-w-0 flex-1 text-[13px] font-bold leading-[15px]",
                    )}
                  >
                    {lot.name}
                  </span>
                  <span className="text-xs font-bold tabular-nums text-(--faint)">
                    {dollars(lot.price)}
                  </span>
                </>
              ) : (
                <span className="text-xs font-semibold text-(--faint) opacity-60">{place + 1}</span>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
