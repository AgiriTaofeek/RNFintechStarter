import React, { type PropsWithChildren } from 'react';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { HeroUINativeProvider } from 'heroui-native/provider';
import { heroUiConfig } from './hero-ui-config';
import { AppThemeProvider } from './theme';

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <GestureHandlerRootView style={styles.root}>
      {/* Keep SafeAreaProvider at the root. HeroUI components use safe-area hooks internally. */}
      <SafeAreaProvider>
        <HeroUINativeProvider config={heroUiConfig}>
          <AppThemeProvider>{children}</AppThemeProvider>
          {/* Optional named portal hosts for custom overlay lanes. */}
          {/* <OptionalNamedPortalHosts /> */}
        </HeroUINativeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
