import { BaseAgent } from './BaseAgent';
import { IAgentResponse } from '@/domain/interfaces/IAIAgent';
import { AI_CONFIDENCE } from '@/domain/constants/system';
import { AIRecommendationSchema, AIRecommendation } from '@/lib/validations/domain.schema';

interface SustainabilityInput {
  currentEnergyUsage: number;
  wasteLevel: number;
}

/**
 * @fileoverview Sustainability Agent.
 * Recommends energy and waste optimizations based on real-time stadium metrics.
 */
export class SustainabilityAgent extends BaseAgent<SustainabilityInput, AIRecommendation> {
  protected systemPrompt = `You are the Nexus26 Sustainability Agent.
  You analyze real-time energy, water, and waste metrics across the stadium.
  Provide actionable recommendations to reduce the carbon footprint and optimize resource usage without compromising fan safety or comfort.`;
  
  protected outputSchema = AIRecommendationSchema;

  protected getFallbackResponse(input: SustainabilityInput): IAgentResponse<AIRecommendation> {
    return {
      success: true,
      data: {
        generatedAction: `Energy usage is at ${input.currentEnergyUsage}kW. Maintain standard operational baselines. Ensure waste (level: ${input.wasteLevel}) is collected on schedule.`,
        confidenceScore: AI_CONFIDENCE.ELEVATED_RISK,
        reasoning: 'AI offline. Emitting standard baseline instructions.',
        targetAudience: 'staff'
      },
      confidenceScore: AI_CONFIDENCE.ELEVATED_RISK,
    };
  }
}
