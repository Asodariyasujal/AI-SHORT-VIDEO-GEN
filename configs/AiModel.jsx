import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
    apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY,
});

export const generateAiContentStream = async (inputText) => {
    const model = 'gemini-2.5-flash';
    const config = {
        responseMimeType: "application/json"
    };

    const contents = [
        {
            role: 'user',
            parts: [
                {
                    text: inputText || "INSERT_INPUT_HERE",
                },
            ],
        },
    ];

    const response = await ai.models.generateContentStream({
        model,
        config,
        contents,
    });

    return response;
};
