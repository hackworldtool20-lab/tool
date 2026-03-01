import { NextResponse } from "next/server";
import { verifyToken } from "./lib/auth";

export function middleware(req) {
  const token = req.cookies.get("token")?.value;

  const user = token ? verifyToken(token) : null;

  // 🔒 protect dashboard + admin
  if (req.nextUrl.pathname.startsWith("/dashboard") ||
      req.nextUrl.pathname.startsWith("/admin")) {

    if (!user) {
      return NextResponse.redirect(new URL("/login", req.url));
    }

    // 🔐 admin only
    if (req.nextUrl.pathname.startsWith("/admin") && user.role !== "admin") {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }
  }

  return NextResponse.next();
}