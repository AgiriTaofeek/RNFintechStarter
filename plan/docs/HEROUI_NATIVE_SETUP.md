# HeroUI Native Starter Setup

This starter is pre-wired for the HeroUI Native handbook topics:

- Provider
- Portal
- Colors
- Theming
- Styling
- Animation
- Composition

## Where Things Live

- Provider config: `src/app/hero-ui-config.tsx`
- App providers: `src/app/app-providers.tsx`
- Portal scaffolding: `src/app/portal-setup.tsx`
- Theme helpers: `src/shared/theme/hero-theme.ts`
- Styling/composition wrapper example: `src/shared/ui/app-button.tsx`
- Theme tokens and CSS setup: `global.css`

## Optional Quick Toggles

### 1) Disable all HeroUI animations

In `src/app/hero-ui-config.tsx`, uncomment:

```tsx
// animation: 'disable-all',
```

### 2) Add keyboard-safe toast wrapper

In `src/app/hero-ui-config.tsx`, uncomment the `contentWrapper` block under `toast`.

### 3) Enable custom named portal hosts

In `src/app/app-providers.tsx`, uncomment:

```tsx
{/* <OptionalNamedPortalHosts /> */}
```

Then import:

```tsx
import { OptionalNamedPortalHosts } from './portal-setup';
```

### 4) Enable custom Uniwind themes

In `global.css`, uncomment the `@variant ocean-light` and `@variant ocean-dark` block.

In `metro.config.js`, uncomment:

```js
// extraThemes: ['ocean-light', 'ocean-dark'],
```

In `src/shared/theme/hero-theme.ts`, uncomment custom theme constants.
