/**
 * App identity served by the `/.well-known` files that let tadado.app links open the app.
 * These values are public by design (Apple and Google fetch them), so they live in code:
 * a missing deploy variable must never publish a placeholder again.
 */
const APPLE_TEAM_ID = "67VFPS6CK3";

export const IOS_APP_ID = `${APPLE_TEAM_ID}.com.erenasiroglu.tadado`;

export const ANDROID_PACKAGE_NAME = "com.erenasiroglu.tadado";

/** Routes the app can open. `/link` is left out: it only redirects to the stores. */
export const APP_LINK_PATHS = ["/d/*", "/i/*"];

/**
 * Rooms open in the app through a scheme of their own. Versions before 5.1.0 do not know rooms, and
 * would answer a `tadado://` or `tadado.app` link with an error page; this scheme they never registered.
 */
export const ROOM_SCHEME = "tadado-room";

/** Play Console → Play app signing → App signing key (not the upload key). */
export const ANDROID_CERT_FINGERPRINTS = [
  "7A:A5:EA:37:F4:B2:35:88:76:11:FB:30:FC:ED:69:7E:F3:5A:8B:00:F9:50:DF:03:D8:91:A1:49:FE:03:31:14",
];
