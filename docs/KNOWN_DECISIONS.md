# Known Architectural Decisions (ADRs)

## ADR 1: Event-Driven Digital Twin over REST
**Context:** Stadiums generate massive telemetry noise. Polling a REST API for 50,000 fan locations creates crushing bottlenecks.
**Decision:** We implemented an asynchronous `EventBus` that streams payloads (`CROWD_DENSITY_CHANGED`).
**Consequences:** The UI and AI Agents decouple entirely from the database. Performance scales infinitely.

## ADR 2: Zod Schemas as AI Firewalls
**Context:** LLMs hallucinate output structures.
**Decision:** All AI Agents extend `BaseAgent`, forcing LLM output through a strict `z.infer` schema check.
**Consequences:** Guarantees 100% predictable application state. If an LLM breaks the schema, a deterministic fallback is engaged.

## ADR 3: React Server Components (RSC) Default
**Context:** Large dashboards send too much JS to the browser.
**Decision:** Defaulted to RSCs in Next.js 15.
**Consequences:** Massive boost in First Contentful Paint. Client boundaries (`'use client'`) are strictly limited to interactive leaves (Modals, Buttons).
