# Performance Architecture

Nexus26 is built to handle extreme crowd telemetry (50,000+ fans) without blocking the main UI thread or saturating the LLM provider.

## React Server Components (RSC)
By defaulting to RSCs, Nexus26 ships zero JavaScript to the client for layout parsing. Only the dynamic modules (`useDigitalTwin` hook) are hydrated on the client, resulting in near-instant First Contentful Paint (FCP).

## Event-Driven Decoupling
Polling a database 50,000 times a second for crowd density is an anti-pattern. Nexus26 uses an asynchronous `EventBus`. The `DigitalTwinService` only mutates state when an explicit event (`CROWD_DENSITY_CHANGED`) is published. The React UI only re-renders when this mutation is finalized.

## Cache Strategies
While AI inferences are expensive, crowd routing is often identical for hundreds of fans in the same zone. Nexus26 implements a dedicated `CacheService` in the application layer. The `NavigationAgent` checks the cache for an existing, unexpired route before hitting the LLM Provider, drastically reducing latency and API costs.
