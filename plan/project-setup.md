# Project Setup Steps

This is a living log of the setup path taken so far. I’ll keep updating it as the stack changes.

1. Initialized the app with React Native 0.81.6:
   `pnpm dlx @react-native-community/cli@latest init RNFintechStarter --version 0.81.6`
   Chose 0.81.6 because it fit the mobile stack I wanted to use.

2. Verified Metro could start and serve the JS bundle on `http://localhost:8081`:
   `pnpm run start`

3. Verified the iOS and Android launch scripts:
   `pnpm run ios`
   `pnpm run android`

4. Tried HeroUI Native as the UI layer and then pinned the runtime versions exactly:
   `pnpm add heroui-native`
   `pnpm add react-native-reanimated@4.1.1 react-native-gesture-handler@2.31.1 react-native-worklets@0.5.1 react-native-safe-area-context@5.7.0 react-native-svg@15.15.4 tailwind-variants@3.2.2 tailwind-merge@3.5.0`
   Also removed the unused template-only `@react-native/new-app-screen` package.

5. Added the basic HeroUI app shell:
   Wrapped the app in `GestureHandlerRootView` and `HeroUINativeProvider` in `App.tsx`.

6. Added the JS bootstrap import required by gesture-handler:
   `import 'react-native-gesture-handler';` in `index.js`

7. Added the Worklets Babel plugin required by Reanimated / HeroUI Native:
   `react-native-worklets/plugin` in `babel.config.js`

8. Added Uniwind / Tailwind runtime setup:
   `global.css`
   `metro.config.js`
   Moved the CSS entry to the project root so Uniwind scans the app from the correct root.
   Added HeroUI Native styles and the `@source` entry needed for the library sources.

9. Rebuilt iOS pods so the native modules were registered:
   `cd ios && pod install`

10. Cleaned up duplicate app entry files:
   Kept `App.tsx` as the single entry component and removed the duplicate `app.tsx`.

11. Added a convenience Metro reset script for cache issues:
   `reset:start`

12. Current state:
   Uniwind and HeroUI Native are wired into the app entry and styling pipeline. The setup is now in a stable state, with only optional cleanup items left if needed later, such as switching to more granular HeroUI imports or removing optional packages that are not being used yet.

13. Enforced scalable source structure:
   Reorganized app code into domain-oriented folders under `src/`:
   - `src/app`: app bootstrap, providers, and routing shell (`app-root.tsx`, `app-providers.tsx`, `app-router.tsx`)
   - `src/core`: stability layer (`config`, `api`, `auth`, `security`, `storage`, `analytics`)
   - `src/features`: feature/domain modules (`home`, `wallet`, `savings`, `loans`, `marketplace`, `dashboard`, `notifications`, `assistant`)
   - `src/shared`: reusable cross-feature modules (`ui`, `hooks`, `utils`, `types`, `constants`)
   - `src/assets`: `images`, `icons`, `fonts`, `illustrations`
   - `src/tests`: `unit`, `integration`, `e2e`
   Also standardized file naming to kebab-case (for example `home-screen.tsx`, `app-logger.ts`).
   Kept root `App.tsx` as a thin compatibility entry that imports `global.css` and delegates to `src/app`.

14. Aligned structure with `ARCHITECTURE_STARTER.md` and verified code health:
   Added stability-layer starter modules in `src/core` (`runtime-config`, `http-client`, `auth-session`, `security-policy`, `secure-storage`, `analytics-client`).
   Added reusable shared UI and utility primitives (`screen-container`, `app-title`, `app-logger`, `use-app-theme`, `app-theme`).
   Added scaffolding placeholders for future feature domains and tracked test/assets directories in git with `.gitkeep`.
   Confirmed the restructure is healthy with:
   `pnpm exec tsc --noEmit`
   `pnpm run lint`

15. Added HeroUI Native handbook-ready starter wiring:
   - Provider: centralized `heroUiConfig` with documented text, toast, and animation toggles.
   - Portal: optional named portal hosts + named portal usage examples.
   - Colors/Theming: semantic tokens and theme mapping in `global.css`, plus theme helpers in `src/shared/theme`.
   - Styling/Composition: reusable `AppButton` wrapper using `tailwind-variants` + compound `Button.Label`.
   - Animation: global disable-all toggle and feedback-ready button wrapper path.
   Validation after setup:
   `pnpm exec tsc --noEmit`
   `pnpm run lint`

16. Added React Navigation starter setup (official docs aligned):
   Installed:
   `@react-navigation/native`
   `@react-navigation/native-stack`
   `@react-navigation/bottom-tabs`
   Implemented typed navigation with:
   - Root stack (`main-tabs`, `settings`)
   - Bottom tabs (`home`, `dashboard`, `notifications`)
   Added optional commented snippets for:
   - modal presentation
   - auth-flow pattern
   - deep-linking config
   Added Android manifest config:
   `android:enableOnBackInvokedCallback="false"`
   Validation after setup:
   `pnpm exec tsc --noEmit`
   `pnpm run lint`

17. Added Android troubleshooting playbook after real build blockers:
   Fixed an invalid `AndroidManifest.xml` parse issue, then resolved emulator storage failure (`INSTALL_FAILED_INSUFFICIENT_STORAGE`) and re-ran Android successfully.

## Android Command Quick Reference

Use these when Android builds fail unexpectedly.

| Command | What it does | When to use it |
| --- | --- | --- |
| `pnpm run android` | Builds, installs, and launches the debug app on the active emulator/device. | Normal Android run flow. |
| `cd android && ./gradlew :app:processDebugMainManifest --stacktrace` | Isolates manifest processing and prints full stacktrace for XML/merge errors. | `processDebugMainManifest` fails. |
| `adb devices` | Lists all connected Android devices/emulators and their IDs (for example `emulator-5554`). | Before targeting a specific device with `adb -s ...`. |
| `adb -s emulator-5554 shell df -h /data` | Shows storage usage on the emulator data partition. | Install fails due to space/storage errors. |
| `adb -s emulator-5554 uninstall com.rnfintechstarter` | Uninstalls this app package from the emulator to free space and clear app state. | Reinstall fails, app is corrupted, or storage is low. |
| `adb -s emulator-5554 shell pm trim-caches 1G` | Asks Android package manager to trim package caches to recover storage. | Emulator is nearly full. |

Replace `emulator-5554` with your device ID from `adb devices` if yours is different.
