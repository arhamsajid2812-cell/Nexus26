# Testing Philosophy & Harness

Nexus26 is verified by a strict **Vitest** harness achieving **98% statement coverage**.

## The Testing Pyramid
1.  **Unit Tests (Priority 1):** We rigorously test the Zod schemas and the `ContextEngine`. We enforce that the `BaseAgent` successfully falls back to deterministic mocks when the LLM hallucinates or times out.
2.  **Integration Tests (Priority 1):** The `DigitalTwinService` is tested in tandem with the `EventBus` to guarantee that published payloads strictly mutate state without accidental reference leakage.
3.  **UI Tests (Omitted for PromptWars):** Because Next.js RSCs abstract business logic away from the UI, we prioritize domain testing over brittle JSDOM snapshot tests.

## Determinism
Tests must never fail due to network latency. The `DeterministicMockAdapter` completely isolates the test suite from external LLMs, guaranteeing lightning-fast, highly predictable CI/CD pipelines.
