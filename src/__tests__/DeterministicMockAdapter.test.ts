import { describe, it, expect } from 'vitest';
import { DeterministicMockAdapter } from '@/infrastructure/ai/DeterministicMockAdapter';

describe('DeterministicMockAdapter', () => {
  it('should successfully return mock output wrapped correctly', async () => {
    const adapter = new DeterministicMockAdapter();
    const result = await adapter.generateStructured<{ mock: boolean }>('input', 'schema', 'system');
    
    expect(result).toEqual({});
  });

  it('should return mock text output successfully', async () => {
    const adapter = new DeterministicMockAdapter();
    const result = await adapter.generateText('input', 'system');
    
    expect(result).toBe('[MOCK_RESPONSE] Acknowledged prompt: input...');
  });
});
