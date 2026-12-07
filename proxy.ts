/**
 * proxy.ts — Next.js 16 Edge proxy  (replaces the deprecated middleware.ts)
 *
 * Runs on every non-static request. Responsibilities:
 *   1. Inject `x-pathname` header so the root layout can suppress the global
 *      Navbar/Footer on portal pages (which have their own header).
 *   2. Run the NextAuth edge auth guard on /portal/* routes.
 */
import NextAuth from "next-auth";
import { authConfig } from "./auth.config";
import { NextResponse, type NextRequest } from "next/server";

const { auth } = NextAuth(authConfig);

export async function proxy(request: NextRequest) {
  // Always forward the pathname as a header so server components can read it.
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-pathname", request.nextUrl.pathname);

  const isPortal = request.nextUrl.pathname.startsWith("/portal");

  if (isPortal) {
    // Let NextAuth handle auth redirect logic for portal routes.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return auth(request as any);
  }

  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  // Match all pages except Next.js internals, static files, and API routes
  matcher: ["/((?!_next/static|_next/image|favicon.ico|brand/).*)"],
};
