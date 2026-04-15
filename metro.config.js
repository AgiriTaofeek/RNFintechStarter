const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const { withUniwindConfig } = require('uniwind/metro');
const {
  wrapWithReanimatedMetroConfig,
} = require('react-native-reanimated/metro-config');

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
// const config = {};
const metroConfig = mergeConfig(getDefaultConfig(__dirname), {});

// module.exports = mergeConfig(getDefaultConfig(__dirname), config);
module.exports = withUniwindConfig(
  wrapWithReanimatedMetroConfig(metroConfig),
  {
    cssEntryFile: './global.css',
    dtsFile: './src/uniwind-types.d.ts',
    // Optional custom themes:
    // extraThemes: ['ocean-light', 'ocean-dark'],
  }
);
