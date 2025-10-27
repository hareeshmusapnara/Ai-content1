
'use server'

import {
  analyzeContentTrends,
  AnalyzeContentTrendsInput,
} from '@/ai/flows/analyze-content-trends'
import {
  automatePostBoosting,
  AutomatePostBoostingInput,
} from '@/ai/flows/automate-post-boosting'
import {
  generateContentVariations,
  GenerateContentVariationsInput,
} from '@/ai/flows/generate-content-variations'
import {
  predictContentPerformance,
  PredictContentPerformanceInput,
} from '@/ai/flows/predict-content-performance'
import {
  suggestContentGaps,
  SuggestContentGapsInput,
} from '@/ai/flows/suggest-content-gaps'

async function handleAction<T, U>(
  action: (input: T) => Promise<U>,
  input: T
): Promise<{ success: true; data: U } | { success: false; error: string }> {
  try {
    const result = await action(input)
    return { success: true, data: result }
  } catch (error) {
    console.error('Error in server action:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'An unknown error occurred.',
    }
  }
}

export const runGenerateContentVariations = async (
  input: GenerateContentVariationsInput
) => handleAction(generateContentVariations, input)

export const runAnalyzeContentTrends = async (input: AnalyzeContentTrendsInput) =>
  handleAction(analyzeContentTrends, input)

export const runPredictContentPerformance = async (
  input: PredictContentPerformanceInput
) => handleAction(predictContentPerformance, input)

export const runAutomatePostBoosting = async (input: AutomatePostBoostingInput) =>
  handleAction(automatePostBoosting, input)

export const runSuggestContentGaps = async (input: SuggestContentGapsInput) =>
  handleAction(suggestContentGaps, input)
