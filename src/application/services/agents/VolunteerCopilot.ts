import { BaseAgent } from './BaseAgent';
import { IAgentResponse } from '@/domain/interfaces/IAIAgent';
import { AI_CONFIDENCE } from '@/domain/constants/system';
import { AIRecommendationSchema, AIRecommendation } from '@/lib/validations/domain.schema';

interface VolunteerInput {
  volunteerId: string;
  currentTask: string;
}

/**
 * @fileoverview Volunteer Copilot.
 * Assists volunteers with contextual tasks, language translation, and crowd interaction strategies.
 */
export class VolunteerCopilot extends BaseAgent<VolunteerInput, AIRecommendation> {
  protected systemPrompt = `You are the Nexus26 Volunteer Copilot.
  You guide stadium volunteers by providing context-aware instructions for their current task.
  Keep instructions simple, encouraging, and highly actionable.`;
  
  protected outputSchema = AIRecommendationSchema;

  protected getFallbackResponse(input: VolunteerInput): IAgentResponse<AIRecommendation> {
    return {
      success: true,
      data: {
        generatedAction: `Continue with your current task: ${input.currentTask}. If you need assistance, radio your zone supervisor.`,
        confidenceScore: AI_CONFIDENCE.STANDARD,
        reasoning: 'Fallback response. Relying on standard chain of command.',
        targetAudience: 'staff'
      },
      confidenceScore: AI_CONFIDENCE.STANDARD,
    };
  }
}
