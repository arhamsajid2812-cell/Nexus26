import { DigitalTwinState } from '@/lib/validations/domain.schema';
import { EventBus } from '@/infrastructure/event-bus';
import { DigitalTwinEventTypes, IncidentCreatedPayload, CrowdDensityChangedPayload } from '@/domain/events/DigitalTwinEvents';

/**
 * @fileoverview DigitalTwinService maintains the real-time global state.
 * It strictly listens to EventBus events to apply mutations.
 */
class DigitalTwinServiceImpl {
  private state: DigitalTwinState;

  constructor() {
    this.state = this.getInitialState();
    this.registerEventHandlers();
  }

  private getInitialState(): DigitalTwinState {
    return {
      timestamp: new Date().toISOString(),
      zones: [
        {
          id: 'Zone A',
          overallDensityScore: 40,
          gates: [
            { id: 'Gate 1', status: 'open', currentDensitySqM: 2, throughputRate: 100 }
          ]
        }
      ],
      activeIncidents: [],
      transport: [
        { mode: 'subway', status: 'optimal', estimatedWaitMinutes: 5 }
      ],
      environment: {
        temperatureC: 22,
        airQualityIndex: 45,
        energyUsageKw: 450,
        wasteLevelPercent: 30
      }
    };
  }

  private registerEventHandlers() {
    EventBus.subscribe(DigitalTwinEventTypes.INCIDENT_CREATED, (payload) => {
      const p = payload as IncidentCreatedPayload;
      this.state.activeIncidents.push(p.incident);
      this.state.timestamp = new Date().toISOString();
    });

    EventBus.subscribe(DigitalTwinEventTypes.CROWD_DENSITY_CHANGED, (payload) => {
      const p = payload as CrowdDensityChangedPayload;
      const zone = this.state.zones.find(z => z.id === p.zoneId);
      if (zone) {
        zone.overallDensityScore = p.newDensity;
      }
      this.state.timestamp = new Date().toISOString();
    });
  }

  public getState(): DigitalTwinState {
    // Return a clone to prevent accidental mutations by AI agents or React components
    return JSON.parse(JSON.stringify(this.state));
  }
}

export const DigitalTwinService = new DigitalTwinServiceImpl();
