# Fintech RN Starter — Implementation Guide (RN 0.81)

This guide is a step-by-step implementation checklist aligned to the architecture doc and `compatibility.json`.
All setup steps reference official documentation for each library.

---

## 0) Baseline & Prerequisites (Verified)

**React Native baseline**
- React Native apps may target iOS **15.1+** and Android **7.0 (API 24)+**.  
  Reference: https://github.com/facebook/react-native (README → Requirements)

**React Native 0.81 build requirements**
- Node **20.19.4+**
- Xcode **16.1+**

Reference: https://reactnative.dev/blog/2025/08/12/react-native-0.81

---

## 1) Create the RN CLI project

Follow the official React Native “Getting Started” guide for RN CLI.  
Reference: https://reactnative.dev/docs/getting-started

---

## 2) Package Manager (pnpm)

- Use pnpm with `node-linker=hoisted` for Metro stability.
- Keep versions pinned via `compatibility.json` and `scripts/compat-check.js`.

---

## 3) Core UI System: HeroUI Native + Uniwind

### HeroUI Native (Core UI)
Install HeroUI Native and its required peer dependencies **exactly** as documented:  
Reference: https://v3.heroui.com/docs/native/getting-started/quick-start

> Note: HeroUI’s quick start pins `react-native-screens@^4.16.0`, but RN 0.81 **requires `react-native-screens >= 4.19.0`** for Fabric. See the override below.

### Uniwind (Tailwind runtime for RN)
- Uniwind docs: https://docs.uniwind.dev/
- If using **Uniwind Pro**, follow the Pro installation steps: https://docs.uniwind.dev/pro/installation

---

## 4) Navigation & Screen Infrastructure

### React Navigation
- Install `@react-navigation/native` and dependencies (`react-native-screens`, `react-native-safe-area-context`) per official docs.  
Reference: https://reactnavigation.org/docs/getting-started/

### react-native-screens (RN 0.81 Fabric requirement)
- RN 0.81 requires **react-native-screens >= 4.19.0** for Fabric.  
Reference: https://github.com/software-mansion/react-native-screens (README → Supported React Native version)

### react-native-gesture-handler
- Supports the latest 3 RN minor releases; setup per docs.  
Reference: https://docs.swmansion.com/react-native-gesture-handler/docs/fundamentals/installation

### react-native-safe-area-context
- Use this instead of deprecated RN `SafeAreaView`.  
Reference: https://reactnative.dev/docs/safeareaview  
Library: https://github.com/appandflow/react-native-safe-area-context

---

## 5) Animation & Bottom Sheets

### Reanimated + Worklets
- Reanimated 4 requires New Architecture and **separate `react-native-worklets`** install, plus the Babel plugin.  
Reference: https://docs.swmansion.com/react-native-reanimated/docs/fundamentals/getting-started

### @gorhom/bottom-sheet
- Follow official docs (v5 uses Reanimated v3+).  
Reference: https://gorhom.dev/react-native-bottom-sheet

---

## 6) Storage & Security

### MMKV (encrypted local storage)
- Requires RN 0.74+ and **New Architecture**.  
Reference: https://github.com/mrousavy/react-native-mmkv (README → Limitations)

### Keychain/Keystore
- iOS 9+, Android API 23+ supported.  
Reference: https://oblador.github.io/react-native-keychain/docs/

### Biometrics
- RN >= 0.60; iOS 10+; Android compileSdk 29+ requirement.  
Reference: https://github.com/SelfLender/react-native-biometrics (README)

---

## 7) Device & Permissions

### Device Info
- v7 requires iOS 10 minimum.  
Reference: https://github.com/react-native-device-info/react-native-device-info (README)

### Permissions
- Follows RN release support policy; iOS requires Podfile `setup_permissions` config.  
Reference: https://github.com/zoontek/react-native-permissions (README)

---

## 8) Notifications & Firebase

### Notifee
- Supports RN 0.60+, iOS 10+, Android API 20+.  
Reference: https://notifee.app/react-native/docs/environment-support

### React Native Firebase
- Follow official RN CLI install steps and iOS `use_frameworks! :linkage => :static`.  
Reference: https://rnfirebase.io/

---

## 9) Observability

### Sentry
- Use the official wizard for RN setup.  
Reference: https://docs.sentry.dev/platforms/react-native/

---

## 10) Data Fetching & State

### TanStack Query
- Install via npm/pnpm; React Native supported.  
Reference: https://tanstack.com/query/latest/docs/framework/react/installation

### Zustand
- Install via npm/pnpm; official README includes setup examples.  
Reference: https://github.com/pmndrs/zustand (README)

---

## 11) Forms & Validation

### React Hook Form
- Install with npm/pnpm.  
Reference: https://github.com/react-hook-form/react-hook-form (README)

### Zod
- Install via npm; requires TS strict mode.  
Reference: https://zod.dev/?id=installation

---

## 12) Networking

### Axios
- Install via npm/pnpm; standard HTTP client.  
Reference: https://axios-http.com/docs/intro

---

## 13) Internationalization

### i18next + react-i18next
- Install both packages; follow official getting started docs.  
References:
- https://www.i18next.com/overview/getting-started
- https://react.i18next.com/getting-started

---

## 14) Source Code Structure (Scalable Baseline)

Use a feature-oriented layout from the beginning to keep growth manageable:

- `src/app/`: app entry, providers, and routing shell.
- `src/core/`: config, api, auth, security, storage, analytics.
- `src/features/<feature-name>/`: feature-specific screens, components, hooks, api, and state.
- `src/shared/`: cross-feature `ui`, `hooks`, `utils`, `types`, and `constants`.
- `src/assets/`: images, icons, fonts, and illustrations.
- `src/tests/`: unit, integration, and e2e tests.

Entry file strategy:

- Keep root `App.tsx` as a thin bridge for RN CLI compatibility.
- Put app implementation logic in `src/app/app-root.tsx`.

Naming convention:

- Prefer kebab-case filenames across source modules, for example `app-providers.tsx`, `app-router.tsx`, and `home-screen.tsx`.

This reduces coupling and keeps feature work isolated as the codebase grows.

---

# Implementation Order Checklist

1. Scaffold RN 0.81 app (RN CLI)
2. Configure pnpm + `node-linker=hoisted`
3. Add HeroUI Native + peer deps
4. Apply `react-native-screens >= 4.19.0` override
5. Add Reanimated + Worklets + Babel plugin
6. Add Uniwind
7. Add navigation (React Navigation + deps)
8. Add storage & security (MMKV + Keychain + Biometrics)
9. Add device & permissions
10. Add notifications + Firebase + Notifee
11. Add Sentry
12. Add data fetching + state
13. Add forms + validation
14. Add i18n
15. Enforce scalable `src/` folder structure
16. Run pods + rebuild
17. Run compatibility check script (`compat:check`)

---

# Notes

- Always keep dependency versions aligned with `compatibility.json`.
- If any library requires setup changes beyond autolinking, follow the official docs referenced above.
