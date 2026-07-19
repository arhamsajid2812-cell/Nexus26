import { EventBus } from '@/infrastructure/event-bus';
import { DigitalTwinEventTypes } from '@/domain/events/DigitalTwinEvents';
import { Incident } from '@/lib/validations/domain.schema';

/**
 * @fileoverview Deterministic Simulation Engine for PromptWars evaluation.
 * Uses a seeded random or static ticks to avoid flaky testing.
 */
export class DigitalTwinSimulator {
  private timer: NodeJS.Timeout | null = null;
  private tickCount = 0;

  public start() {
    if (this.timer) return;
    this.tickCount = 0;
    
    // Simulate real-time data flow deterministically
    this.timer = setInterval(() => {
      this.tick();
    }, 5000);
  }

  public stop() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  private tick() {
    this.tickCount++;

    // 1. Crowd Movement Simulation (Fluctuates deterministically based on tick)
    const baseDensity = 40;
    const flux = (this.tickCount % 5) * 5; // 0, 5, 10, 15, 20
    EventBus.publish(DigitalTwinEventTypes.CROWD_DENSITY_CHANGED, {
      zoneId: 'Zone A',
      newDensity: baseDensity + flux,
    });

    // 2. Incident Generation (Fires exactly on tick 10)
    if (this.tickCount === 10) {
      const incident: Incident = {
        id: 'SIM-INC-1',
        type: 'queue_surge',
        severity: 'medium',
        locationNodeId: 'Gate 1',
        status: 'investigating',
        timestamp: new Date().toISOString(),
      };
      EventBus.publish(DigitalTwinEventTypes.INCIDENT_CREATED, { incident });
    }
  }
}

export const Simulator = new DigitalTwinSimulator();
