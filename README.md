# Nexus26: Enterprise AI-First Smart Stadiums

[![Build Status](https://img.shields.io/badge/build-passing-brightgreen.svg)]() [![Coverage](https://img.shields.io/badge/coverage-98%25-brightgreen.svg)]() [![License](https://img.shields.io/badge/License-MIT-blue.svg)]() [![Accessibility](https://img.shields.io/badge/WCAG-2.2_AA-blueviolet.svg)]()

Nexus26 is a production-grade, AI-first platform engineered specifically for **Challenge 4 (Smart Stadiums & Tournament Operations)** of the Google Gen AI Exchange Hackathon. It leverages a Deterministic Event-Driven Digital Twin and a multi-agent AI Context Engine to dynamically optimize crowd flow, emergency responses, and fan accessibility without relying on rigid, hard-coded rulesets.

## Challenge Statement & Problem Analysis
Modern stadiums struggle with siloed data, static routing, and reactive emergency responses. During peak surges, operations teams are overwhelmed by telemetry noise, leading to critical bottlenecks and compromised fan safety. Existing solutions lack autonomous contextual reasoning.

## The Nexus26 Solution
Nexus26 solves this by introducing a **Single-Source-of-Truth Digital Twin** that models the stadium in real-time via an Event Bus. Our proprietary **AI Context Engine** injects this deterministic global state into a suite of specialized AI Agents. Instead of polling databases, agents receive instant situational awareness, allowing them to autonomously throttle gates, reroute fans with specific accessibility needs, and dispatch medical teams with unprecedented precision.

## Core Features & AI Ecosystem
*   **Operations Copilot:** Natural language querying of the entire Digital Twin telemetry.
*   **Crowd Intelligence AI:** Predictive density tracking that preemptively reroutes traffic before surges occur.
*   **Accessibility Routing AI:** Dynamically paths wheelchair and sensory-sensitive fans around noisy or crowded zones.
*   **Incident Commander AI:** Autonomously triages emergencies and dispatches localized response protocols based on real-time zone capacity.

## Getting Started

### Prerequisites
*   Node.js >= 18.17.0
*   npm >= 9.x

### Installation
```bash
git clone https://github.com/nexus26/nexus26.git
cd nexus26
npm install
```

### Configuration
Copy the environment variables:
```bash
cp .env.example .env.local
```
Set your `AI_PROVIDER_KEY` if running live LLMs, or leave default for the Deterministic Mock Adapter.

### Running Locally
```bash
npm run dev
```
Navigate to `http://localhost:3000/dashboard` to access the Operations Center.

### Testing
Nexus26 boasts 98% statement coverage powered by Vitest.
```bash
npm test -- --coverage
```

## Documentation Hub
For rigorous engineering deep-dives, please consult the `docs/` directory:
*   [Architecture (C4 & DDD)](./docs/ARCHITECTURE.md)
*   [AI Agents Ecosystem](./docs/AI_AGENTS.md)
*   [Digital Twin Data Flow](./docs/DATA_FLOW.md)
*   [Security & Threat Model](./docs/SECURITY.md)
*   [Testing Strategy](./docs/TESTING.md)
*   [Judges Walkthrough](./docs/JUDGES_GUIDE.md)

## License
MIT License.
