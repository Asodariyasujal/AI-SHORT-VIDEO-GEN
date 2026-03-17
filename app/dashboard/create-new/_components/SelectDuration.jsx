import React from 'react'
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

function SelectDuration({ onUserSelect }) {
    return (
        <div className='mt-7'>
            <h2 className='text-2xl text-primary font-bold'>Duration</h2>
            <p className='text-gray-500'>Select the Duration of ypur video</p>
            <Select onValueChange={(value) => {
                onUserSelect('duration', value)
            }}  >
                <SelectTrigger className="w-full mt-2 p-6 text-lg">
                    <SelectValue placeholder="Select Duration" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value='30 seconds'>30 second</SelectItem>
                    <SelectItem value='60 seconds'>60 second</SelectItem>
                </SelectContent>
            </Select>
        </div>
    )
}

export default SelectDuration