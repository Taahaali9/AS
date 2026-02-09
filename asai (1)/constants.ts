
import { OutputType, AlchemyStage, StageConfig, UserPlan } from './types';

// FIX: Explicitly type SENTRY_DSN as string to avoid TypeScript literal type inference issues with comparisons.
export const SENTRY_DSN: string = "https://1322caa02986ab8f6323b2d67dc7d5d5@o4510850101477376.ingest.us.sentry.io/4510850113994752";

export const MODEL_FLASH = 'gemini-3-flash-preview';
export const MODEL_PRO = 'gemini-3-pro-preview';
export const MODEL_IMAGE = 'gemini-2.5-flash-image';

export const PLAN_GENERATION_LIMITS: Record<UserPlan, number> = {
  [UserPlan.FREE]: 3,    // Per day, for a 3-day trial period
  [UserPlan.PRO]: 70,   // Per month
  [UserPlan.PLUS]: Infinity,
};

/**
 * BABY STEPS INSTRUCTIONS:
 * 1. Go to Stripe Dashboard > Payment Links.
 * 2. Create a link for $7. Set Redirect URL to: your-app.com/?status=success&plan=pro
 * 3. Create a link for $15. Set Redirect URL to: your-app.com/?status=success&plan=plus
 * 4. Paste those links below.
 */
export const STRIPE_PRO_LINK = 'https://buy.stripe.com/PASTE_YOUR_PRO_LINK_HERE';
export const STRIPE_PLUS_LINK = 'https://buy.stripe.com/PASTE_YOUR_PLUS_LINK_HERE';

export const BILLING_DOCS_LINK = 'https://ai.google.dev/gemini-api/docs/billing';

export const REDEEM_CODES: Record<string, UserPlan> = {
  'PRO2024': UserPlan.PRO,
  'PLUS2024': UserPlan.PLUS,
  'GRANDMASTER': UserPlan.PLUS,
};

export const STAGE_CONFIGS: Record<AlchemyStage, StageConfig> = {
  [AlchemyStage.IDLE]: { label: '', description: '' },
  [AlchemyStage.ARCHITECT]: { label: 'The Architect', description: 'Starting the design...' },
  [AlchemyStage.CRITIC]: { label: 'The Critic', description: 'Adding useful details...' },
  [AlchemyStage.MASTER]: { label: 'The Master', description: 'Polishing the words...' },
  [AlchemyStage.RE_ARCHITECT]: { label: 'The Warden', description: 'Double checking goals...' },
  [AlchemyStage.RE_CRITIC]: { label: 'The Inquisitor', description: 'Final expert touches...' },
  [AlchemyStage.FINAL_POLISH]: { label: 'High Alchemist', description: 'Finalizing your prompt...' },
  [AlchemyStage.GENERATING_IMAGE]: { label: 'The Conjurer', description: 'Bringing your vision to life...' },
};

export const SUBTYPE_OPTIONS: Record<OutputType, string[]> = {
  [OutputType.IMAGE]: ['Photorealistic', 'Anime', 'Comic Style / Noir', 'Digital Art', 'Oil Painting', '3D Render'],
  [OutputType.PDF]: ['Business Report', 'Technical Manual', 'Creative Story', 'Academic Essay'],
  [OutputType.SCRIPT]: ['YouTube Video', 'Short Film', 'Podcast Script', 'TV Commercial'],
};

export const DEFAULT_SUBTYPE: Record<OutputType, string> = {
  [OutputType.IMAGE]: 'Photorealistic',
  [OutputType.PDF]: 'Business Report',
  [OutputType.SCRIPT]: 'YouTube Video',
};

export const ASPECT_RATIOS = ["1:1", "16:9", "9:16", "4:3", "3:4"];

export const STARTER_PROMPTS: Record<OutputType, {title: string, prompt: string}[]> = {
  [OutputType.IMAGE]: [
    { title: "Cyberpunk City", prompt: "A sprawling cyberpunk metropolis at night, drenched in neon light, with flying vehicles weaving between towering skyscrapers. Rain slicks the streets, reflecting the vibrant colors." },
    { title: "Enchanted Forest", prompt: "A mystical forest scene where the trees have glowing runes carved into their bark. A small, ethereal creature peeks out from behind a mossy rock." },
    { title: "Steampunk Explorer", prompt: "A portrait of a Victorian-era explorer wearing intricate brass goggles and a leather coat, standing in front of a complex, steam-powered airship." },
  ],
  [OutputType.PDF]: [
    { title: "Quarterly Business Review", prompt: "A summary of Q3 performance, highlighting key wins in the marketing department, challenges in the supply chain, and strategic goals for Q4." },
    { title: "New Coffee Machine Manual", prompt: "A user-friendly instruction manual for the 'AromaMax 5000' coffee machine, explaining setup, brewing, and cleaning procedures with clear, simple steps." },
  ],
  [OutputType.SCRIPT]: [
    { title: "Tech Product Ad", prompt: "A 30-second TV commercial for a new smartphone called 'Eon'. The ad should focus on its incredible battery life, showing a character using it throughout a long, adventurous day without needing a charge." },
    { title: "Podcast Intro", prompt: "A script for the intro of a true-crime podcast episode, with a mysterious tone, introducing the case and hooking the listener." },
  ],
};

export const SHOWCASE_PROMPTS: { original: string, prompt: string, type: OutputType, style: string }[] = [
    {
        original: "A logo for a vintage coffee shop called 'The Daily Grind'.",
        prompt: "Design a minimalist, retro-style logo for a coffee shop named 'The Daily Grind'. The logo should feature a stylized coffee bean integrated with a clock face. Use a warm, earthy color palette with shades of brown, beige, and a single accent color like burnt orange. The typography should be a classic serif font, slightly distressed to give it a vintage feel. The overall aesthetic should be clean, memorable, and evoke a sense of comfort and tradition. Output in SVG format.",
        type: OutputType.IMAGE,
        style: "Digital Art"
    },
    {
        original: "A photorealistic cat astronaut",
        prompt: "Create a hyper-realistic, 8K, cinematic photograph of a ginger tabby cat wearing a detailed, reflective astronaut helmet. The cat should be floating in the zero-gravity environment of a spacecraft's cockpit, with Earth visible through a large porthole window behind it. The lighting should be dramatic, with soft light from the instrument panels illuminating the cat's face and creating intricate reflections on the helmet's visor. Focus on the texture of the cat's fur and the complex details of the helmet and cockpit. Use a shallow depth of field.",
        type: OutputType.IMAGE,
        style: "Photorealistic"
    },
    {
        original: "A business report about Q1 earnings.",
        prompt: "Generate a formal business report in PDF format analyzing the Q1 earnings for a fictional tech company, 'Innovate Inc.'. The report should include an executive summary, a detailed breakdown of revenue streams (Software, Hardware, Services), a comparison with the previous year's Q1, and an outlook for Q2. Use clear headings, bullet points for key takeaways, and a professional, data-driven tone. Include a placeholder for a bar chart visualizing revenue comparison.",
        type: OutputType.PDF,
        style: "Business Report"
    }
];