// src/middleware.ts
import { auth } from "@/auth"; // adjust path to your auth.ts config
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function middleware(req: NextRequest) {
  const session = await auth(); // uses Auth.js v5 `auth()` for server-side session

  // Define routes to protect (optional)
  const protectedPaths = ["/dashboard", "/admin", "/profile"];
  const isProtected = protectedPaths.some((path) =>
    req.nextUrl.pathname.startsWith(path)
  );


  // Redirect root route to auth if not authenticated
  if (req.nextUrl.pathname === "/" ) {
    if(!session?.user){
      const url = req.nextUrl.clone();
      url.pathname = "/auth";
      return NextResponse.redirect(url);
    } else{
      const url = req.nextUrl.clone();
      url.pathname = "/dashboard";
      return NextResponse.redirect(url);
    }
  }

  if (isProtected && !session?.user) {
    const url = req.nextUrl.clone();
    url.pathname = "/auth";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next|auth|public).*)"], // exclude api, _next static files, auth routes
};
