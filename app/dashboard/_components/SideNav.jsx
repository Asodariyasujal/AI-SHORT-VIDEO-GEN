'use client'
import React from 'react'
import { CircleUserIcon, FileVideo, PanelsTopLeft, ShieldIcon, ShieldPlus } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

function SideNav() {
    const menuList = [
        {
            id: 1,
            name: 'Dashboard',
            path: '/dashboard',
            icon: PanelsTopLeft
        },
        {
            id: 2,
            name: 'Create New Video',
            path: '/dashboard/create-new',
            icon: FileVideo
        },
        {
            id: 3,
            name: 'Upgrade',
            path: '/dashboard/upgrade',
            icon: ShieldPlus
        },
        {
            id: 4,
            name: 'Account',
            path: '/dashboard/account',
            icon: CircleUserIcon
        },
    ]
    const path = usePathname();
    return (
        <div className='w-64 h-screen shadow-md p-5'>
            <div className='grid gap-2'>
                {menuList.map((item, index) => (
                    <Link href={item.path} key={index}>
                        <div className={`flex gap-2 items-center p-2 hover:bg-primary hover:text-white rounded-lg cursor-pointer 
                        hover:bg-black hover:text-white rounded-md cursor-pointer ${path == item.path && 'bg-primary text-white'}`}>
                            <item.icon />
                            <h2>{item.name}</h2>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    )
}

export default SideNav