# Contributing to Nexus26

We enforce strict engineering standards to maintain our Clean Architecture.

## Pull Request Guidelines
1.  **Zero ESLint Warnings:** Code will not be merged if `npm run lint` fails. We do not accept `eslint-disable` unless explicitly reviewed by an architect.
2.  **100% Type Safety:** Ensure `npx tsc --noEmit` passes.
3.  **Test Coverage:** All new Domain or Infrastructure logic must be accompanied by Vitest unit/integration tests maintaining the 98% coverage boundary.
4.  **Zod Schemas:** Any change to AI prompts or data structures MUST be accompanied by an updated `z.infer` schema in `domain.schema.ts`.
