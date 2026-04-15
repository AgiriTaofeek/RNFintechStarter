import React from 'react';
import { Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ScreenContainer } from '@/shared/ui/screen-container';
import { AppTitle } from '@/shared/ui/app-title';
import { AppButton } from '@/shared/ui/app-button';
import type { AppStackNavigationProp } from '@/app/navigation';

export function DashboardScreen() {
  const navigation = useNavigation<AppStackNavigationProp>();

  return (
    <ScreenContainer>
      <AppTitle>Dashboard</AppTitle>
      <Text className="text-center text-muted">
        Starter dashboard screen wired into bottom tabs.
      </Text>
      <AppButton
        label="Open Settings"
        tone="neutral"
        onPress={() => navigation.navigate('settings')}
      />
    </ScreenContainer>
  );
}
