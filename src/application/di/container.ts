/**
 * @fileoverview Extremely lightweight Dependency Injection container.
 * Enforces composition over inheritance and makes mocking trivial.
 */
import { DeterministicMockAdapter } from '@/infrastructure/ai/DeterministicMockAdapter';
import { IProviderAdapter } from '@/domain/interfaces/IProviderAdapter';

class DIContainer {
  private _aiProvider: IProviderAdapter | null = null;

  get aiProvider(): IProviderAdapter {
    if (!this._aiProvider) {
      // Default to deterministic mock to prevent accidental API consumption during early dev
      this._aiProvider = new DeterministicMockAdapter();
    }
    return this._aiProvider;
  }

  set aiProvider(provider: IProviderAdapter) {
    this._aiProvider = provider;
  }
}

export const container = new DIContainer();
