# Data Flow

Nexus26 enforces a strict **Unidirectional Data Flow** heavily inspired by Redux and CQRS, but optimized for AI inference.

1.  **Telemetry Source:** Stadium IoT sensors (or the `Simulator.ts` module) detect changes.
2.  **Event Bus:** Telemetry is wrapped in a strongly typed Event (e.g., `CROWD_DENSITY_CHANGED`) and published.
3.  **Mutation:** `DigitalTwinService` receives the event and mutates its internal aggregate state.
4.  **Context Assembly:** The Next.js RSC UI invokes a Server Action, which calls `ContextEngine.buildContext()`.
5.  **Inference:** The AI Agent receives the deterministic state, generates an instruction, passes Zod validation, and returns it to the UI.
