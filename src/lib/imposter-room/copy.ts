import "server-only";

import COPY from "@/lib/imposter-room/copy.json";
import type { ImposterRoomCopy } from "@/lib/imposter-room/translate";

/** The room speaks the language of its words, in all 21 languages of the app. */
export function getImposterRoomCopy(language: string): ImposterRoomCopy {
  const all: Record<string, ImposterRoomCopy> = COPY;
  return all[language] ?? all[language.split("-")[0]] ?? all.en;
}
