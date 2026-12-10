import { prisma } from "@/lib/db";
import bcrypt from "bcryptjs"
import { NextResponse } from "next/server";
export async function POST(request: Request) {
    try {
        const body = await request.json()
        const { organization_name, email, phone, password, organization_description } = body

        if (!organization_name || !email || !phone || !password || !organization_description) {
            return NextResponse.json({ error: "Fields Required" }, { status: 400 })
        }

        // check org exist or not
        const check_unique_org = await prisma.organization.findUnique({
            where: {
                phone, email
            }
        })

        if (check_unique_org) {
            return NextResponse.json({ error: "Organization already exists with the email / phone" }, { status: 400 })
        }

        const hash = await bcrypt.hash(password, 10)

        const org_register = await prisma.organization.create({
            data: {
                organization_name,
                email,
                phone,
                password: hash,
                organization_description
            }
        })

        const { password: _, ...safeOrgData } = org_register;
        return NextResponse.json({ response: safeOrgData }, { status: 200 })
    } catch (error) {
        console.log("Registration error", error)
        return NextResponse.json({ error: "Something went wrong while registering" }, { status: 500 })
    }
}