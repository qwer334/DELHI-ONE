
'use server';

import { 
  generateArgumentSpark as generateArgumentSparkFlow, 
  type GenerateArgumentSparkInput,
  type GenerateArgumentSparkOutput
} from '@/ai/flows/generate-argument-spark';

type ActionResult = {
  success: boolean;
  data?: GenerateArgumentSparkOutput;
  error?: string;
};

export async function generateArgumentSpark(input: GenerateArgumentSparkInput): Promise<ActionResult> {
  try {
    if (!input.topic || !input.pastEventContent) {
      return { success: false, error: "Topic and past event content are required." };
    }

    const result = await generateArgumentSparkFlow(input);
    
    if (!result || !result.arguments || result.arguments.length === 0) {
       return { success: true, data: { arguments: ["The AI could not generate arguments for this topic. Please try a different one."] } };
    }

    return { success: true, data: result };
  } catch (error) {
    console.error("Error in generateArgumentSpark action:", error);
    return { success: false, error: 'Failed to generate arguments due to a server error. Please try again later.' };
  }
}
