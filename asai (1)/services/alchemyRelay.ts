
import { AlchemyStage, OutputType, UserPlan } from '../types';
import { MODEL_FLASH, MODEL_PRO } from '../constants';
import { generateContent } from './geminiService';

interface AlchemyOptions {
  aspectRatio?: string;
  negativePrompt?: string;
  creativity?: number; // Not directly used in API call, but influences prompt wording
}

export const runAlchemyRelay = async (
  outputType: OutputType,
  subType: string,
  details: string,
  answers: string[],
  plan: UserPlan,
  onStageChange: (stage: AlchemyStage) => void,
  options: AlchemyOptions = {}
): Promise<string> => {
  const answerContext = answers.filter(a => a.trim() !== '').length > 0 
    ? `\n\nUser's Clarifications:\n- ${answers.join('\n- ')}` 
    : '';

  let advancedContext = '';
  if (outputType === OutputType.IMAGE) {
    if (options.aspectRatio) advancedContext += `\n- The final image MUST have an aspect ratio of ${options.aspectRatio}.`;
    if (options.negativePrompt) advancedContext += `\n- The final image MUST NOT contain: ${options.negativePrompt}.`;
  } else {
    if (options.creativity !== undefined) {
      const creativityDesc = options.creativity <= 0.3 ? 'highly predictable and straightforward' : options.creativity <= 0.7 ? 'balanced and creative' : 'highly imaginative and surprising';
      advancedContext += `\n- The tone should be ${creativityDesc}.`;
    }
  }

  const pdfMarkdownInstruction = outputType === OutputType.PDF 
    ? `\n\nIMPORTANT: The entire output MUST be formatted in clean markdown. Use '#' for main headings, '##' for subheadings, and '*' or '-' for bullet points.`
    : '';

  const initialRequestContext = `A ${outputType} in a "${subType}" style. User's vision: "${details}".${answerContext}${advancedContext ? `\n\nAdvanced Controls:${advancedContext}` : ''}${pdfMarkdownInstruction}`;

  const stages = [
    { 
      stage: AlchemyStage.ARCHITECT, 
      prompt: (d: string) => `Act as a Prompt Architect. You are creating a prompt for an AI that will generate a ${outputType}. The user wants a "${subType}" style. Draft a core prompt based on this user vision: "${d}"` 
    },
    { 
      stage: AlchemyStage.CRITIC, 
      prompt: (d: string) => `You are The Critic. Your goal is to expand on the previous draft to better match the user's vision.
      **Initial Request Context**: ${initialRequestContext}.
      **Current Draft**: "${d}".
      Critically analyze the draft against the context. Expand it with specific, descriptive details, keywords, and artistic direction that strictly adhere to the initial request. Explicitly mention the "${subType}" style and incorporate key elements from the user's vision and any advanced controls.` 
    },
    { 
      stage: AlchemyStage.MASTER, 
      prompt: (d: string) => `You are The Master. Refine the following draft for artistic perfection and clarity, ensuring it honors the user's request.
      **Initial Request Context**: ${initialRequestContext}.
      **Current Draft**: "${d}".
      Polish the wording, improve the structure, and enhance the evocative language, making sure the core requirements like style, subject matter, and advanced controls are central and emphasized.` 
    },
    { 
      stage: AlchemyStage.RE_ARCHITECT, 
      prompt: (d: string) => `You are The Warden. Your one job is to prevent "prompt drift".
      **Original Goal**: ${initialRequestContext}.
      **Current Draft**: "${d}".
      Has the draft deviated? Ruthlessly correct any deviations, remove extraneous details, and refocus the prompt squarely on the original goal. Ensure the "${subType}" style and advanced controls are explicitly commanded.`
    },
    { 
      stage: AlchemyStage.RE_CRITIC, 
      prompt: (d: string) => `You are The Inquisitor. Add final technical depth.
      **Context**: ${initialRequestContext}.
      **Current Draft**: "${d}".
      Inject specific, technical keywords relevant to the requested style and subject. For "comic style", add terms like "cel-shading, bold outlines, halftone dots, graphic novel art". Ensure the prompt is now technically precise and respects all advanced controls.` 
    },
    { 
      stage: AlchemyStage.FINAL_POLISH, 
      prompt: (d: string) => `You are the High Alchemist. Finalize this prompt based on the user's original request.
      **Original Request**: ${initialRequestContext}.
      **Draft to Finalize**: "${d}".
      Your task is to provide the final, polished, and optimized version. Crucially, you must embed 1-2 highly relevant, concise "few-shot" examples directly within the prompt's instructions to guide the AI on the desired output format and style. The examples should be clearly marked and directly related to the user's request. Output ONLY the complete, final prompt and nothing else.`
    },
  ];

  let currentDraft = details;

  for (const s of stages) {
    onStageChange(s.stage);
    
    // Model Routing Logic
    let model = MODEL_FLASH;
    let budget = 0;
    
    if (plan === UserPlan.PLUS && (s.stage === AlchemyStage.MASTER || s.stage === AlchemyStage.FINAL_POLISH)) {
      model = MODEL_PRO;
      budget = 4000;
    }

    currentDraft = await generateContent(model, s.prompt(currentDraft), budget);
    // Artificial delay for UI/UX feel
    await new Promise(res => setTimeout(res, 600));
  }

  return currentDraft;
};