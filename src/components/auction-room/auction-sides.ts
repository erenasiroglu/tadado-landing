import styles from "@/components/auction-room/auction.module.css";
import type { AuctionSide } from "@/lib/auction-room";

/** The two sides, in the colours they have in the app. */
export const SIDES: Record<AuctionSide, { face: string; className: string; accent: string }> = {
  0: { face: "/images/auction/face-violet.webp", className: styles.violet, accent: "#C8BAFB" },
  1: { face: "/images/auction/face-cream.webp", className: styles.cream, accent: "#E6C487" },
};

export const dollars = (amount: number) => `$${amount}`;

/** Where the card flies to when it is sold. */
export const placeId = (side: AuctionSide, place: number) => `place-${side}-${place}`;
