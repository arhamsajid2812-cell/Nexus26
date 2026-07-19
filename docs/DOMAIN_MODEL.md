# Domain Model

Nexus26 relies on a meticulously typed Domain schema powered by **Zod**. This guarantees type-safety from the API layer down to the AI Agent LLM inferences.

## Core Entities

1.  **DigitalTwinState:** The root aggregate. Holds timestamps, zones, incidents, transport, and environment.
2.  **Zone / Gate:** Defines the topological map of the stadium and live throughput metrics.
3.  **Incident:** Tracks type (`medical`, `fire`, `queue_surge`), severity, location, and status.
4.  **Fan & AccessibilityProfile:** Models individual routing needs (e.g., wheelchair constraints).

See `src/lib/validations/domain.schema.ts` for the exact Zod specifications.
