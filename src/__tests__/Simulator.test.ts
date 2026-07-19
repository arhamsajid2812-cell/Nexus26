import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { Simulator } from '@/infrastructure/simulation/Simulator';
import { EventBus } from '@/infrastructure/event-bus';
import { DigitalTwinEventTypes } from '@/domain/events/DigitalTwinEvents';

describe('DigitalTwinSimulator', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.spyOn(EventBus, 'publish');
  });

  afterEach(() => {
    Simulator.stop();
    vi.clearAllTimers();
    vi.restoreAllMocks();
  });

  it('should generate CROWD_DENSITY_CHANGED events deterministically every tick', () => {
    Simulator.start();
    
    // Advance timer by 5 seconds (1 tick)
    vi.advanceTimersByTime(5000);
    
    expect(EventBus.publish).toHaveBeenCalledWith(
      DigitalTwinEventTypes.CROWD_DENSITY_CHANGED,
      expect.objectContaining({ zoneId: 'Zone A' })
    );
  });

  it('should generate INCIDENT_CREATED precisely on tick 10', () => {
    Simulator.start();
    
    // Advance timer by 9 ticks (45 seconds)
    vi.advanceTimersByTime(45000);
    expect(EventBus.publish).not.toHaveBeenCalledWith(DigitalTwinEventTypes.INCIDENT_CREATED, expect.anything());

    // Advance 1 more tick to reach tick 10
    vi.advanceTimersByTime(5000);
    expect(EventBus.publish).toHaveBeenCalledWith(
      DigitalTwinEventTypes.INCIDENT_CREATED,
      expect.objectContaining({ incident: expect.objectContaining({ id: 'SIM-INC-1' }) })
    );
  });
});
