import React, { useState } from 'react'
import Image from 'next/image'

function SelectStyle({ onUserSelect }) {
    const StyleOptions = [
        {
            name: 'Realistic',
            image: '/rel.jpeg'
        },
        {
            name: 'Cartoon',
            image: '/cartoon.jpeg'
        },
        {
            name: "Comic",
            image: "/comic.jpg"
        },
        {
            name: "GTA",
            image: "/gta.jpeg"
        },
        {
            name: 'WaterColour',
            image: '/watercolor.jpeg'
        }

    ]

    const [selectedOptions, setSelectedOptions] = useState()
    return (
        <div className='mt-7'>
            <h2 className='text-2xl text-primary font-bold'>Select Video Style</h2>
            <p className='text-gray-500'>what is style yoour video</p>
            <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mt-5'>
                {StyleOptions.map((item, index) => (
                    <div key={index} className={`relative border-2 border-gray-200 rounded-lg p-2
                         cursor-pointer hover:border-primary hover:scale-105 transition-all ${selectedOptions === item.name ? 'border-primary' : ''}`}>
                        <Image src={item.image} alt={item.name} width={100} height={100}
                            className='h-64 object-cover rounded-lg w-full'
                            onClick={() => {
                                setSelectedOptions(item.name)
                                onUserSelect('imageStyle', item.name)
                            }}
                        />
                        <h2 className='absolute bg-black bottom-0 w-[95%] text-center text-white rounded-b-lg'>{item.name}</h2>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default SelectStyle