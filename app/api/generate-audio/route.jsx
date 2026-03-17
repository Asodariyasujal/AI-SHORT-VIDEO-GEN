import textToSpeech from "@google-cloud/text-to-speech";
import { NextResponse } from "next/server";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { storage } from "@/configs/FirebaseConfigs";

const client = new textToSpeech.TextToSpeechClient({
    apiKey: process.env.GOOGLE_API_KEY
});

export async function POST(req) {
    try {
        const { text, id } = await req.json();

        if (!text) {
            return NextResponse.json({ error: "No text provided" }, { status: 400 });
        }

        const storageRef = ref(storage, 'AI-SHORT-VIDEO-GEN/' + id + '.mp3');

        const request = {
            input: { text: text },
            voice: { languageCode: "en-US", ssmlGender: "NEUTRAL" },
            audioConfig: { audioEncoding: "MP3" },
        };

        console.log("Synthesizing speech for text length:", text.length);

        // Performs the text-to-speech request
        const [response] = await client.synthesizeSpeech(request);

        if (!response.audioContent) {
            console.error("No audio content in response");
            return NextResponse.json({ error: "Failed to generate audio content" }, { status: 500 });
        }

        const audioBuffer = Buffer.from(response.audioContent, 'binary');

        console.log("Uploading audio to Firebase Storage: AI-SHORT-VIDEO-GEN/" + id + ".mp3");
        await uploadBytes(storageRef, audioBuffer, { contentType: 'audio/mp3' });

        const downloadUrl = await getDownloadURL(storageRef);
        console.log("Download URL generated:", downloadUrl);

        return NextResponse.json({ Result: 'Success', url: downloadUrl });
    } catch (error) {
        console.error("Error in generate-audio API:", error);
        return NextResponse.json({
            error: "Internal Server Error",
            message: error.message,
            details: error.response?.data || null
        }, { status: 500 });
    }
}