import { auth } from "@/auth";
import { NextResponse } from "next/server";

export default auth((req) => {
  const isPortal = req.nextUrl.pathname.startsWith("/portal");
  const isAuthPage =
    req.nextUrl.pathname === "/portal/login" ||
    req.nextUrl.pathname === "/portal/signup";

  if (isPortal && !isAuthPage && !req.auth) {
    const loginUrl = new URL("/portal/login", req.url);
    loginUrl.searchParams.set("callbackUrl", req.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (isAuthPage && req.auth) {
    return NextResponse.redirect(new URL("/portal/dashboard", req.url));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/portal/:path*"],
};
