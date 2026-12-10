import Sidebar from '@/components/Sidebar'
import { parseAuthCookie, verifyJWT } from '@/lib/utils/jwt'
import { io } from 'next/cache'
import { cookies, headers } from 'next/headers'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { Suspense } from 'react'

const Dashboard = async () => {

    return (
        <div className='flex'>
            <div className='w-1/5'>
                <Sidebar />
            </div>
            <div className='w-full bg-gray-100'>
                <Suspense fallback={<p>Loading...</p>}>
                    <DashboardContent />
                </Suspense>

            </div>
        </div>
    )
}

export default Dashboard


async function DashboardContent() {

    const token = (await cookies()).get("authToken")?.value ?? null;
    await io()
    const payload = token ? await verifyJWT(token) : null



    if (!payload) {
        redirect("/login")
    }

    return (<div>
        <Link href={"/create-event"}>Create event</Link>
        <h1>total events: 10</h1>
        <h1>active events: 10</h1>
        <h1>total registerations: 10</h1>
    </div>)
}