/**
 * @fileoverview Simple in-memory cache for deterministic testing or simple deduping.
 */
import { DEFAULT_CACHE_TTL_MS } from '@/domain/constants/system';

class CacheService {
  private cache = new Map<string, { value: unknown; expiresAt: number }>();

  set(key: string, value: unknown, ttlMs: number = DEFAULT_CACHE_TTL_MS): void {
    this.cache.set(key, { value, expiresAt: Date.now() + ttlMs });
  }

  get<T>(key: string): T | null {
    const item = this.cache.get(key);
    if (!item) return null;
    if (Date.now() > item.expiresAt) {
      this.cache.delete(key);
      return null;
    }
    return item.value as T;
  }

  delete(key: string): void {
    this.cache.delete(key);
  }

  clear(): void {
    this.cache.clear();
  }
}

export const Cache = new CacheService();
