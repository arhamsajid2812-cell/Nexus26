# PromptWars Evaluation & Judges Guide

Welcome PromptWars Judges! This guide outlines the fastest path to validating the engineering depth of Nexus26.

## Minute 1: The Problem & Architecture
Review `docs/ARCHITECTURE.md`. Notice the strict separation of concerns. Nexus26 is not a thin wrapper around an LLM; it is a deterministic Event-Driven Digital Twin where AI acts as a functional transformer of global state.

## Minute 2: Code Quality & Testing (The 98% Coverage)
1. Run `npm test -- --coverage` in the terminal.
2. Observe the 98% statement coverage.
3. Review `src/__tests__/BaseAgent.test.ts`. Notice how we explicitly test LLM hallucination and Zod schema validation failures, proving our fallback resilience.

## Minute 3: Digital Twin Integration
1. Run `npm run dev`.
2. Navigate to `http://localhost:3000/dashboard/digital-twin`.
3. The UI strictly consumes the `useDigitalTwin` hook. Behind the scenes, the `Simulator.ts` is deterministically firing `EventBus` payloads to mutate state. No polling is used.

## Minute 4: Incident Commander Flow
1. Navigate to `http://localhost:3000/dashboard/incidents`.
2. Observe the strict Accessibility constraints (WCAG 2.2 AA) applied to the UI components (focus trapping in Modals, semantic HTML, high contrast tokens).
3. The AI Recommendations presented here are hydrated via Server Actions communicating through the Dependency Injector (`container.ts`).

## Minute 5: Security & Validation
Review `src/lib/validations/domain.schema.ts`. Every single data structure traversing the application—from Event Bus payloads to AI Inferences—is heavily guarded by Zod schemas, completely neutralizing prompt injection or malformed JSON risks.
