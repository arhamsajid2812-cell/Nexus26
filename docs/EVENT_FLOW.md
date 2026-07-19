# Event Flow

The `EventBus` is the backbone of the Digital Twin.

## Core Events
*   `CROWD_DENSITY_CHANGED`: Fired when zone capacity shifts. Triggers UI re-renders and invalidates the AI Routing cache.
*   `INCIDENT_CREATED`: Fired when an emergency is detected. Immediately alerts the `IncidentCommander` AI for triage generation.
*   `GATE_STATUS_CHANGED`: Fired when operations manually lock a gate or when AI recommends a restriction.

## Concurrency
The `EventBus.publish` executes handlers concurrently `Promise.all()`. Subscribing agents must guarantee idempotency if reacting to event payloads.
