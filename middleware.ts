import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const protectedRoutes = ["/account", "/checkout"];
const authRoutes = ["/login", "/register"];

export function middleware(request: NextRequest) {
  // const { pathname } = request.nextUrl;
  
  // // Check for auth token in cookies
  // const token = request.cookies.get("shophub-auth-token");
  // const isAuthenticated = !!token;

  // // Redirect authenticated users away from auth pages
  // if (authRoutes.some((route) => pathname.startsWith(route)) && isAuthenticated) {
  //   return NextResponse.redirect(new URL("/account", request.url));
  // }

  // // Redirect unauthenticated users to login
  // if (protectedRoutes.some((route) => pathname.startsWith(route)) && !isAuthenticated) {
  //   const loginUrl = new URL("/login", request.url);
  //   loginUrl.searchParams.set("redirect", pathname);
  //   return NextResponse.redirect(loginUrl);
  // }

  return NextResponse.next();
}

export const config = {
  matcher: ["/account/:path*", "/checkout/:path*", "/login", "/register"],
};