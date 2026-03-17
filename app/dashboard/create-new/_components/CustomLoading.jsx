import React from 'react'
import {
    AlertDialog,
    AlertDialogContent,
    AlertDialogTitle,
    AlertDialogDescription
} from "@/components/ui/alert-dialog";
import Image from 'next/image'

function CustomLoading({ Loading }) {
    return (
        <AlertDialog open={Loading}>
            <AlertDialogContent>

                <AlertDialogTitle className="hidden">
                    Generating Video
                </AlertDialogTitle>

                <AlertDialogDescription className="hidden">
                    Please wait while your video is being generated.
                </AlertDialogDescription>

                <div className='flex flex-col items-center my-10 justify-center'>
                    <Image src="/download.gif" alt="Loading" width={100} height={100} />
                    <h2 className='text-primary font-bold'>
                        Generating Your Video... Do not Refresh
                    </h2>
                </div>

            </AlertDialogContent>
        </AlertDialog>
    )
}

export default CustomLoading
