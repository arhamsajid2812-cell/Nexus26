/**
 * @fileoverview Lightweight Event Bus for domain events.
 * Decouples agents and services using an observer pattern.
 */

type EventHandler<T = unknown> = (payload: T) => void | Promise<void>;

class EventBusService {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private listeners: Map<string, EventHandler<any>[]> = new Map();

  subscribe<T>(event: string, handler: EventHandler<T>): () => void {
    const handlers = this.listeners.get(event) || [];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    handlers.push(handler as any);
    this.listeners.set(event, handlers);

    // Return unsubscribe function
    return () => {
      const currentHandlers = this.listeners.get(event) || [];
      this.listeners.set(
        event,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        currentHandlers.filter((h) => h !== (handler as any))
      );
    };
  }

  async publish<T>(event: string, payload: T): Promise<void> {
    const handlers = this.listeners.get(event);
    if (!handlers || handlers.length === 0) return;

    // Execute handlers concurrently to avoid blocking
    await Promise.all(
      handlers.map(async (handler) => {
        try {
          await handler(payload);
        } catch (error) {
          console.error(`[EventBus] Error in handler for event ${event}`, error);
        }
      })
    );
  }
}

export const EventBus = new EventBusService();

// Standardize Event Names
export const DOMAIN_EVENTS = {
  INCIDENT_DETECTED: 'INCIDENT_DETECTED',
  CROWD_DENSITY_CRITICAL: 'CROWD_DENSITY_CRITICAL',
  ROUTE_RECALCULATED: 'ROUTE_RECALCULATED',
} as const;
