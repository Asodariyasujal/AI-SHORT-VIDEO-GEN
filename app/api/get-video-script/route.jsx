import { NextResponse } from "next/server";
import { generateAiContentStream } from "@/configs/AiModel";

export async function POST(req) {
    try {
        const { prompt } = await req.json()
        console.log(prompt)

        const result = await generateAiContentStream(prompt)

        // Since it's a stream, we need to collect the text from chunks
        let fullText = "";
        for await (const chunk of result) {
            fullText += chunk.text;
        }

        console.log(fullText);

        // Attempt to clean markdown if present
        let cleanText = fullText.trim();
        if (cleanText.startsWith('```')) {
            cleanText = cleanText.replace(/^```[a-z]*\s*/i, '').replace(/\s*```$/, '');
        }

        return NextResponse.json({ 'result': JSON.parse(cleanText) })
    } catch (e) {
        return NextResponse.json({ 'error': e.message || String(e) }, { status: 500 })
    }
}
