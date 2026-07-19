# AI Agent Ecosystem

Nexus26 utilizes a modular, multi-agent architecture. Every agent extends the abstract `BaseAgent`, which enforces strict Zod validation on all LLM outputs and provides a deterministic fallback mechanism.

## 1. NavigationAgent
*   **Purpose:** Dynamically routes fans through the stadium based on real-time density.
*   **Inputs:** Fan Location, Target Destination.
*   **Context:** Digital Twin (Zone Densities, Gate Status).
*   **Output Schema:** `PathingSchema` (Array of node UUIDs).
*   **Fallback Strategy:** Defaults to static shortest-path if LLM timeouts.

## 2. IncidentCommanderAgent
*   **Purpose:** Triages emergencies and coordinates response teams.
*   **Inputs:** Incident Type, Severity.
*   **Context:** Digital Twin (Active Incidents, Crowd Heatmap).
*   **Output Schema:** `DispatchProtocolSchema`.
*   **Confidence Score:** High threshold required; degrades to `SYSTEM_FAILURE` manual override if uncertain.

## 3. AccessibilityCopilot
*   **Purpose:** Generates safe routing for fans with wheelchairs or sensory sensitivities.
*   **Inputs:** Accessibility Profile (e.g., requires_wheelchair, quiet_zone).
*   **Context:** Digital Twin (Elevator outages, noise levels).
*   **Output Schema:** `AccessibleRouteSchema`.
