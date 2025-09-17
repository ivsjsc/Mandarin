import { GoogleGenAI, GenerateContentResponse, Content } from "@google/genai";

let ai: GoogleGenAI | null = null;

const getAI = () => {
    if (!ai) {
        if (!process.env.API_KEY) {
            console.error("API_KEY environment variable not set.");
            throw new Error("API_KEY environment variable not set.");
        }
        ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    }
    return ai;
}

export const generateChatResponse = async (history: Content[], systemInstruction: string): Promise<string> => {
    try {
        const genAI = getAI();
        const response: GenerateContentResponse = await genAI.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: history,
            config: {
                systemInstruction: systemInstruction,
            },
        });
        return response.text;
    } catch (error) {
        console.error("Error generating chat response:", error);
        return "Sorry, I encountered an error while processing your request.";
    }
};
