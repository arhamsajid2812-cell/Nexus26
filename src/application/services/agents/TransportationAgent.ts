import { BaseAgent } from './BaseAgent';
import { IAgentResponse } from '@/domain/interfaces/IAIAgent';
import { AI_CONFIDENCE } from '@/domain/constants/system';
import { AIRecommendationSchema, AIRecommendation } from '@/lib/validations/domain.schema';

interface TransportInput {
  transitMode: string;
  fanLocation: string;
}

/**
 * @fileoverview Transportation Agent.
 * Integrates with public transit schedules and stadium exit flow to prevent bottlenecking at transit hubs.
 */
export class TransportationAgent extends BaseAgent<TransportInput, AIRecommendation> {
  protected systemPrompt = `You are the Nexus26 Transportation Agent.
  You optimize fan egress and ingress by aligning stadium flow with available public and private transit capacity.
  Suggest departure times or alternative transit modes to minimize wait times.`;
  
  protected outputSchema = AIRecommendationSchema;

  protected getFallbackResponse(input: TransportInput): IAgentResponse<AIRecommendation> {
    return {
      success: true,
      data: {
        generatedAction: `Proceed to the main transit hub for ${input.transitMode}. Expect standard post-match delays.`,
        confidenceScore: AI_CONFIDENCE.MODERATE_UNCERTAINTY,
        reasoning: 'AI offline. Defaulting to standard transit instructions.',
        targetAudience: 'fan'
      },
      confidenceScore: AI_CONFIDENCE.MODERATE_UNCERTAINTY,
    };
  }
}
