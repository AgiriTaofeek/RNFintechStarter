# OS Version Testing Guide

Use this guide to validate minimum OS compatibility for this starter project.

## Current Status

| Platform | Current Minimum | Source |
| --- | --- | --- |
| iOS | `15.1` | `node_modules/react-native/scripts/cocoapods/helpers.rb` |
| Android | `minSdkVersion = 24` (Android 7.0) | `android/build.gradle` |

## iOS (Xcode Simulator)

1. Open `Xcode > Settings > Components` and install an iOS `15.x` simulator runtime.
2. Open `Window > Devices and Simulators > Simulators`.
3. Click `+` and create an iPhone simulator with iOS `15.x`.
4. Run the app:

```bash
pnpm run ios -- --simulator="iPhone 15 (15.5)"
```

5. If you need exact simulator names:

```bash
xcrun simctl list devices
```

Note:
- Exact `iOS 15.1` runtime may not be available in recent Xcode versions.
- Use the oldest available `15.x` simulator, or a real iOS `15.1` device for strict patch-level validation.

## Android (Android Studio Emulator)

1. Open `Android Studio > Device Manager`.
2. Click `Create Device`.
3. Choose a hardware profile (for example `Pixel 5`).
4. In `System Image`, choose `Android 9 (API 28)`.
5. Launch emulator, then run:

```bash
pnpm run android
```

If multiple emulators are running:

```bash
adb devices
pnpm run android -- --deviceId emulator-5554
```

## Enforce Android 9+ (Optional)

If product policy is Android 9+ minimum, update:

- `android/build.gradle`
- Change `minSdkVersion = 24` to `minSdkVersion = 28`

Then clean and rebuild:

```bash
cd android && ./gradlew clean && cd ..
pnpm run android
```

## Verification Commands

Check Android API level:

```bash
adb shell getprop ro.build.version.sdk
```

Expected: `28` (for Android 9 emulator)

Check Android release version:

```bash
adb shell getprop ro.build.version.release
```

Expected: `9`

## References

- React Native 0.81 environment setup: https://reactnative.dev/docs/0.81/set-up-your-environment
- React Native iOS simulator: https://reactnative.dev/docs/0.81/running-on-simulator-ios
- Apple simulator runtimes: https://developer.apple.com/documentation/xcode/installing-additional-simulator-runtimes
- Run app in Simulator/device (Apple): https://developer.apple.com/documentation/xcode/running-your-app-in-simulator-or-on-a-device
- Android Device Manager (AVD): https://developer.android.com/studio/run/managing-avds
- Android Emulator docs: https://developer.android.com/studio/run/emulator
- Android 9 (API 28): https://developer.android.com/about/versions/pie/android-9.0
