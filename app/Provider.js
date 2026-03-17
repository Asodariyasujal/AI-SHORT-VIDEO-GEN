"use client";

import { db } from '@/configs/db'
import { useUser } from '@clerk/nextjs'
import { userSchema } from '@/configs/schema'
import React, { useEffect } from 'react'
import { eq } from 'drizzle-orm'

function Provider({ children }) {

    const { user } = useUser();

    useEffect(() => {
        if (user) {
            isNweUser();
        }
    }, [user])

    const isNweUser = async () => {
        const result = await db.select().from(userSchema).where(eq(userSchema.email, user?.primaryEmailAddress?.emailAddress))
        console.log(result);
        if (result.length === 0) {
            await db.insert(userSchema).values({
                name: user.fullName,
                email: user.primaryEmailAddress?.emailAddress,
                imageUrl: user.imageUrl
            })
        }
    }

    return (
        <div>{children}</div>
    )
}

export default Provider