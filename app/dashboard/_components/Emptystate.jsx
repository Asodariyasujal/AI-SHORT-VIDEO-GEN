import React from 'react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

function Emptystate() {
    return (
        <div className='p-5 flex items-center flex-col mt-10 border-2 border-dotted py-24'>
            <h2>no video you creted any type</h2>
            <Link href={'/dashboard/create-new'}>
                <Button>Create a new Video</Button>
            </Link>
        </div>
    )
}

export default Emptystate