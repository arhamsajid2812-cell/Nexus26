import { BaseAgent } from './BaseAgent';
import { IAgentResponse } from '@/domain/interfaces/IAIAgent';
import { AI_CONFIDENCE } from '@/domain/constants/system';
import { AIRecommendationSchema, AIRecommendation } from '@/lib/validations/domain.schema';

interface NavigationRequest {
  origin: string;
  destination: string;
  preferredSpeed?: 'fast' | 'accessible';
}

/**
 * @fileoverview Navigation AI Agent.
 * Calculates optimal routing while considering crowd density and incidents.
 */
export class NavigationAgent extends BaseAgent<NavigationRequest, AIRecommendation> {
  protected systemPrompt = `You are the Nexus26 Navigation Agent. 
  Your goal is to provide the safest, fastest route to the destination. 
  You MUST avoid any gates or zones currently marked with critical incidents or high crowd density.`;
  
  protected outputSchema = AIRecommendationSchema;

  protected getFallbackResponse(input: NavigationRequest): IAgentResponse<AIRecommendation> {
    return {
      success: true,
      data: {
        generatedAction: `Please proceed to ${input.destination} via the standard main concourse routes.`,
        confidenceScore: AI_CONFIDENCE.HIGH,
        reasoning: 'Deterministic fallback applied due to primary system unavailability.',
        targetAudience: 'fan'
      },
      confidenceScore: AI_CONFIDENCE.HIGH,
    };
  }
}
