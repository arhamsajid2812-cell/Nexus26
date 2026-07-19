import { DigitalTwinState } from '@/lib/validations/domain.schema';

/**
 * @fileoverview AI Agent Interfaces.
 * The domain layer defines WHAT an AI Agent must do, not HOW it does it.
 */

export interface IAgentContext {
  globalState: DigitalTwinState;
  userId?: string;
  recentHistory?: string[];
}

export interface IAgentResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  confidenceScore: number;
}

/**
 * Core interface that all specialized AI Agents must implement.
 */
export interface IAIAgent<TInput, TOutput> {
  /**
   * Executes the agent's core reasoning loop.
   * @param input The validated input for the agent.
   * @param context The current state of the stadium and user.
   * @returns A structured, validated output response.
   */
  execute(input: TInput, context: IAgentContext): Promise<IAgentResponse<TOutput>>;
}
