import { BaseAgent } from './BaseAgent';
import { IAgentResponse } from '@/domain/interfaces/IAIAgent';
import { AI_CONFIDENCE } from '@/domain/constants/system';
import { AIRecommendationSchema, AIRecommendation } from '@/lib/validations/domain.schema';

interface OpsInput {
  query: string;
}

/**
 * @fileoverview Operations Copilot.
 * General purpose AI assistant for stadium management and resource allocation.
 */
export class OperationsCopilot extends BaseAgent<OpsInput, AIRecommendation> {
  protected systemPrompt = `You are the Nexus26 Operations Copilot.
  You assist stadium managers by answering questions about the Digital Twin state, suggesting resource allocations, and summarizing operational health.`;
  
  protected outputSchema = AIRecommendationSchema;

  protected getFallbackResponse(input: OpsInput): IAgentResponse<AIRecommendation> {
    return {
      success: true,
      data: {
        generatedAction: `Cannot process query: "${input.query}". Please refer to the standard operations manual or check the telemetry dashboard manually.`,
        confidenceScore: AI_CONFIDENCE.SYSTEM_FAILURE,
        reasoning: 'System offline. Fallback response generated.',
        targetAudience: 'staff'
      },
      confidenceScore: AI_CONFIDENCE.SYSTEM_FAILURE,
    };
  }
}
