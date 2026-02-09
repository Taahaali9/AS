
export enum AppStatus {
  INPUT = 'INPUT',
  PROCESSING = 'PROCESSING',
  QUESTIONING = 'QUESTIONING',
  RESULT = 'RESULT',
  LIMIT_REACHED = 'LIMIT_REACHED',
  ERROR = 'ERROR'
}

export enum UserPlan {
  FREE = 'FREE',
  PRO = 'PRO',
  PLUS = 'PLUS'
}

export enum OutputType {
  IMAGE = 'Image',
  PDF = 'PDF',
  SCRIPT = 'Script'
}

export enum AlchemyStage {
  IDLE = 'IDLE',
  ARCHITECT = 'Architect',
  CRITIC = 'Critic',
  MASTER = 'Master',
  RE_ARCHITECT = 'Re-Architect',
  RE_CRITIC = 'Re-Critic',
  FINAL_POLISH = 'Final Polish',
  GENERATING_IMAGE = 'Generating Image'
}

export interface ChainStep {
  id: number;
  details: string;
}

export interface AlchemyState {
  status: AppStatus;
  currentStage: AlchemyStage;
  outputType: OutputType;
  subType: string;
  customDetails: string; // Used for single prompts
  originalDetails: string; 
  finalPrompts: string[]; // Used for results
  questions: string[];
  answers: string[];
  error?: string;
  // New Features State
  aspectRatio: string;
  negativePrompt: string;
  creativity: number; // 0 to 1
  isChained: boolean;
  chainSteps: ChainStep[];
  generatedImageUrl?: string;
}

export interface StageConfig {
  label: string;
  description: string;
}

export interface SavedPrompt {
  id: number; // Using timestamp as a simple unique ID
  prompt: string;
  originalDetails: string;
  timestamp: string;
}