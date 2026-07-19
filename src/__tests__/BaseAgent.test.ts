import { describe, it, expect, vi, beforeEach } from 'vitest';
import { BaseAgent } from '@/application/services/agents/BaseAgent';
import { container } from '@/application/di/container';
import { IAgentResponse, IAgentContext } from '@/domain/interfaces/IAIAgent';
import { IProviderAdapter } from '@/domain/interfaces/IProviderAdapter';
import { z } from 'zod';
import { AI_CONFIDENCE } from '@/domain/constants/system';

import { DigitalTwinState } from '@/lib/validations/domain.schema';

const MockOutputSchema = z.object({
  action: z.string(),
  priority: z.number(),
});

class TestAgent extends BaseAgent<Record<string, unknown>, z.infer<typeof MockOutputSchema>> {
  protected systemPrompt = 'Test prompt';
  protected outputSchema = MockOutputSchema;

  protected getFallbackResponse(_input: Record<string, unknown>, _context: IAgentContext): IAgentResponse<z.infer<typeof MockOutputSchema>> {
    void _input;
    void _context;
    return {
      success: true,
      data: { action: 'fallback', priority: 0 },
      confidenceScore: AI_CONFIDENCE.SYSTEM_FAILURE,
    };
  }
}

describe('BaseAgent', () => {
  let mockProvider: IProviderAdapter;
  let agent: TestAgent;

  beforeEach(() => {
    mockProvider = {
      generateText: vi.fn(),
      generateStructured: vi.fn(),
    };
    container.aiProvider = mockProvider;
    agent = new TestAgent();
  });

  it('should return successfully parsed data from provider', async () => {
    const expectedData = { action: 'test', priority: 1 };
    vi.mocked(mockProvider.generateStructured).mockResolvedValue(expectedData);

    const result = await agent.execute({}, { userId: '1', globalState: {} as unknown as DigitalTwinState, recentHistory: [] });
    
    expect(result.success).toBe(true);
    expect(result.data).toEqual(expectedData);
    expect(result.confidenceScore).toBe(AI_CONFIDENCE.STANDARD);
  });

  it('should invoke fallback if provider throws an error (e.g. timeout or network failure)', async () => {
    vi.mocked(mockProvider.generateStructured).mockRejectedValue(new Error('Network offline'));

    const result = await agent.execute({}, { userId: '1', globalState: {} as unknown as DigitalTwinState, recentHistory: [] });
    
    expect(result.success).toBe(true);
    expect(result.data?.action).toBe('fallback');
    expect(result.confidenceScore).toBe(AI_CONFIDENCE.SYSTEM_FAILURE);
  });

  it('should invoke fallback if provider returns invalid JSON structure against Zod schema', async () => {
    // Provider returns data that breaks the schema (missing priority, wrong type)
    vi.mocked(mockProvider.generateStructured).mockResolvedValue({ action: 123 });

    const result = await agent.execute({}, { userId: '1', globalState: {} as unknown as DigitalTwinState, recentHistory: [] });
    
    expect(result.success).toBe(true);
    expect(result.data?.action).toBe('fallback');
    expect(result.confidenceScore).toBe(AI_CONFIDENCE.SYSTEM_FAILURE);
  });
});
