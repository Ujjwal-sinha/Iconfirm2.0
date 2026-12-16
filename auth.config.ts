/**
 * auth.config.ts — Edge Runtime-compatible NextAuth configuration.
 *
 * RULES:
 *   - NO imports from Node.js-only packages (dotenv, bcrypt, pg, Prisma, etc.)
 *   - NO database calls
 *   - Only JWT / session shape + route protection logic
 *
 * This file is imported by middleware.ts (Edge Runtime).
 * The full credentials provider lives in auth.ts (Node.js runtime only).
 */
import type { NextAuthConfig } from "next-auth";
import { NextResponse } from "next/server";
import { basePath, withBase } from "./lib/basePath";

// Local sign-in stays on localhost. The Vercel test site keeps its own address.
// The IIT server uses AUTH_URL from its env file.
if (process.env.NODE_ENV !== "production") {
  delete process.env["AUTH_URL"];
} else if (process.env.VERCEL === "1") {
  const testUrl = (
    process.env["NEXT_PUBLIC_TEST_URL"] || "https://iconfirm2-0-pied.vercel.app"
  ).replace(/\/$/, "");
  process.env["AUTH_URL"] = testUrl;
}

export const authConfig: NextAuthConfig = {
  pages: {
    signIn: "/portal/login",
  },

  session: { strategy: "jwt" },

  callbacks: {
    // ── JWT shape ────────────────────────────────────────────────────────────
    jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as { role?: string }).role;
      }
      return token;
    },

    // ── Session shape ─────────────────────────────────────────────────────────
    session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as string;
      }
      return session;
    },

    // ── Route protection (runs in Edge middleware) ────────────────────────────
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const path =
        nextUrl.pathname === basePath
          ? "/"
          : nextUrl.pathname.startsWith(`${basePath}/`)
            ? nextUrl.pathname.slice(basePath.length)
            : nextUrl.pathname;

      const isAuthPage =
        path === "/portal/login" ||
        path === "/portal/signup" ||
        path === "/portal/forgot-password";

      // Not logged in → redirect to login (preserve callbackUrl)
      if (!isAuthPage && !isLoggedIn) {
        const loginUrl = new URL(withBase("/portal/login"), nextUrl);
        loginUrl.searchParams.set("callbackUrl", withBase(path));
        return NextResponse.redirect(loginUrl);
      }

      // Already logged in → skip auth pages
      if (isAuthPage && isLoggedIn) {
        const role = (auth?.user as { role?: string } | undefined)?.role;
        const dest =
          role === "ADMIN" || role === "SUBADMIN"
            ? "/admin"
            : role === "REVIEWER"
              ? "/admin/papers"
              : "/portal/dashboard";
        return NextResponse.redirect(new URL(withBase(dest), nextUrl));
      }

      return true;
    },
  },

  // Providers are added in auth.ts (Node.js only)
  providers: [],

  trustHost: true,
};
