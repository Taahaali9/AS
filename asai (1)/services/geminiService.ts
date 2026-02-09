
import { GoogleGenAI } from "@google/genai";
import { MODEL_IMAGE } from "../constants";

export class RateLimitError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "RateLimitError";
  }
}

export const generateContent = async (model: string, prompt: string, thinkingBudget = 0): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
  
  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: thinkingBudget > 0 ? { thinkingConfig: { thinkingBudget } } : undefined
    });
    
    const text = response.text;
    if (!text) throw new Error("No response from AI");
    return text;
  } catch (err: any) {
    if (err?.message?.includes('429')) {
      throw new RateLimitError("Rate limit reached");
    }
    throw err;
  }
};

export const generateImage = async (prompt: string, aspectRatio: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

  try {
    const response = await ai.models.generateContent({
      model: MODEL_IMAGE,
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
        imageConfig: {
          aspectRatio,
        },
      },
    });

    // Iterate through response parts to find the image data
    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return part.inlineData.data; // This is the base64 string
      }
    }
    
    throw new Error("No image data found in response");
  } catch (err: any) {
     if (err?.message?.includes('429')) {
      throw new RateLimitError("Image generation rate limit reached");
    }
    console.error("Image generation failed:", err);
    throw new Error("Failed to conjure the image from the aether.");
  }
};