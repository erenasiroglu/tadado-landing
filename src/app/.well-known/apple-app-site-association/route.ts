import { NextResponse } from "next/server";

import { APP_LINK_PATHS, IOS_APP_ID } from "@/lib/app-links";

export function GET() {
  return NextResponse.json({
    applinks: {
      apps: [],
      details: [{ appID: IOS_APP_ID, paths: APP_LINK_PATHS }],
    },
  });
}
