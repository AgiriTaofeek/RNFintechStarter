import React from 'react';
import { Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useThemeColor } from 'heroui-native/hooks';
import type { AppStackNavigationProp } from '@/app/navigation';
import { ScreenContainer } from '@/shared/ui/screen-container';
import { AppTitle } from '@/shared/ui/app-title';
import { APP_NAME } from '@/shared/constants/app-meta';
import { logInfo } from '@/shared/utils/app-logger';
import { AppButton } from '@/shared/ui/app-button';
import { useAppTheme } from '@/shared/hooks/use-app-theme';

export function HomeScreen() {
  const navigation = useNavigation<AppStackNavigationProp>();
  const { setDarkTheme, setLightTheme, setSystemTheme, themeMode } =
    useAppTheme();
  const [accent, surface] = useThemeColor(['accent', 'surface']);

  return (
    <ScreenContainer>
      <AppTitle>{APP_NAME}</AppTitle>

      <AppButton
        label="Get Started"
        onPress={() => logInfo('Get Started button pressed')}
      />
      <AppButton
        label="Open Settings"
        tone="neutral"
        onPress={() => navigation.navigate('settings')}
      />

      <View className="w-full gap-2">
        {/* These toggle the Uniwind/HeroUI token theme for className-based UI. */}
        <AppButton
          label="Use Light Theme"
          tone="neutral"
          onPress={setLightTheme}
        />
        <AppButton label="Use Dark Theme" tone="subtle" onPress={setDarkTheme} />
        <AppButton
          label="Follow System Theme"
          tone="neutral"
          onPress={setSystemTheme}
        />
      </View>

      <Text className="text-center text-sm text-muted">
        Active semantic colors: accent {accent}, surface {surface}. Theme mode:{' '}
        {themeMode}
      </Text>

      {/* Optional: portal demo hook-up */}
      {/* <NamedPortalExample /> */}
    </ScreenContainer>
  );
}
