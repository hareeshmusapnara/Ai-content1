'use server';

/**
 * @fileOverview A flow for automating post boosting and retargeting based on AI-driven performance predictions.
 *
 * - automatePostBoosting - A function that handles the automation of post boosting and retargeting.
 * - AutomatePostBoostingInput - The input type for the automatePostBoosting function.
 * - AutomatePostBoostingOutput - The return type for the automatePostBoosting function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AutomatePostBoostingInputSchema = z.object({
  platform: z
    .string()
    .describe('The platform where the content is posted (e.g., Facebook, Instagram).'),
  contentId: z.string().describe('The ID of the content to be boosted.'),
  predictedEngagement: z
    .number()
    .describe('The predicted engagement score for the content.'),
  currentReach: z.number().describe('The current reach of the content.'),
  budget: z.number().describe('The available budget for post boosting.'),
});
export type AutomatePostBoostingInput = z.infer<typeof AutomatePostBoostingInputSchema>;

const AutomatePostBoostingOutputSchema = z.object({
  recommendation: z
    .string()
    .describe(
      'A recommendation on whether to boost the post or not, and if so, how much to boost it by and retargeting suggestions.'
    ),
  boosted: z.boolean().describe('Whether the post was automatically boosted or not.'),
  retargetingSuggestion: z
    .string()
    .optional()
    .describe('A suggestion for retargeting the content to a different audience.'),
});
export type AutomatePostBoostingOutput = z.infer<typeof AutomatePostBoostingOutputSchema>;

export async function automatePostBoosting(
  input: AutomatePostBoostingInput
): Promise<AutomatePostBoostingOutput> {
  return automatePostBoostingFlow(input);
}

const automatePostBoostingPrompt = ai.definePrompt({
  name: 'automatePostBoostingPrompt',
  input: {schema: AutomatePostBoostingInputSchema},
  output: {schema: AutomatePostBoostingOutputSchema},
  prompt: `You are an AI-powered marketing assistant. Your goal is to analyze content performance and recommend whether to boost a post or not.

  Platform: {{platform}}
  Content ID: {{contentId}}
  Predicted Engagement: {{predictedEngagement}}
  Current Reach: {{currentReach}}
  Budget: {{budget}}

  Based on the above data, provide a recommendation on whether to boost the post or not. Include the rationale, and if boosting is recommended, how much to boost it by. 
  Also provide retargeting suggestions to improve content distribution.
  Make a determination as to whether the post should be boosted or not, and set the boosted output field appropriately.
  Be concise.
  `,
});

const automatePostBoostingFlow = ai.defineFlow(
  {
    name: 'automatePostBoostingFlow',
    inputSchema: AutomatePostBoostingInputSchema,
    outputSchema: AutomatePostBoostingOutputSchema,
  },
  async input => {
    const {output} = await automatePostBoostingPrompt(input);

    // Basic logic to determine if boosting should occur automatically.
    let boosted = false;
    if (input.predictedEngagement > 0.7 && input.currentReach < 1000) {
      boosted = true;
    }

    return {
      ...output!,
      boosted,
    };
  }
);
