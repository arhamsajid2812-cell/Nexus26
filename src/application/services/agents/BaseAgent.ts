import { IAIAgent, IAgentContext, IAgentResponse } from '@/domain/interfaces/IAIAgent';
import { IProviderAdapter } from '@/domain/interfaces/IProviderAdapter';
import { AI_CONFIDENCE } from '@/domain/constants/system';
import { container } from '@/application/di/container';
import { z } from 'zod';

/**
 * @fileoverview Base class for all AI Agents providing common scaffolding.
 * Enforces DRY principles by handling Provider injection and schema validation.
 */
export abstract class BaseAgent<TInput, TOutput> implements IAIAgent<TInput, TOutput> {
  protected provider: IProviderAdapter;
  protected abstract systemPrompt: string;
  protected abstract outputSchema: z.ZodSchema<TOutput>;

  constructor() {
    this.provider = container.aiProvider;
  }

  /**
   * Main execution loop enforcing structured output and context injection.
   */
  async execute(input: TInput, context: IAgentContext): Promise<IAgentResponse<TOutput>> {
    try {
      const prompt = this.buildPrompt(input, context);
      
      // We pass the stringified zod schema description to guide the LLM
      const schemaDescription = 'Generate JSON matching the requested output schema.';
      
      const rawResult = await this.provider.generateStructured<unknown>(
        prompt,
        schemaDescription,
        this.systemPrompt
      );

      // Validate LLM output against Zod Schema
      const parsed = this.outputSchema.safeParse(rawResult);
      if (!parsed.success) {
        console.warn(`[${this.constructor.name}] Output validation failed. Falling back.`, parsed.error);
        return this.getFallbackResponse(input, context);
      }

      return {
        success: true,
        data: parsed.data,
        confidenceScore: AI_CONFIDENCE.STANDARD, // This would ideally come from the LLM or adapter
      };
    } catch (error) {
      console.error(`[${this.constructor.name}] Execution error:`, error);
      return this.getFallbackResponse(input, context);
    }
  }

  /**
   * Constructs the final prompt by merging user input with global context.
   */
  protected buildPrompt(input: TInput, context: IAgentContext): string {
    return `
      Context State: ${JSON.stringify(context.globalState)}
      User ID: ${context.userId || 'Anonymous'}
      Recent History: ${JSON.stringify(context.recentHistory || [])}
      ---
      Current Request: ${JSON.stringify(input)}
    `.trim();
  }

  /**
   * Must be implemented by specific agents to guarantee a safe, deterministic response if AI fails.
   */
  protected abstract getFallbackResponse(input: TInput, context: IAgentContext): IAgentResponse<TOutput>;
}
