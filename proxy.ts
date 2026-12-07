/**
 * proxy.ts — Next.js 16 Edge auth guard  (replaces the deprecated middleware.ts)
 *
 * Uses only auth.config.ts — no Node.js APIs, no DB, no dotenv.
 * The `authorized` callback in auth.config.ts handles all redirect logic.
 *
 * Next.js 16 requires a named "proxy" export (or default export).
 */
import NextAuth from "next-auth";
import { authConfig } from "./auth.config";

export const { auth: proxy } = NextAuth(authConfig);

export const config = {
  matcher: ["/portal/:path*"],
};
