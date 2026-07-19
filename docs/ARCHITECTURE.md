# Architectural Blueprint

Nexus26 is built on a strict **Domain-Driven Design (DDD)** combined with **Clean Architecture**. The repository strictly separates business rules from framework implementations (Next.js 15), ensuring the AI ecosystem remains agnostic, highly testable, and deeply scalable.

## The Clean Architecture Layers

1.  **Domain (`src/domain`)**: The absolute core. Contains pure TypeScript interfaces (`IAIAgent`), strictly enforced Zod schemas (`domain.schema.ts`), and Domain Events. ZERO framework dependencies.
2.  **Application (`src/application`)**: The orchestrator. Contains the `DigitalTwinService` state machine, the `container.ts` Dependency Injector, and the AI Server Actions.
3.  **Infrastructure (`src/infrastructure`)**: The I/O layer. Contains the `EventBus`, the `ContextEngine`, and the `DeterministicMockAdapter`.
4.  **Presentation (`src/app` & `src/components`)**: React Server Components and strictly typed Client components. Absolutely no business logic lives here.

## C4 Context Model

```mermaid
graph TD
    User[Operations Manager] --> UI[Next.js RSC UI]
    UI -- "Server Actions" --> App[Application Layer]
    App -- "Pub/Sub" --> EB[Event Bus]
    EB -- "Mutates" --> DT[Digital Twin Service]
    App -- "Invokes" --> CE[Context Engine]
    CE -- "Fetches State" --> DT
    CE -- "Injects Payload" --> Agents[AI Agent Ecosystem]
    Agents -- "Inferences" --> LLM[External LLM Provider]
```

## The Event-Driven Digital Twin
The Digital Twin represents the single source of truth for the stadium. Unlike traditional CRUD apps, Nexus26's state is mutated exclusively via the `EventBus`. When a `CROWD_DENSITY_CHANGED` event fires, the `DigitalTwinService` updates its internal clone. The `ContextEngine` instantaneously reads this state, meaning every AI Agent is always operating on sub-second accurate data without redundant database queries.
