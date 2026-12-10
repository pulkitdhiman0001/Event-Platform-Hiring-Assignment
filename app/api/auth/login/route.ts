import { NextResponse, NextRequest } from "next/server";
import { prisma } from "../../../../lib/db";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"
export async function POST(request: NextRequest) {
    // auth logic

    const { email, password } = await request.json()

    const org_exists = await prisma.organization.findUnique({
        where: {
            email
        }
    })

    if (!org_exists) {
        return NextResponse.json({ error: `Invalid email / password` }, { status: 401 })
    }

    const isPasswordValid = await bcrypt.compare(password, org_exists.password)
    if (!isPasswordValid) {
        return NextResponse.json({ error: `Invalid email / password` }, { status: 401 })
    }

    const maxAge = Number(process.env.JWT_EXPIRES_IN)


    const token = jwt.sign(
        { orgId: org_exists.id, email: org_exists.email },
        process.env.JWT_SECRET!,
        { expiresIn: maxAge }
    )

    const response = NextResponse.json({ message: "Login Success" })
    response.cookies.set('authToken', token,
        {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge,
            path: "/"
        }
    )
    return response;
}
