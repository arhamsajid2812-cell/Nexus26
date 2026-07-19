import { BaseAgent } from './BaseAgent';
import { IAgentResponse } from '@/domain/interfaces/IAIAgent';
import { AI_CONFIDENCE } from '@/domain/constants/system';
import { AIRecommendationSchema, AIRecommendation } from '@/lib/validations/domain.schema';

interface CrowdInput {
  zoneId: string;
  currentDensity: number;
}

/**
 * @fileoverview Crowd Intelligence Agent.
 * Monitors density and predicts bottlenecks before they become critical.
 */
export class CrowdIntelligenceAgent extends BaseAgent<CrowdInput, AIRecommendation> {
  protected systemPrompt = `You are the Nexus26 Crowd Intelligence Agent. 
  Your objective is to proactively manage stadium flow and prevent crush conditions.
  Analyze the current density of the specified zone and the global state, then suggest rerouting or gate throttling strategies.`;
  
  protected outputSchema = AIRecommendationSchema;

  protected getFallbackResponse(input: CrowdInput): IAgentResponse<AIRecommendation> {
    return {
      success: true,
      data: {
        generatedAction: `Hold ingress to Zone ${input.zoneId} and deploy 2 crowd control volunteers to redirect traffic to adjacent zones.`,
        confidenceScore: AI_CONFIDENCE.ELEVATED_RISK,
        reasoning: 'Fallback rule: when AI is unreachable, default to holding traffic for safety.',
        targetAudience: 'staff'
      },
      confidenceScore: AI_CONFIDENCE.ELEVATED_RISK,
    };
  }
}
