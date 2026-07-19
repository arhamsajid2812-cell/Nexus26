import { describe, it, expect, vi } from 'vitest';
import { ContextEngine } from '@/infrastructure/context-engine';
import { DigitalTwinService } from '@/application/services/DigitalTwinService';
import { SYSTEM_USER_ID } from '@/domain/constants/system';

describe('ContextEngine', () => {
  it('should assemble global state from DigitalTwinService', () => {
    const mockState = {
      timestamp: '2026-07-04T12:00:00.000Z',
      zones: [],
      activeIncidents: [],
      transport: [],
      environment: { temperatureC: 25, airQualityIndex: 10, energyUsageKw: 100, wasteLevelPercent: 5 }
    };
    
    vi.spyOn(DigitalTwinService, 'getState').mockReturnValue(mockState);

    const context = ContextEngine.buildContext(SYSTEM_USER_ID);
    
    expect(context.userId).toBe(SYSTEM_USER_ID);
    expect(context.globalState).toEqual(mockState);
    expect(context.recentHistory).toEqual([]);
  });
});
