# Accessibility (A11y) Strategy

Nexus26 targets strictly **WCAG 2.2 AA** compliance. Accessibility is not treated as an afterthought; it is integrated into both the UI Design System and the AI Routing Logic.

## UI Design System
*   **Semantic HTML:** Strict adherence to `<nav>`, `<main>`, `<article>`, and `<dialog>` tags.
*   **Keyboard Navigation:** All interactive elements (`Button`, `Modal`) maintain explicit `:focus-visible` styling and trap focus appropriately during modal overlays.
*   **Color Contrast:** The CSS Variables define a palette that inherently passes the 4.5:1 contrast ratio.

## AI Routing Logic
Accessibility is embedded directly into the Domain Schema (`AccessibilityProfileSchema`). The Digital Twin tracks whether fans require wheelchair access or quiet zones. When the `NavigationAgent` executes, it ingests this profile and autonomously omits routes containing broken elevators or high-decibel zones, proving that AI can actively solve physical accessibility challenges in real-time.
