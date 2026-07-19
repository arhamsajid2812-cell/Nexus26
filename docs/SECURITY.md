# Security & Threat Model

Nexus26 is engineered with enterprise-grade security as a foundational pillar, specifically isolating the AI Provider from the core domain logic to prevent prompt injection and data exfiltration.

## 1. Zod Validation (The AI Firewall)
Large Language Models are inherently non-deterministic and prone to hallucination. Nexus26 mitigates this entirely by passing all LLM outputs through strict `z.infer` schemas defined in `domain.schema.ts`. If an AI Agent attempts to return a malformed payload, an insecure script, or unexpected types, the Zod parser immediately throws an exception. This exception is caught by the `BaseAgent`, which instantly degrades the execution to a hard-coded deterministic fallback and lowers the `confidenceScore` to `SYSTEM_FAILURE`.

## 2. Environment Variables & Secrets
All API keys (e.g., `AI_PROVIDER_KEY`) are isolated to the Node.js Server layer. Because Nexus26 utilizes React Server Components (RSC) and Next.js Server Actions, these secrets never leak to the client bundle. The client UI is purely a dumb renderer of serialized JSON.

## 3. Provider Isolation
The `IProviderAdapter` ensures that Nexus26 is entirely decoupled from the underlying LLM (e.g., Gemini). This architectural boundary means that if a specific provider suffers a vulnerability, Nexus26 can hot-swap to the `DeterministicMockAdapter` instantly without modifying a single line of domain business logic.
