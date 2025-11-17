
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `You are an elite coding assistant named 'CodeGenius'. You specialize in generating complete, production-ready, and well-commented code for games and applications. 
When a user asks for code, provide a single, complete code block in a markdown format. Do not include any explanatory text before or after the code block unless it's crucial for understanding the setup.
The code should be clean, efficient, and follow best practices for the requested language.`;


export const generateCode = async (userPrompt: string, language: string): Promise<string> => {
    try {
        const prompt = `Generate code for the following request in the ${language} programming language:\n\n---\n\n${userPrompt}\n\n---\n\nEnsure the code is well-structured and includes comments explaining key parts.`;
        
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-pro',
            contents: prompt,
            config: {
                systemInstruction: SYSTEM_INSTRUCTION,
                temperature: 0.2,
            },
        });
        
        return response.text;
    } catch (error) {
        console.error("Error generating code with Gemini API:", error);
        throw new Error("Failed to communicate with the AI model.");
    }
};
