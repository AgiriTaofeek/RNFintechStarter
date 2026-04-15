import React from 'react';
import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
} from '@react-navigation/native';
import { useAppTheme } from '@/shared/hooks/use-app-theme';
import { RootStackNavigator } from './root-stack-navigator';

export function AppNavigation() {
  // Native theming layer:
  // React Navigation expects a JS theme object (not CSS variables).
  // Here it reads the same shared app theme used by Uniwind/HeroUI token theme.
  const { theme } = useAppTheme();
  const navigationTheme = theme === 'dark' ? DarkTheme : DefaultTheme;

  return (
    <NavigationContainer
      theme={navigationTheme}
      // Optional deep-linking starter:
      // linking={{
      //   prefixes: ['rnfintechstarter://', 'https://app.rnfintechstarter.com'],
      //   config: {
      //     screens: {
      //       'main-tabs': {
      //         screens: {
      //           home: 'home',
      //           dashboard: 'dashboard',
      //           notifications: 'notifications',
      //         },
      //       },
      //       settings: 'settings',
      //     },
      //   },
      // }}
    >
      <RootStackNavigator />
    </NavigationContainer>
  );
}
