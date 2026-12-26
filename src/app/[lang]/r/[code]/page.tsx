import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";

import { ImposterRoom } from "@/components/imposter-room/ImposterRoom";
import { hasLocale } from "@/lib/i18n";
import { getImposterRoomLanguage } from "@/lib/imposter-room";
import { getImposterRoomCopy } from "@/lib/imposter-room/copy";
import { normalizeShareCode } from "@/lib/share-links";

export const dynamic = "force-dynamic";

/** One lookup per request, shared by the metadata and the page. */
const getRoomLanguage = cache(async (code: string | null) =>
  code ? getImposterRoomLanguage(code).catch(() => null) : null,
);

export async function generateMetadata({ params }: PageProps<"/[lang]/r/[code]">): Promise<Metadata> {
  const { lang, code } = await params;
  const copy = getImposterRoomCopy((await getRoomLanguage(normalizeShareCode(code))) ?? lang);
  return {
    title: `${copy.mode_name} · Tadado`,
    description: copy.join_title,
    robots: { index: false, follow: false },
  };
}

/** `tadado.app/r/<code>`: friends scan the host's QR code and play from their own phone. */
export default async function ImposterRoomPage({ params }: PageProps<"/[lang]/r/[code]">) {
  const { lang, code: rawCode } = await params;
  if (!hasLocale(lang)) notFound();
  const code = normalizeShareCode(rawCode);
  const roomLanguage = await getRoomLanguage(code);
  const language = roomLanguage ?? lang;

  return (
    <main className="flex flex-1 flex-col">
      <div
        lang={language}
        dir={language === "ar" ? "rtl" : "ltr"}
        className="imposter-room flex flex-1 flex-col bg-[linear-gradient(180deg,#1F1033,#1F1033_45%,#2E1A4A)] text-[#F4ECE0]"
      >
        <ImposterRoom
          code={code ?? ""}
          isOpen={roomLanguage !== null}
          language={language}
          copy={getImposterRoomCopy(language)}
          locale={lang}
        />
      </div>
    </main>
  );
}
