import "server-only";

import AUCTION from "@/lib/auction-room/copy.json";
import type { GameRoom } from "@/lib/game-room";
import SHARED from "@/lib/game-room/copy.json";
import type { RoomCopy } from "@/lib/game-room/translate";
import IMPOSTER from "@/lib/imposter-room/copy.json";
import LETTERS from "@/lib/letter-room/copy.json";

type CopyByLanguage = Record<string, RoomCopy>;

const GAMES: Record<GameRoom["game"], CopyByLanguage> = {
  imposter: IMPOSTER,
  auction: AUCTION,
  letters: LETTERS,
};

function inLanguage(copy: CopyByLanguage, language: string): RoomCopy {
  return copy[language] ?? copy[language.split("-")[0]] ?? copy.en;
}

/** A room speaks the language of its cards, in all 21 languages of the app. */
export function getRoomCopy(room: GameRoom | null, siteLanguage: string): RoomCopy {
  if (!room) return inLanguage(SHARED, siteLanguage);
  const { game, language } = room;
  return { ...inLanguage(SHARED, language), ...inLanguage(GAMES[game], language) };
}
