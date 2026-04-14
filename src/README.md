# Source Structure

This directory follows the architecture blueprint in `plan/docs/ARCHITECTURE_STARTER.md`.

- `app/`: App entry, providers, and routing shell.
- `core/`: Config, API, auth, security, storage, analytics.
- `features/`: Domain feature modules (wallet, savings, loans, marketplace, dashboard, notifications, assistant).
- `shared/`: Reusable UI, hooks, utils, types, constants.
- `assets/`: Images, icons, fonts, and illustrations.
- `tests/`: Unit, integration, and E2E test suites.

Naming convention:

- Prefer kebab-case file names, for example: `app-root.tsx`, `app-providers.tsx`, `home-screen.tsx`.
