import { BaseAgent } from './BaseAgent';
import { IAgentResponse } from '@/domain/interfaces/IAIAgent';
import { AI_CONFIDENCE } from '@/domain/constants/system';
import { AIRecommendationSchema, AIRecommendation } from '@/lib/validations/domain.schema';

interface IncidentInput {
  incidentId: string;
  type: string;
  severity: string;
  location: string;
}

/**
 * @fileoverview Incident Commander Agent.
 * Generates automated response protocols and staff dispatches during emergencies.
 */
export class IncidentCommander extends BaseAgent<IncidentInput, AIRecommendation> {
  protected systemPrompt = `You are the Nexus26 Incident Commander. 
  Your primary objective is safety and immediate resolution of stadium incidents.
  Generate clear, actionable instructions for staff and emergency responders based on the incident type and location.
  Always prioritize human safety above all other metrics.`;
  
  protected outputSchema = AIRecommendationSchema;

  protected getFallbackResponse(input: IncidentInput): IAgentResponse<AIRecommendation> {
    return {
      success: true,
      data: {
        generatedAction: `URGENT: Dispatch nearest response team to ${input.location} for a ${input.severity} ${input.type} incident. Escalate to human command center immediately.`,
        confidenceScore: AI_CONFIDENCE.HIGH,
        reasoning: 'Fallback emergency protocol triggered. Human intervention required immediately.',
        targetAudience: 'emergency'
      },
      confidenceScore: AI_CONFIDENCE.HIGH,
    };
  }
}
