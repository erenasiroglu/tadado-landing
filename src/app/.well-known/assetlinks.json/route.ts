import { NextResponse } from "next/server";

import { ANDROID_CERT_FINGERPRINTS, ANDROID_PACKAGE_NAME } from "@/lib/app-links";

export function GET() {
  return NextResponse.json([
    {
      relation: ["delegate_permission/common.handle_all_urls"],
      target: {
        namespace: "android_app",
        package_name: ANDROID_PACKAGE_NAME,
        sha256_cert_fingerprints: ANDROID_CERT_FINGERPRINTS,
      },
    },
  ]);
}
