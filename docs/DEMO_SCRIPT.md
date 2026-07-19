# Nexus26 Demo Script

## Scene 1: The Baseline (Minute 0)
1. Load the Dashboard (`/dashboard`).
2. Point out the Live Telemetry and the AI Operations Copilot standing by.
3. Show the empty Incident Command board.

## Scene 2: The Crowd Surge (Minute 1)
1. Navigate to the **Crowd Intelligence** module.
2. Wait for the `Simulator` to deterministically fire the `CROWD_DENSITY_CHANGED` event on tick.
3. Watch as "Zone A" spikes to 90% density.
4. Point out the AI Recommendation button appearing instantly: *"Throttle East Concourse Ingress"*.

## Scene 3: The Emergency (Minute 2)
1. Navigate to the **Incident Command** module.
2. The `Simulator` fires `INCIDENT_CREATED` for a Medical Emergency.
3. Highlight the red critical badge.
4. Explain how the `IncidentCommander` Agent automatically consumed the Digital Twin state and isolated the zone without human intervention.

## Scene 4: The Architecture (Minute 3)
1. Show the `TEST_REPORT.md` and coverage metrics.
2. Explain how this entire flow was decoupled via `EventBus` and secured by `Zod`.
