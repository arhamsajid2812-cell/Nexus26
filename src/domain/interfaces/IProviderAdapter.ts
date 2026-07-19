/**
 * @fileoverview Provider Adapter Interface to abstract LLM specifics.
 */
export interface IProviderAdapter {
  /**
   * Generates text based on prompt and context.
   */
  generateText(prompt: string, systemPrompt?: string): Promise<string>;

  /**
   * Generates a structured JSON response conforming to a specific schema format.
   * We pass a stringified representation of the schema for the LLM to follow.
   */
  generateStructured<T>(prompt: string, schemaDescription: string, systemPrompt?: string): Promise<T>;
}
