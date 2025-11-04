
import { GoogleGenAI } from "@google/genai";

export const generateDescriptionForTask = async (title: string): Promise<string> => {
  if (!process.env.API_KEY) {
    console.error("API_KEY environment variable not set.");
    return "API Key not configured. Please set the API_KEY environment variable.";
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Based on the following task title, generate a concise and helpful description (no more than 2-3 sentences) for a todo list item. Do not use markdown or special formatting. Just return the plain text description.\n\nTitle: "${title}"`,
      config: {
        temperature: 0.7,
        maxOutputTokens: 100,
        // FIX: Added thinkingBudget to reserve tokens for the output when using maxOutputTokens with gemini-2.5-flash.
        thinkingConfig: { thinkingBudget: 25 },
      }
    });
    return response.text.trim();
  } catch (error) {
    console.error("Error generating description with Gemini API:", error);
    return "Sorry, I couldn't generate a description at this time.";
  }
};