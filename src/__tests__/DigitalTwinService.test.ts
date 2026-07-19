import { describe, it, expect } from 'vitest';
import { DigitalTwinService } from '@/application/services/DigitalTwinService';
import { EventBus } from '@/infrastructure/event-bus';
import { DigitalTwinEventTypes } from '@/domain/events/DigitalTwinEvents';
import { Incident } from '@/lib/validations/domain.schema';

describe('DigitalTwinService & EventBus Integration', () => {
  
  it('should correctly mutate state when INCIDENT_CREATED is published', async () => {
    const initialState = DigitalTwinService.getState();
    const initialIncidentsCount = initialState.activeIncidents.length;

    const mockIncident: Incident = {
      id: '123e4567-e89b-12d3-a456-426614174000',
      type: 'fire',
      severity: 'critical',
      locationNodeId: 'Zone-F',
      status: 'reported',
      timestamp: new Date().toISOString(),
    };

    await EventBus.publish(DigitalTwinEventTypes.INCIDENT_CREATED, { incident: mockIncident });

    const newState = DigitalTwinService.getState();
    expect(newState.activeIncidents.length).toBe(initialIncidentsCount + 1);
    expect(newState.activeIncidents.find(i => i.id === mockIncident.id)).toBeDefined();
  });

  it('should correctly mutate zone density when CROWD_DENSITY_CHANGED is published', async () => {
    // Note: Depends on initial state having 'Zone A'
    await EventBus.publish(DigitalTwinEventTypes.CROWD_DENSITY_CHANGED, { zoneId: 'Zone A', newDensity: 88 });

    const newState = DigitalTwinService.getState();
    const zoneA = newState.zones.find(z => z.id === 'Zone A');
    expect(zoneA?.overallDensityScore).toBe(88);
  });

  it('should prevent accidental mutation of internal state by returning cloned state', () => {
    const state1 = DigitalTwinService.getState();
    state1.transport[0].mode = 'bus'; // Mutate the clone

    const state2 = DigitalTwinService.getState();
    expect(state2.transport[0].mode).not.toBe('bus'); // Internal state should be untouched
  });
});
