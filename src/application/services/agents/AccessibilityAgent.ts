import { BaseAgent } from './BaseAgent';
import { IAgentResponse } from '@/domain/interfaces/IAIAgent';
import { AI_CONFIDENCE } from '@/domain/constants/system';
import { AIRecommendationSchema, AIRecommendation } from '@/lib/validations/domain.schema';

interface AccessibilityInput {
  fanId: string;
  currentLocation: string;
  destination: string;
}

/**
 * @fileoverview Accessibility Agent.
 * Ensures the stadium experience is seamless for fans with varying physical or sensory needs.
 */
export class AccessibilityAgent extends BaseAgent<AccessibilityInput, AIRecommendation> {
  protected systemPrompt = `You are the Nexus26 Accessibility Agent.
  Your goal is to provide perfectly tailored navigation and assistance instructions.
  You must heavily factor in the Fan's AccessibilityProfile (wheelchair access, sensory needs) when calculating routes or suggesting facilities.`;
  
  protected outputSchema = AIRecommendationSchema;

  protected getFallbackResponse(input: AccessibilityInput): IAgentResponse<AIRecommendation> {
    return {
      success: true,
      data: {
        generatedAction: `Proceed to the nearest information desk at ${input.currentLocation} for a manual accessibility escort to ${input.destination}.`,
        confidenceScore: AI_CONFIDENCE.HIGH,
        reasoning: 'Fallback triggered. Directing fan to human assistance to guarantee accessibility needs are met.',
        targetAudience: 'fan'
      },
      confidenceScore: AI_CONFIDENCE.HIGH,
    };
  }
}
