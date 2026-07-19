# API References

Nexus26 operates primarily via **Next.js Server Actions** rather than traditional REST endpoints, minimizing client-side javascript and abstracting network serialization.

## AI Copilot Action
`src/application/actions/ai.actions.ts`

```typescript
async function executeCopilotQuery(prompt: string, contextOverride?: Partial<IAgentContext>): Promise<IAgentResponse>
```
Executes the `OperationsCopilot` agent. The `ContextEngine` automatically hydrates the payload with the live Digital Twin state.

## Digital Twin Service
`src/application/services/DigitalTwinService.ts`

```typescript
getState(): DigitalTwinState
```
Returns a deep clone of the current Digital Twin aggregate. Should be used by the `ContextEngine` and React Hooks. Do not mutate the result.
