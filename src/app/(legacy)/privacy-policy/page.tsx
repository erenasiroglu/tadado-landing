import { permanentRedirect } from "next/navigation";

export default function LegacyPrivacyRedirect() {
  permanentRedirect("/en/privacy-policy");
}
