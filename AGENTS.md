# LifePilot engineering rules

Screens render only. Every screen must have a corresponding screen-specific hook: hooks orchestrate state, navigation, services, transformations, and handlers; screens contain only presentation, styles, and hook bindings. Do not use React state/effects, navigation hooks, Zustand, AsyncStorage, services, native modules, financial calculations, or inline functional handlers in screen files.

Use strict TypeScript without `any`. Theme colours, spacing, type, shape, and animation values must come from `src/theme`. Components are reusable, typed, accessible, and theme-aware. Amounts are integer paise and are formatted by shared utilities. Keep mock records in `src/mocks`, never in screen files.

Do not add dependencies, alter native configuration, store real financial data, request financial permissions, or implement native biometric/haptic/audio modules without explicit approval. Preserve React Native New Architecture and Hermes. Before commits, run typecheck, lint, tests, and appropriate build checks. Never commit credentials, local properties, keystores, build artifacts, or node_modules.
