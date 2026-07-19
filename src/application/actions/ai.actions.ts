'use server';

import { container } from '../di/container';
import { ContextEngine } from '@/infrastructure/context-engine';

/**
 * @fileoverview Server Action for interacting with the AI Provider securely.
 * UI components call this, completely hiding the LLM infrastructure from the client.
 */

import { SYSTEM_USER_ID } from '@/domain/constants/system';

export async function submitToAI(prompt: string) {
  try {
    const provider = container.aiProvider;
    // Build context
    const context = ContextEngine.buildContext(SYSTEM_USER_ID);
    
    // Combine context + prompt
    const enhancedPrompt = `Context: ${JSON.stringify(context.globalState)}\nUser Request: ${prompt}`;
    
    const response = await provider.generateText(enhancedPrompt);
    return { success: true, data: response };
  } catch (error) {
    console.error('AI execution failed:', error);
    return { success: false, error: 'AI processing failed.' };
  }
}
