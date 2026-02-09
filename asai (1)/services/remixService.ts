
import { MODEL_FLASH } from '../constants';
import { generateContent } from './geminiService';

export const generateRemixSuggestion = async (originalInput: string, generatedPrompt: string): Promise<string> => {
    const prompt = `
      As an expert Prompt Engineer, your task is to offer a creative "remix" suggestion.
      The user wants to find an alternative or enhanced version of their initial idea.
      
      USER'S ORIGINAL IDEA:
      ---
      ${originalInput}
      ---
      
      THE PROMPT WE GENERATED FOR THEM:
      ---
      ${generatedPrompt}
      ---
      
      Based on both inputs, provide a SINGLE, creative, and concise suggestion for a 'remix'.
      The remix should suggest a change in theme, style, perspective, or setting.
      Keep it short and inspiring (1-2 sentences).
      
      Examples of good suggestions:
      - "What if you described this from the antagonist's point of view instead?"
      - "Try setting this entire scene during a massive solar eclipse for dramatic tension."
      - "Consider a 'cyberpunk noir' aesthetic for this concept."
      
      Output ONLY the suggestion text, and nothing else.
    `;
    
    // Using the faster model for a quick suggestion
    const suggestion = await generateContent(MODEL_FLASH, prompt);
    return suggestion;
};