# React Navigation Starter Setup

This starter uses React Navigation with:

- Native Stack (`@react-navigation/native-stack`)
- Bottom Tabs (`@react-navigation/bottom-tabs`)

## Installed Packages

```bash
pnpm add @react-navigation/native @react-navigation/native-stack @react-navigation/bottom-tabs
```

Already-present peer/native deps in this starter:

- `react-native-screens`
- `react-native-safe-area-context`
- `react-native-gesture-handler`
- `react-native-reanimated`

## File Map

- `src/app/navigation/app-navigation.tsx`: `NavigationContainer` root
- `src/app/navigation/root-stack-navigator.tsx`: stack-level flow
- `src/app/navigation/main-tab-navigator.tsx`: app tabs
- `src/app/navigation/navigation-types.ts`: route types
- `src/features/*/screens/*`: screen modules

## Starter Patterns Included

### 1) Default stack + tabs

- Root stack has `main-tabs` and `settings`.
- Tabs contain `home`, `dashboard`, and `notifications`.

### 2) Modal-ready screen

In `root-stack-navigator.tsx`, uncomment:

```tsx
// presentation: 'modal',
```

### 3) Auth-flow starter

A commented auth-flow skeleton is included in `root-stack-navigator.tsx`.

### 4) Deep-linking starter

A commented `linking` config skeleton is included in `app-navigation.tsx`.

## Android Note

Per React Navigation guidance, this starter sets:

```xml
android:enableOnBackInvokedCallback="false"
```

in `android/app/src/main/AndroidManifest.xml` to avoid predictive-back issues.

## References

- Getting started: https://reactnavigation.org/docs/getting-started/
- Native stack: https://reactnavigation.org/docs/native-stack-navigator/
- Bottom tabs: https://reactnavigation.org/docs/bottom-tab-navigator/
- Navigation container: https://reactnavigation.org/docs/navigation-container/
- Auth flow: https://reactnavigation.org/docs/auth-flow/
- Modal presentation: https://reactnavigation.org/docs/modal/
- TypeScript: https://reactnavigation.org/docs/typescript/
