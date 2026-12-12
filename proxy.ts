/**
 * proxy.ts — Next.js 16 Edge auth guard  (replaces the deprecated middleware.ts)
 *
 * Next.js 16 requires either `export function proxy(...)` or `export default`.
 * We wrap NextAuth's `auth` in an explicit function so the static checker accepts it.
 */
import NextAuth from "next-auth";
import { authConfig } from "./auth.config";
import type { NextRequest } from "next/server";

const { auth } = NextAuth(authConfig);

// Must be an explicit function declaration — const destructure is not recognized
// by Next.js 16's static proxy export checker.
export async function proxy(request: NextRequest) {
  // auth() with a request acts as the edge auth guard;
  // the `authorized` callback in auth.config.ts handles all redirect logic.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return auth(request as any);
}

export const config = {
  matcher: ["/portal/:path*", "/admin/:path*"],
};
