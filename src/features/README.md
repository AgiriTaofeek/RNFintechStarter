# Features Layer

Each feature module owns:

- `screens/`
- `components/`
- `hooks/`
- `api/`
- `state/`

Import boundaries:

- Feature modules may import from `core/` and `shared/`.
- Feature modules should not import from other feature modules directly.
