import { permanentRedirect } from "next/navigation";

export default function LegacyTermsRedirect() {
  permanentRedirect("/en/terms-of-use");
}
