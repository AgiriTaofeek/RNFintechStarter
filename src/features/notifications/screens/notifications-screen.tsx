import React from 'react';
import { Text } from 'react-native';
import { ScreenContainer } from '@/shared/ui/screen-container';
import { AppTitle } from '@/shared/ui/app-title';

export function NotificationsScreen() {
  return (
    <ScreenContainer>
      <AppTitle>Notifications</AppTitle>
      <Text className="text-center text-muted">
        Starter notifications screen. Connect this to Notifee or Firebase
        messaging when ready.
      </Text>
    </ScreenContainer>
  );
}
