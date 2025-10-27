'use server';

/**
 * @fileOverview Generates content variations for different platforms based on a given topic.
 *
 * - generateContentVariations - A function that generates content variations.
 * - GenerateContentVariationsInput - The input type for the generateContentVariations function.
 * - GenerateContentVariationsOutput - The return type for the generateContentVariations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateContentVariationsInputSchema = z.object({
  topic: z.string().describe('The topic for which content variations should be generated.'),
});
export type GenerateContentVariationsInput = z.infer<typeof GenerateContentVariationsInputSchema>;

const ContentVariationSchema = z.object({
  platform: z.string().describe('The platform for which the content is tailored (e.g., Blog, Instagram, Meta Ads, App Store).'),
  content: z.string().describe('The AI-generated content variation for the specified platform.'),
});

const GenerateContentVariationsOutputSchema = z.array(ContentVariationSchema);
export type GenerateContentVariationsOutput = z.infer<typeof GenerateContentVariationsOutputSchema>;

export async function generateContentVariations(input: GenerateContentVariationsInput): Promise<GenerateContentVariationsOutput> {
  return generateContentVariationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateContentVariationsPrompt',
  input: {schema: GenerateContentVariationsInputSchema},
  output: {schema: GenerateContentVariationsOutputSchema},
  prompt: `You are an AI content creation expert. Generate content variations for the following platforms based on the given topic:

  - Blog (long-form, SEO-optimized)
  - Instagram (short caption)
  - Meta Ads (ad copy)
  - App Store (keyword-optimized description)

  Topic: {{{topic}}}

  Format your response as a JSON array of objects, where each object has a "platform" and "content" field.
  Example:
  [
    {
      "platform": "Blog",
      "content": "[Generated blog content]"
    },
 {
      "platform": "Instagram",
      "content": "[Generated Instagram caption]"
    },
    {
      "platform": "Meta Ads",
      "content": "[Generated Meta Ads copy]"
    },
    {
      "platform": "App Store",
      "content": "[Generated App Store description]"
    }
  ]
`,
});

const generateContentVariationsFlow = ai.defineFlow(
  {
    name: 'generateContentVariationsFlow',
    inputSchema: GenerateContentVariationsInputSchema,
    outputSchema: GenerateContentVariationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
