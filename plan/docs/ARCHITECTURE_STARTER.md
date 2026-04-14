# Fintech React Native Starter — Architecture & Delivery Blueprint

## Purpose
A React Native CLI TypeScript starter designed for fintech-grade security, performance, and reliability. The goal is to maximize shipping speed while meeting strict trust and safety expectations.

## Guiding Principles
- Security-first by default
- Transparent, auditable flows
- Minimal, composable primitives
- Explicit separation of concerns
- Documentation-first evolution

## Target Outcomes
- Fast onboarding for new apps
- Consistent security and compliance posture
- Clear, modular architecture for reuse
- Predictable CI/CD and testing

## Stack (Baseline)
- React Native CLI + TypeScript (React Native 0.81)
- Hermes enabled; New Architecture enabled (default since RN 0.76)
- REST/JSON client patterns
- pnpm package manager (node-linker=hoisted)

## Core Libraries
- Navigation: `@react-navigation/native`, `@react-navigation/native-stack`, `@react-navigation/bottom-tabs`, `react-native-screens`, `react-native-safe-area-context`, `react-native-gesture-handler`
- Data fetching: `@tanstack/react-query`
- Global state: `zustand` (UI-only state)
- Forms: `react-hook-form`, `zod`
- Storage: `react-native-mmkv` (encrypted), `react-native-keychain`
- Biometrics: `react-native-biometrics`
- Device signals: `react-native-device-info`
- Permissions: `react-native-permissions`
- Networking: `axios`, `axios-retry`, Zod runtime response validation
- Theming/UI: Uniwind (Tailwind runtime) + HeroUI Native (component library)
- UI deps: `react-native-reanimated`, `react-native-worklets`, `@gorhom/bottom-sheet`
- Icons/SVG: `react-native-svg`, `react-native-svg-transformer`
- Notifications: `@react-native-firebase/messaging`, `notifee`
- Crash/perf: `@sentry/react-native`
- i18n: `i18next`, `react-i18next`

## Architecture & Folder Structure
```txt
src/
  app/                # App entry, navigation, providers
  core/               # config, api, auth, security, storage, analytics
  features/           # wallet, savings, loans, marketplace, dashboard, notifications, assistant
  shared/             # ui, hooks, utils, types
  assets/
  tests/
```

## Core Interfaces (Stability Layer)
- `core/api` provides typed API client and retry policy
- `core/auth` encapsulates auth state, token handling, reauth rules
- `core/analytics` provides analytics interface and adapter wiring
- `core/storage` provides secure storage interface

## UI System (Default)
- Single styling system to reduce cognitive load and inconsistency
- Uniwind for utility-first styling
- HeroUI Native for accessible, production-ready components
- Required peer deps per HeroUI Native quick start: `react-native-screens`, `react-native-reanimated`, `react-native-gesture-handler`, `react-native-worklets`, `react-native-safe-area-context`, `react-native-svg`, `tailwind-variants`, `tailwind-merge`, `@gorhom/bottom-sheet`
- Theme tokens mapped to a small, auditable palette and typography scale

## Accessibility (No Third-Party Hooks)
- Implement accessibility with native props and platform guidelines
- Standardize `shared/ui` wrappers for focus, roles, labels, and hints
- Add automated accessibility checks in component tests

## Accessibility Implementation Guide
- All interactive elements must have `accessibilityRole` and `accessibilityLabel`
- Use `accessibilityHint` when action outcome is not obvious
- Ensure minimum 44pt touch targets
- Avoid nested touchables; prefer a single press target
- Provide focus order for form flows and dialogs
- Verify with VoiceOver (iOS) and TalkBack (Android) on low-end devices

## Security Baseline
- Encrypted storage for user data and tokens
- Keychain-backed secrets handling
- Biometric re-auth for sensitive actions
- Screenshot protection toggles for sensitive screens
- Root/jailbreak detection with graceful fallback
- TLS pinning ready (documented integration)
- Local audit log structure for events
- iOS: App Transport Security (ATS) enforced; exceptions documented and rare
- Android: Network Security Config with certificate pinning, backup pins, and expiry
- Android: Use hardware-backed Keystore when available; verify with key attestation for high-risk actions
- Android: Play Integrity API for device/app integrity checks on sensitive operations
- Release integrity: Play App Signing and automatic protection enabled in Play Console

## Performance & Reliability
- React Query cache policy tuned for finance
- Network timeouts and retry backoff aligned with transaction safety
- Global error boundary and safe navigation failures
- Hermes and release optimization flags (R8/Proguard)
- JS bundle size budgets and route-level lazy loading
- Prefer lightweight UI patterns over heavy animation frameworks
- Optimize list rendering for low-memory devices

## Observability & Analytics
- Sentry for crash and performance
- Analytics interface with optional Firebase adapter
- Structured logging with environment-based verbosity

## Low-End Device & Legacy OS Support
- Minimum OS targets: Android 9 (API 28) and iOS 15.1+
- Pick React Native version that supports these minimums
- Keep startup fast: defer non-critical SDK initialization until after first render
- Memory budgets: avoid large in-memory arrays; paginate and stream where possible
- Images: compress assets, use proper sizing, and avoid oversized PNGs
- Lists: use virtualization and windowing; avoid heavy item render trees
- Offline-first for critical views with stale data indicators
- Background/foreground transitions tested on low RAM devices
- Accessibility and large-text support without layout breakage

## Supply Chain & Build Integrity
- Target SLSA maturity for build provenance and artifact integrity
- Generate SBOMs in CycloneDX format during CI
- Use GitHub Actions OIDC for short-lived deployment credentials

## Environment Setup
- Node LTS, pnpm, Watchman, Xcode (macOS), Android Studio
- iOS: CocoaPods, Ruby + Bundler for Fastlane
- Android: JDK 17, Android SDK + NDK
- Local `.env` for non-secret configuration; secrets injected via CI

## Configuration & Secrets
- Central `core/config` with typed, validated runtime config
- Environment split: `dev`, `staging`, `prod`
- Never store API keys or secrets in repo
- Use Keychain/Keystore for sensitive tokens at rest
- Feature flags via remote config (documented interface)

## API & Networking Conventions
- Typed API client with request/response validation (Zod)
- Idempotency keys for financial write operations
- Standard error envelope parsing and user-friendly mapping
- Retry policy with exponential backoff and circuit breaking for critical flows

## Data & Caching Policy
- React Query defaults tuned for fintech:
  - Short stale times for balances and transactions
  - Background refresh on app focus
  - Manual refetch on sensitive flows (send money, repay loan)
- Persisted cache only for low-risk data
- Clear cache on logout and account switch

## Feature Module Guidelines
- Each feature owns its screens, hooks, API calls, and local state
- No cross-feature imports except through shared/core
- Business rules in feature layer, not UI components

## Accessibility & UX Standards
- Minimum 44pt touch targets
- Dynamic text sizing and contrast checks
- Haptic feedback for critical confirmations
- Clear, actionable error states with recovery paths

## CI/CD & Release
- GitHub Actions:
  - `ci.yml` for lint, typecheck, unit tests
  - `android.yml` build and unit tests
  - `ios.yml` build and unit tests
  - `release.yml` manual dispatch
- Fastlane lanes:
  - `test` for unit and integration checks
  - `beta` for internal testing distribution
  - `release` for production releases
- Code signing via `fastlane match` and CI secrets

## Testing Strategy
- Unit tests for core logic
- Integration tests for API and storage layers
- Maestro E2E tests for critical journeys
- Snapshot tests optional for UI primitives
- Smoke tests on low-end Android and older iOS simulators/devices

## Compatibility Matrix (RN 0.81 / iOS 15.1+ / Android 9+)
- React Native 0.81 baseline supports iOS 15.1+ and Android API 24+; Android 9+ is above the baseline.
- HeroUI Native requires specific peer dependency versions (see HeroUI Native quick start) and Tailwind runtime setup (Uniwind).
- `react-native-mmkv` v3 requires New Architecture (default in RN 0.81).
- `react-native-gesture-handler`, `react-native-safe-area-context`, `react-native-svg` should match HeroUI Native recommended versions.
- `react-native-screens` must be **>= 4.19.0** for RN 0.81 (Fabric), which overrides HeroUI quick start pin.
- `react-native-keychain`: iOS 9+; Android API 16+ (Keystore on API 23+).
- `react-native-biometrics`: RN >= 0.60; iOS 10+.
- `react-native-permissions`: follows RN release policy (latest and two previous), so RN 0.81 is supported.
- `react-native-device-info`: v7 requires iOS 10+.
- `@notifee/react-native`: RN 0.60+, Android API 20+, iOS 10+.
- `@sentry/react-native`: RN >= 0.65.
- `@react-native-firebase/app` + `@react-native-firebase/messaging`: requires `use_frameworks! :linkage => :static` and has Flipper incompatibility; Firebase iOS SDK v12 requires iOS 15.0+, so iOS 15.1+ is compatible.

## Version Pinning (RN 0.81 Baseline)
- Pin **React Native** to `0.81.x` and **React** to match the RN 0.81 template.
- Pin **HeroUI Native** to a specific alpha version and follow its peer dependency versions exactly.
- Pin **Uniwind** to a specific version and keep Tailwind tooling consistent.
- Pin **MMKV** to `3.x` (New Architecture required).
- Pin **react-native-screens**, **reanimated**, **gesture-handler**, **worklets**, **safe-area-context**, **svg**, **tailwind-variants**, **tailwind-merge**, and **@gorhom/bottom-sheet** to HeroUI Native recommended versions.
- All native deps are pinned to exact versions; upgrades require compatibility checks and smoke tests on low-end devices.

## Must-Test Areas (RN 0.81)
- `@gorhom/bottom-sheet` + Reanimated v4 on low-end Android and iOS 15.1 devices
- `@react-native-firebase/*` with `use_frameworks!` and Fabric
- `react-native-biometrics` flows on both platforms

## Compatibility Gate (CI)
- Add a `compatibility.json` file that declares allowed version ranges for each native library.
- Add a `yarn compat:check` script that fails CI when `package.json` versions drift outside the allowed ranges.
- Block merge if:
  - RN version changes without updating the compatibility matrix
  - Any native dependency is upgraded without updating tests and notes

## Dev Workflow
- `pnpm lint`, `pnpm typecheck`, `pnpm test` before pushing
- Pre-commit hooks enforce lint + format
- CI required for merge
- Release branches cut from `main`

## Versioning (Production)
- Use SemVer for user-facing versions (e.g., `1.4.2`)
- Android:
  - `versionName` = SemVer
  - `versionCode` must strictly increase every release
  - Use a deterministic scheme (e.g., `MAJOR*10000 + MINOR*100 + PATCH`)
- iOS:
  - `CFBundleShortVersionString` = SemVer
  - `CFBundleVersion` (build number) must increase every upload
  - Use CI build number or increment on each release attempt
- CI should enforce version bumps on release builds and block duplicate build numbers
- Release notes track SemVer changes; build numbers are internal

## Release Checklist
- Version bump and changelog entry
- Smoke test critical flows (login, balance, transfer)
- Verify crash-free session rate and error budget
- Confirm feature flags and remote config
- Run full CI + build artifacts

## Security Review Checklist
- Verify secure storage and token handling
- Confirm biometric re-auth for sensitive actions
- Ensure screenshots disabled on sensitive screens
- Root/jailbreak detection enabled
- TLS pinning readiness verified (if required)
- Audit logging for critical actions

## Store Readiness & Compliance (Play Store + App Store)
### Google Play
- Target API level compliance for new submissions and updates
- Data Safety form completed and aligned with actual behavior
- Privacy Policy URL added and accessible
- Account deletion available in-app and via external URL
- Financial Features declaration completed (loans, wallets, etc.)
- Sensitive permissions justified and policy-compliant

### Apple App Store
- App privacy details (nutrition labels) completed and accurate
- Account deletion available within the app
- Sign in with Apple added if any third-party login is used
- IAP used for digital goods and subscriptions where applicable
- Export compliance for encryption completed in App Store Connect
- Provide demo account or review notes for gated features

### Pre-Submission Gates (Recommended)
- Store listing text and screenshots current
- Changelog and release notes ready
- Crash-free sessions within target threshold
- Data collection and retention statements reviewed
- Build signed and verified in CI

## Compliance & Standards
### Core baseline
- OWASP MASVS and MASTG mapping
- PCI DSS “lite” for payment handling
- Secure SDLC checklist and auditability

### Appendix: standards to map as applicable
- SOC 2
- ISO 27001 / ISO 27701
- NIST 800-53
- CIS Controls
- GDPR / NDPR
- CBN guidance (Nigeria)
- PSD2 (if EU banking features apply)

## Implementation Plan (Embedded)
- Initialize RN CLI TypeScript app with Hermes enabled
- Apply strict TS config and code quality tooling
- Add core libraries and wire providers
- Implement folder structure and core interfaces
- Add security, observability, and analytics scaffolding
- Add CI/CD workflows and Fastlane lanes
- Add testing scaffold including Maestro
