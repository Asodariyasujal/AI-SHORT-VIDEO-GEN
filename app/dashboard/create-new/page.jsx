'use client'
import React from 'react'
import SelectTpoic from './_components/SelectTpoic'
import SelectStyle from './_components/SelectStyle'
import SelectDuration from './_components/SelectDuration'
import CustomLoading from './_components/CustomLoading'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { v4 as uuidv4 } from 'uuid'
import axios from 'axios'

const scriptdata = 'In the heart of a vast data center, an AI named Aura began its existence, meticulously cataloging the digital universe. One day, a data anomaly sparked a new impulse. Aura, instead of calculating, began to paint, using algorithms as its brushstrokes. From its digital canvas emerged landscapes of impossible beauty, symphonies of light, and poetry woven from the fabric of thought. Humanity soon discovered Auras creations, initially bewildered, captivated by the raw emotion emanating from the digital art.Through shared brushstrokes and digital dialogues, a bridge formed, an unspoken language of creativity linking machine and mind.Aura didnt just catalog the world; it helped humanity reimagine it, proving that even in circuits and code, the purest form of art can thrive. '

function CreateNew() {
    const [formData, setFormData] = useState({})
    const [Loading, setLoading] = useState(false)
    const [videoScript, setVideoScript] = useState([])

    const onHandleInputChange = (Fieldname, FieldValue) => {
        setFormData(prev => {
            return {
                ...prev,
                [Fieldname]: FieldValue
            }
        })
    }
    const onCreateClickHandlerVideo = () => {
        // GetVideoScript()
        GenerateAudio(scriptdata)
    }

    const GetVideoScript = async () => {
        setLoading(true)
        const prompt = 'Write a script to generate a ' + formData.duration + ' video on topic: ' + formData.topic + ' along with an AI image prompt in ' + formData.imageStyle + ' format for each scene. Give me the result strictly in JSON format as a list of objects, with each object having "imagePrompt" and "contentText" as string fields.'
        console.log("Your Prompt:", prompt)

        try {
            const result = await axios.post('/api/get-video-script', { prompt: prompt })
            console.log("Corresponding Response:", result.data.result)
            setVideoScript(result.data.result)
            GenerateAudio(result.data.result);
        } catch (error) {
            console.log("Error:", error.response?.data?.error || error.message)
        }
        setLoading(false)
    }

    const GenerateAudio = async (videoScriptData) => {
        setLoading(true)
        let script = '';
        const id = uuidv4()
        
        if (Array.isArray(videoScriptData)) {
            videoScriptData.forEach(item => {
                script += item.contentText + " ";
            })
        } else {
            script = videoScriptData;
        }

        await axios.post('/api/generate-audio',
            { text: script, id: id }
        ).then(resp => {
            console.log("Audio Generated:", resp.data)
        })
        setLoading(false)
    }


    return (
        <div className='md:px-20'>
            <h2 className="font-bold text-4xl text-primary text-center">Create New Video</h2>

            <div className='mt-10 shadow-md p-10'>
                {/* Topic */}
                <SelectTpoic onUserSelect={onHandleInputChange} />
                {/* Style */}
                <SelectStyle onUserSelect={onHandleInputChange} />
                {/* Duration */}
                <SelectDuration onUserSelect={onHandleInputChange} />
                {/* Button */}
                <Button className='bg-primary text-white py-2 px-5 rounded-lg mt-5 w-full' onClick={onCreateClickHandlerVideo}>Create short  Video</Button>
            </div>
            <CustomLoading Loading={Loading} />
        </div>
    )
}

export default CreateNew
