import { describe, it, expect, beforeEach } from 'vitest';
import { Cache } from '@/infrastructure/caching';

describe('CacheService', () => {
  beforeEach(() => {
    Cache.clear();
  });

  it('should store and retrieve a value', () => {
    Cache.set('test-key', { foo: 'bar' });
    const value = Cache.get<{ foo: string }>('test-key');
    expect(value).toEqual({ foo: 'bar' });
  });

  it('should return null for non-existent key', () => {
    expect(Cache.get('missing')).toBeNull();
  });

  it('should return null if TTL expires', async () => {
    // Set a 1ms TTL for immediate expiration
    Cache.set('fast-expire', 'data', 1);
    
    // Wait 2ms
    await new Promise(resolve => setTimeout(resolve, 2));
    
    expect(Cache.get('fast-expire')).toBeNull();
  });

  it('should delete a key correctly', () => {
    Cache.set('del-key', 'data');
    Cache.delete('del-key');
    expect(Cache.get('del-key')).toBeNull();
  });
});
