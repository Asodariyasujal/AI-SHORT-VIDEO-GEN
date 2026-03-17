import React from 'react'
import Image from 'next/image'
import { UserButton } from '@clerk/nextjs'

function header() {
    return (
        <div className='p-3 px-5 flex justify-between items-center shadow-md'>
            <div className="flex gap-3 item-center">
                <Image src="/logo.jpg" alt="Logo" width={50} height={50} />
                <h2 className='font-bold text-xl p-3'>AI VIDEO GENERATOR</h2>
            </div>
            <div className='flex gap-3 item-center'>
                <button className='p-2 hover:bg-black hover:text-white rounded-lg cursor-pointer'>Dashboard</button>
                <UserButton />
            </div>
        </div>
    )
}

export default header