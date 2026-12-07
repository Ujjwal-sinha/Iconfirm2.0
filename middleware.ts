/**
 * middleware.ts — Edge Runtime auth guard.
 *
 * Uses only auth.config.ts (no Node.js APIs, no DB, no dotenv).
 * The `authorized` callback in auth.config.ts handles all redirect logic.
 */
import NextAuth from "next-auth";
import { authConfig } from "./auth.config";

export const { auth: middleware } = NextAuth(authConfig);

export const config = {
  matcher: ["/portal/:path*"],
};
