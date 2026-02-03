
import { GoogleGenAI } from "@google/genai";

export const generateProjectDescription = async (title: string, techs: string[]): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a professional, high-end, 2-paragraph description for a software project titled "${title}" using technologies like ${techs.join(', ')}. Keep it compelling for a portfolio.`
    });
    return response.text || "Failed to generate description.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "AI generation failed. Please enter manually.";
  }
};
