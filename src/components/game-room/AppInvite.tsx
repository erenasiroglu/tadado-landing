import { useState } from "react";

import { TrackedOutboundLink } from "@/components/analytics/TrackedOutboundLink";
import { Note, RoomButton, RoomScreen } from "@/components/game-room/RoomParts";
import { StoreBrandIcon } from "@/components/icons/StoreBrandIcon";
import type { DownloadSource } from "@/lib/analytics-events";
import { ANDROID_PACKAGE_NAME, ROOM_SCHEME } from "@/lib/app-links";
import type { Translate } from "@/lib/game-room/translate";
import type { Locale } from "@/lib/i18n";
import { getAppStoreUrl, getPlayStoreUrl } from "@/lib/store-links";
import { trackDownloadClick } from "@/lib/tracking";

export type Phone = "ios" | "android";

const MAIN =
  "flex min-h-16 w-full items-center justify-center gap-2.5 rounded-[24px] bg-[#F4ECE0] px-5 text-lg font-extrabold text-[#1B1030] transition active:scale-[0.985]";
const SECOND =
  "flex min-h-14 w-full items-center justify-center rounded-[22px] bg-[#ECE4FA]/10 px-5 text-[17px] font-bold text-[#F4ECE0] transition active:scale-[0.985]";

interface AppInviteProps {
  code: string;
  phone: Phone;
  locale: Locale;
  downloadSource: DownloadSource;
  t: Translate;
  onSkip: () => void;
}

/** Before a friend joins: the app first, the browser for whoever would rather not. */
export function AppInvite({ code, phone, locale, downloadSource, t, onSkip }: AppInviteProps) {
  /** Back from the App Store the app is there, so opening it comes first. */
  const [hasDownloaded, setHasDownloaded] = useState(false);

  const store = phone === "ios" ? getAppStoreUrl(locale) : getPlayStoreUrl(locale);
  return (
    <RoomScreen title={t("invited")}>
      <div className="my-auto flex flex-col items-center gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/auction/bidder.webp" alt="" className="w-56 [@media(max-height:640px)]:w-36" />
        <p className="text-center text-3xl font-black leading-10">{t("mode_name")}</p>
        <Note>{t("app_better")}</Note>
      </div>
      <div className="flex flex-col gap-3">
        {phone === "android" ? (
          // Opens the app; without it, or with one that knows no rooms yet, Android goes to the store.
          <a
            href={`intent://r/${code}#Intent;scheme=${ROOM_SCHEME};package=${ANDROID_PACKAGE_NAME};S.browser_fallback_url=${encodeURIComponent(store)};end`}
            onClick={() => trackDownloadClick(phone, locale, downloadSource)}
            className={MAIN}
          >
            <StoreBrandIcon platform={phone} className="size-5" />
            {t("app_play")}
          </a>
        ) : (
          <div className={hasDownloaded ? "flex flex-col-reverse gap-3" : "flex flex-col gap-3"}>
            <TrackedOutboundLink
              locale={locale}
              downloadPlatform={phone}
              downloadSource={downloadSource}
              href={store}
              onClick={() => setHasDownloaded(true)}
              className={hasDownloaded ? SECOND : MAIN}
            >
              {hasDownloaded ? null : <StoreBrandIcon platform={phone} className="size-5" />}
              {t("app_get")}
            </TrackedOutboundLink>
            <a href={`${ROOM_SCHEME}://r/${code}`} className={hasDownloaded ? MAIN : SECOND}>
              {t(hasDownloaded ? "app_play" : "app_have")}
            </a>
          </div>
        )}
        <RoomButton isQuiet onClick={onSkip} className="bg-transparent text-base text-[#C8BAFB]">
          {t("app_skip")}
        </RoomButton>
      </div>
    </RoomScreen>
  );
}
