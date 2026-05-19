import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(
  request: NextRequest
) {
  const token =
    request.cookies.get(
      "si_admin_token"
    )?.value;

  const pathname =
    request.nextUrl.pathname;

  // ALLOW LOGIN PAGE
  if (pathname === "/admin/login") {
    return NextResponse.next();
  }

  // PROTECT ADMIN
  if (
    pathname.startsWith("/admin") &&
    !token
  ) {
    return NextResponse.redirect(
      new URL(
        "/admin/login",
        request.url
      )
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};