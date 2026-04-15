---
name: react-clean-components
description: Improve React component quality using official react.dev guidance. Use when reviewing or refactoring React components/hooks, especially when there are concerns about useEffect misuse, impure rendering, redundant state, unnecessary re-renders, state synchronization bugs, or unclear component responsibilities in .tsx/.ts/.jsx/.js files.
---

# React Clean Components

## Overview

Use this skill to review and refactor React components toward clean, predictable patterns based on official React docs. Prioritize pure rendering, minimal state, and effects only for external synchronization.

## Source Policy

- Use official React documentation as the primary source of truth:
  - `react.dev/learn/*`
  - `react.dev/reference/react/*`
  - `react.dev/blog/*`
- Use reputable secondary sources only when official docs do not fully cover a practical edge case.
- Label secondary guidance as interpretation, not core React rule.
- Do not rely on anonymous snippets, SEO content farms, or uncited social posts.

## Tool-Choice Matrix

Choose the mechanism by intent:

- Render-time derivation from props/state: compute during render.
- User-driven updates: event handlers.
- Complex local transitions: `useReducer`.
- Mutable non-visual value (no re-render needed): `useRef`.
- Shared read/write state across subtree: Context (optionally reducer + context).
- Synchronization with external systems: `useEffect` (with setup/cleanup symmetry).
- Expensive pure calculations: `useMemo` only when profiling indicates value.
- Stable callback identity for child optimization: `useCallback` only when needed.

## Quick Start

1. Read `references/react-official-best-practices.md`.
2. Inspect the target component and list:
`render responsibilities`, `state variables`, `effects`, `event handlers`.
3. Apply the workflow below.
4. Produce a concise patch and rationale.

## Workflow

### 1) Keep Render Pure

- Remove side effects from render.
- Keep calculations in render when they derive from props/state.
- Move user-triggered mutations into event handlers.

### 2) Minimize and Normalize State

- Remove redundant state derived from existing state/props.
- Avoid contradictory state by modeling finite status values.
- Group state that changes together; split unrelated state.
- Prefer flat structures for easier updates.

### 3) Use Effects as Escape Hatches Only

Run this decision check for every `useEffect`:
- Is this syncing with an external system (API connection, timer, subscription, browser/native API, third-party imperative library)?
- If `no`, remove the effect and move logic to render/event/reducer.
- If `yes`, keep it and ensure setup/cleanup symmetry.
- Keep dependencies complete and stable; extract non-reactive logic out of effects.

### 4) Stabilize Component APIs

- Keep props and hooks intent-focused.
- Extract custom hooks only when logic is reused or meaningfully isolated.
- Avoid over-abstraction for one-off logic.

### 5) Verify and Report

- Run lint and typecheck after refactor.
- Summarize `what changed`, `which effects were removed/kept and why`, and `residual tradeoffs`.

## Review Output Template

Use this exact order:

1. Findings
2. Refactor Plan
3. Patch Summary
4. Validation
5. Residual Risks

## Effect Triage Heuristics

- Keep effect for `external synchronization`, `subscribe/unsubscribe`, and imperative API control outside React.
- Remove or rewrite effect when it only `derives state`, `transforms render data`, `mirrors state`, or handles logic better suited to event handlers.

## References

- Official guidance is summarized in `references/react-official-best-practices.md`.
- Use that file as the source of truth for rationale in refactor decisions.
