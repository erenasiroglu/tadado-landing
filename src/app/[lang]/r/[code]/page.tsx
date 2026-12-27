import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { cache } from "react";

import type { Phone } from "@/components/game-room/AppInvite";
import { GameRoom } from "@/components/game-room/GameRoom";
import { getGameRoom } from "@/lib/game-room";
import { getRoomCopy } from "@/lib/game-room/copy";
import { hasLocale } from "@/lib/i18n";
import { normalizeShareCode } from "@/lib/share-links";

export const dynamic = "force-dynamic";

function getPhone(userAgent: string): Phone | null {
  if (/android/i.test(userAgent)) return "android";
  return /iphone|ipad|ipod/i.test(userAgent) ? "ios" : null;
}

/** One lookup per request, shared by the metadata and the page. */
const findRoom = cache(async (code: string | null) =>
  code ? getGameRoom(code).catch(() => null) : null,
);

export async function generateMetadata({ params }: PageProps<"/[lang]/r/[code]">): Promise<Metadata> {
  const { lang, code } = await params;
  const copy = getRoomCopy(await findRoom(normalizeShareCode(code)), lang);
  return {
    title: `${copy.mode_name ?? copy.join_missing_title} · Tadado`,
    description: copy.join_title,
    robots: { index: false, follow: false },
  };
}

/** `tadado.app/r/<code>`: friends scan the host's QR code and play from their own phone. */
export default async function GameRoomPage({ params }: PageProps<"/[lang]/r/[code]">) {
  const { lang, code: rawCode } = await params;
  if (!hasLocale(lang)) notFound();
  const code = normalizeShareCode(rawCode);
  const room = await findRoom(code);
  const language = room?.language ?? lang;
  const phone = getPhone((await headers()).get("user-agent") ?? "");

  return (
    <main className="flex flex-1 flex-col">
      <div
        lang={language}
        dir={language === "ar" ? "rtl" : "ltr"}
        className="game-room flex flex-1 flex-col bg-[linear-gradient(180deg,#1F1033,#1F1033_45%,#2E1A4A)] text-[#F4ECE0]"
      >
        <GameRoom
          code={code ?? ""}
          room={room}
          copy={getRoomCopy(room, lang)}
          locale={lang}
          phone={phone}
        />
      </div>
    </main>
  );
}
