# React Official Best Practices (Skill Reference)

Use this reference when reviewing or refactoring React components.

## Primary Sources

- Keeping Components Pure: https://react.dev/learn/keeping-components-pure
- You Might Not Need an Effect: https://react.dev/learn/you-might-not-need-an-effect
- Synchronizing with Effects: https://react.dev/learn/synchronizing-with-effects
- useEffect API Reference: https://react.dev/reference/react/useEffect
- Choosing the State Structure: https://react.dev/learn/choosing-the-state-structure
- React Blog (official updates): https://react.dev/blog

## Reputable Secondary Sources (Optional)

Use only when official docs are silent on implementation nuances, and always mark as interpretation:

- React Working Group discussions: https://github.com/reactwg
- Maintainer-authored long-form posts/talks with clear attribution

## Core Rules

- Keep rendering pure. Do not cause side effects during render. Derive values in render when possible.
- Prefer events over effects for user-driven logic. Put interaction logic in event handlers first.
- Treat effects as synchronization with external systems. Keep effects for subscriptions, timers, imperative APIs, or external connections.
- Remove effects when there is no external system.
- Avoid redundant and contradictory state. Do not store derivable values in state; model mutually exclusive states with one status field.
- Keep effect dependencies honest and minimal. Include all reactive dependencies and move non-reactive computations outside effects.

## Practical Effect Checklist

Before writing `useEffect`, ask:

1. What external system is being synchronized?
2. What should setup do?
3. What should cleanup undo?
4. Can this logic be done in render or an event handler instead?

If you cannot name an external system, avoid `useEffect`.

## Typical Refactor Moves

- Replace mirrored state with derived values.
- Replace state-sync effects with direct calculation in render.
- Move action side effects from effect to event handler.
- Keep one effect that syncs with external system boundaries only.
