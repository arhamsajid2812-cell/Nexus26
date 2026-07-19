import { describe, it, expect, vi } from 'vitest';
import { EventBus } from '@/infrastructure/event-bus';

describe('EventBus', () => {
  it('should allow subscribing and publishing', async () => {
    const handler = vi.fn();
    EventBus.subscribe('TEST_EVENT', handler);
    
    await EventBus.publish('TEST_EVENT', { data: 123 });
    expect(handler).toHaveBeenCalledWith({ data: 123 });
  });

  it('should allow unsubscribing', async () => {
    const handler = vi.fn();
    const unsubscribe = EventBus.subscribe('TEST_EVENT_UNSUB', handler);
    
    unsubscribe(); // Unsubscribe immediately
    await EventBus.publish('TEST_EVENT_UNSUB', { data: 123 });
    
    expect(handler).not.toHaveBeenCalled();
  });

  it('should handle errors in subscribers gracefully without throwing', async () => {
    const errorHandler = vi.fn(() => { throw new Error('Subscriber error'); });
    EventBus.subscribe('ERROR_EVENT', errorHandler);
    
    // Should not throw
    await expect(EventBus.publish('ERROR_EVENT', {})).resolves.not.toThrow();
  });
});
