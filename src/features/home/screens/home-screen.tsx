import React from 'react';
import { Button } from 'heroui-native/button';
import { ScreenContainer } from '../../../shared/ui/screen-container';
import { AppTitle } from '../../../shared/ui/app-title';
import { APP_NAME } from '../../../shared/constants/app-meta';
import { logInfo } from '../../../shared/utils/app-logger';

export function HomeScreen() {
  return (
    <ScreenContainer>
      <AppTitle>{APP_NAME}</AppTitle>
      <Button onPress={() => logInfo('Get Started button pressed')}>
        Get Started
      </Button>
    </ScreenContainer>
  );
}
