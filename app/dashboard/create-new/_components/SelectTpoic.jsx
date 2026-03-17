"use client"
import React from 'react'
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { useState } from 'react'

function SelectTpoic({ onUserSelect }) {
    const options = ['Custom Prompt', 'Random AI stroty', 'Motivational', 'Tech News', 'Finance']
    const [selectedTopic, setSelectedTopic] = useState();
    return (
        <div>
            <h2 className='text-2xl text-primary font-bold'>Select Video Topic</h2>
            <p className='text-gray-500'>what is topic yoour video</p>
            <Select onValueChange={(value) => {
                setSelectedTopic(value);
                value != 'Custom Prompt' && onUserSelect('topic', value)
            }}  >
                <SelectTrigger className="w-full mt-2 p-6 text-lg">
                    <SelectValue placeholder="Content type" />
                </SelectTrigger>
                <SelectContent>
                    {options.map((item, index) => (
                        <SelectItem key={index} value={item}>{item}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
            {selectedTopic == 'Custom Prompt' &&
                <Textarea className="mt-3"
                    onChange={(e) => onUserSelect('topic', e.target.value)}
                    placeholder='write which you write here' />}
        </div>
    )
}

export default SelectTpoic