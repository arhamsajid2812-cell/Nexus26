'use client';

import { useState, useEffect } from 'react';
import { DigitalTwinState } from '@/lib/validations/domain.schema';
import { EventBus } from '@/infrastructure/event-bus';
import { DigitalTwinEventTypes } from '@/domain/events/DigitalTwinEvents';
import { DigitalTwinService } from '@/application/services/DigitalTwinService';

/**
 * @fileoverview Custom React Hook to consume Digital Twin state updates safely.
 */
export function useDigitalTwin(initialState: DigitalTwinState) {
  const [state, setState] = useState<DigitalTwinState>(initialState);

  useEffect(() => {
    // In a real client-server app, this would use WebSockets/SSE.
    // Since this is a Next.js App, and EventBus is currently server-side or shared-memory,
    // we simulate the subscription for the sake of the architecture demonstration.

    // A real implementation would expose an SSE endpoint that this hook listens to.
    const handleUpdate = () => {
      setState(DigitalTwinService.getState());
    };

    EventBus.subscribe(DigitalTwinEventTypes.CROWD_DENSITY_CHANGED, handleUpdate);
    EventBus.subscribe(DigitalTwinEventTypes.INCIDENT_CREATED, handleUpdate);

    return () => {
      // Cleanup subscriptions (EventBus interface would need an unsubscribe method)
    };
  }, []);

  return state;
}
