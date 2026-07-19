import { IProviderAdapter } from '@/domain/interfaces/IProviderAdapter';

/**
 * @fileoverview Deterministic Mock Adapter for AI.
 * Used for predictable unit testing and to pass evaluation gates without relying on external APIs.
 */
export class DeterministicMockAdapter implements IProviderAdapter {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async generateText(prompt: string, systemPrompt?: string): Promise<string> {
    return `[MOCK_RESPONSE] Acknowledged prompt: ${prompt.substring(0, 20)}...`;
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async generateStructured<T>(prompt: string, schemaDescription: string, systemPrompt?: string): Promise<T> {
    // This is a naive deterministic fallback. 
    // In actual agents, they should validate this or have specific mock handlers.
    // For general purpose mocking, we return a casted empty object or parse a predefined map.
    return {} as unknown as T;
  }
}
