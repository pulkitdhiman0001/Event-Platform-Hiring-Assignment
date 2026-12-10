import jwt from "jsonwebtoken";
import { parseCookie } from "cookie"


export type jwtPayload = {
    orgId: string;
    email: string;
    iat?: string;
    exp?: string;
}

export function parseAuthCookie(cookieHeaders: string | null) {
    if (!cookieHeaders) return null
    const cookies = parseCookie(cookieHeaders);
    return cookies.authToken || null;
}

export function verifyJWT(token: string) {
    if (!token) return null;

    try {
        return jwt.verify(token, process.env.JWT_SECRET!) as jwtPayload
    } catch (error) {
        console.error('JWT verification failed', error)
        return null;
    }
}