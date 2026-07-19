import { IProviderAdapter } from '@/domain/interfaces/IProviderAdapter';
import { env } from '@/config/env';

/**
 * @fileoverview Gemini implementation of the IProviderAdapter.
 */
export class GeminiAdapter implements IProviderAdapter {
  private apiKey: string;

  constructor() {
    this.apiKey = env.GEMINI_API_KEY || '';
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async generateText(prompt: string, systemPrompt?: string): Promise<string> {
    if (!this.apiKey) throw new Error('Gemini API key is missing');
    // Actual implementation would use @google/generative-ai
    return 'Not implemented';
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async generateStructured<T>(prompt: string, schemaDescription: string, systemPrompt?: string): Promise<T> {
    if (!this.apiKey) throw new Error('Gemini API key is missing');
    // Actual implementation would use response_mime_type: 'application/json'
    return {} as unknown as T;
  }
}
