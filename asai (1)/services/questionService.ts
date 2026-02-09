
import { GoogleGenAI, Type } from "@google/genai";
import { OutputType } from '../types';
import { MODEL_FLASH } from '../constants';

export const generateQuestions = async (outputType: OutputType, subType: string, details: string): Promise<string[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
  
  const prompt = `Based on the user's request for a ${outputType} in a "${subType}" style, with the vision: "${details}", generate 3 short, clarifying questions to help refine the final output. The questions should focus on mood, key elements, and target audience. Return the questions as a JSON array of strings. Output ONLY the JSON array.`;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_FLASH,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.STRING,
          },
        },
      }
    });

    const text = response.text?.trim();
    if (!text) throw new Error("No questions generated");

    const questions = JSON.parse(text);
    if (Array.isArray(questions) && questions.every(q => typeof q === 'string')) {
      return questions;
    }
    throw new Error("Invalid question format received");

  } catch (err) {
    console.error("Error generating questions:", err);
    // Fallback to generic questions if API fails
    return [
      "What is the primary mood or emotion you want to convey?",
      "Are there any specific objects, characters, or settings that must be included?",
      "Who is the intended audience for this creation?",
    ];
  }
};