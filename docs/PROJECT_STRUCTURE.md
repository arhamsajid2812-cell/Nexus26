# Project Structure

```text
nexus26/
├── docs/                        # Comprehensive Architecture & Engineering Wiki
├── src/
│   ├── app/                     # Next.js 15 App Router (RSCs, Layouts, Pages)
│   ├── application/             # Application Layer (Services, DI, Actions, Hooks)
│   ├── components/              # UI Design System (Strictly Presentation)
│   ├── domain/                  # Core Domain (Entities, Interfaces, Events)
│   ├── infrastructure/          # External I/O (AI Providers, EventBus, Cache, Simulation)
│   └── lib/                     # Utilities (Zod Schemas)
├── tests/                       # Vitest Test Harness
├── vitest.config.ts             # Testing Configuration
├── eslint.config.mjs            # Strict Linting Rules
└── package.json                 # Dependencies & Scripts
```

## Guiding Principles
*   `src/app` may ONLY import from `src/components`, `src/application/hooks`, and `src/application/actions`.
*   `src/domain` may NEVER import from any other directory. It is the center of the universe.
*   `src/infrastructure` implements `src/domain/interfaces`.
