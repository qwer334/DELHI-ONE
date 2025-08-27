'use server';

/**
 * @fileOverview AI-powered tool to generate debate arguments from past events.
 *
 * - generateArgumentSpark - A function that generates debate arguments.
 * - GenerateArgumentSparkInput - The input type for the generateArgumentSpark function.
 * - GenerateArgumentSparkOutput - The return type for the generateArgumentSpark function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateArgumentSparkInputSchema = z.object({
  topic: z.string().describe('The topic for which to generate debate arguments.'),
  pastEventContent: z.string().describe('Content from past debate events related to the topic.'),
});
export type GenerateArgumentSparkInput = z.infer<typeof GenerateArgumentSparkInputSchema>;

const GenerateArgumentSparkOutputSchema = z.object({
  arguments: z.array(z.string()).describe('A list of generated debate arguments.'),
});
export type GenerateArgumentSparkOutput = z.infer<typeof GenerateArgumentSparkOutputSchema>;

export async function generateArgumentSpark(input: GenerateArgumentSparkInput): Promise<GenerateArgumentSparkOutput> {
  return generateArgumentSparkFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateArgumentSparkPrompt',
  input: {schema: GenerateArgumentSparkInputSchema},
  output: {schema: GenerateArgumentSparkOutputSchema},
  prompt: `You are an expert debate argument generator. Given a debate topic and content from past debate events, generate a list of strong arguments for the topic.

Topic: {{{topic}}}

Past Event Content: {{{pastEventContent}}}

Arguments:`, // Removed example of using Handlebars to call a function.
});

const generateArgumentSparkFlow = ai.defineFlow(
  {
    name: 'generateArgumentSparkFlow',
    inputSchema: GenerateArgumentSparkInputSchema,
    outputSchema: GenerateArgumentSparkOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
