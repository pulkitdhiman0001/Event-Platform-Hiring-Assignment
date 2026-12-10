
import { NextRequest, NextResponse } from "next/server";
import { parseAuthCookie, verifyJWT } from "@/lib/utils/jwt";


export async function proxy(request: NextRequest) {

    const { pathname } = request.nextUrl;
    // const token = parseAuthCookie(request.headers.get('cookie'))
    const token = request.cookies.get("authToken")?.value ?? null
    const payload = token ? verifyJWT(token) : null

    console.log("PROXY", pathname, "token:", !!token, "payload:", payload)

    const isAuthPage = pathname.startsWith("/login") || pathname.startsWith("/signup")
    const isProtectedRoute = pathname.startsWith("/dashboard")

    if (isProtectedRoute && !payload) {
        return NextResponse.redirect(new URL("/login", request.url))
    }

    if (isAuthPage && payload) {
        return NextResponse.redirect(new URL("/dashboard", request.url))
    }


    return NextResponse.next()
}

// Configure the scope of the middleware (example: match all page routes)

export const config = {
    matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)']
};