import React from 'react';
import { Text } from 'react-native';
import { ScreenContainer } from '@/shared/ui/screen-container';
import { AppTitle } from '@/shared/ui/app-title';
import { AppButton } from '@/shared/ui/app-button';
import { useAppTheme } from '@/shared/hooks/use-app-theme';

export function SettingsScreen() {
  const { setDarkTheme, setLightTheme, setSystemTheme } = useAppTheme();

  return (
    <ScreenContainer>
      <AppTitle>Settings</AppTitle>
      <Text className="text-center text-muted">
        Example stack screen pushed from tabs.
      </Text>

      <AppButton label="Force Light Theme" tone="neutral" onPress={setLightTheme} />
      <AppButton label="Force Dark Theme" tone="subtle" onPress={setDarkTheme} />
      <AppButton label="Use System Theme" tone="neutral" onPress={setSystemTheme} />
    </ScreenContainer>
  );
}
