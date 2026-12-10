import { LucideAArrowDown, LucideALargeSmall } from 'lucide-react'
import Link from 'next/link'

const links = [
    {
        "icon": <LucideALargeSmall />,
        "name": "Dashboard",
        "url": "/dashboard"
    },
    {
        "icon": <LucideALargeSmall />,
        "name": "Events",
        "url": "/events"
    },
    {
        "icon": <LucideALargeSmall />,
        "name": "Registerations",
        "url": "/registerations"
    },
    {
        "icon": <LucideALargeSmall />,
        "name": "Organization Profile",
        "url": "/profile"
    },
]

const Sidebar = () => {
    return (
        <div className='bg-zinc-800 text-white pl-5 h-screen py-10'>
            <div className='flex gap-3'>
                <LucideAArrowDown className='bg-blue-500'></LucideAArrowDown> Hostkit
            </div>

            <div className='mt-5'>
                <ul>
                    {links.map((link) =>
                        <li className='py-3'>
                            <Link href={`${link.url}`} className='flex gap-2'>
                                {link.icon}
                                <p>{link.name}</p>
                            </Link>
                        </li>)}
                </ul>
            </div>
        </div>
    )
}

export default Sidebar
