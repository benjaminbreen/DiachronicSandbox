
import { GoogleGenAI } from "@google/genai";
import { BuildingDefinition } from "../types";

const MODEL_NAME = "gemini-2.5-flash-lite";

export async function getBuildingInfoFromGemini(buildingDef: BuildingDefinition): Promise<string> {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      throw new Error("API_KEY environment variable not set.");
    }
    const ai = new GoogleGenAI({ apiKey });

    const prompt = `You are an expert Egyptologist providing information for an educational tool. 
    A student has selected a "${buildingDef.name}" from the "${buildingDef.era}".
    
    Please provide a concise, educational summary (1-2 paragraphs) about its historical and ritual significance. 
    Focus on:
    1. Its primary purpose.
    2. How it typically relates to other structures in a complex.
    3. Any key architectural features or innovations.
    
    Keep the language clear and accessible for a student audience.`;

    const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
    });
    
    return response.text;
  } catch (error) {
    console.error("Error fetching from Gemini API:", error);
    return "Failed to retrieve information. The connection to the AI model may have been interrupted. Please check your network or API key and try again.";
  }
}
