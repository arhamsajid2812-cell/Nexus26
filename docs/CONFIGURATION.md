# Configuration

Nexus26 is configured via `.env` variables located at the project root.

## Required Variables
*   `AI_PROVIDER_KEY`: The API key for the selected LLM provider (e.g., Gemini 1.5 Pro). If omitted, the system seamlessly degrades to the `DeterministicMockAdapter` for local testing and CI/CD.
*   `NEXT_PUBLIC_STADIUM_ID`: Used for multitenancy to partition EventBus telemetry.
*   `LOG_LEVEL`: (`info`, `warn`, `error`, `debug`). Controls telemetry verbosity.

## Architecture Flags
*   `ENABLE_SIMULATOR=true`: Enables the `DigitalTwinSimulator` to automatically fire deterministic mock events for testing PromptWars scenarios.
