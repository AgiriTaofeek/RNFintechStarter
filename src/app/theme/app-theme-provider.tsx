import React, {
  createContext,
  type PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useColorScheme } from 'react-native';
import { Uniwind } from 'uniwind';
import type { AppTheme } from '@/shared/types/app-theme';
import { getSystemTheme, toggleThemeValue } from '@/shared/theme/hero-theme';

type AppThemeMode = 'system' | 'manual';
type AppThemePreference = 'system' | AppTheme;

type AppThemeContextValue = {
  theme: AppTheme;
  themeMode: AppThemeMode;
  setAppTheme: (theme: AppTheme) => void;
  setLightTheme: () => void;
  setDarkTheme: () => void;
  toggleTheme: () => void;
  setSystemTheme: () => void;
};

const AppThemeContext = createContext<AppThemeContextValue | null>(null);

export function AppThemeProvider({ children }: PropsWithChildren) {
  const colorScheme = useColorScheme();
  const systemTheme = getSystemTheme(colorScheme);

  // One preference state avoids contradictory state shapes.
  // `system` follows OS changes, `light`/`dark` are manual overrides.
  const [themePreference, setThemePreference] =
    useState<AppThemePreference>('system');

  const theme = themePreference === 'system' ? systemTheme : themePreference;
  const themeMode: AppThemeMode =
    themePreference === 'system' ? 'system' : 'manual';

  // Keep Uniwind/HeroUI token theme and React Navigation theme source aligned.
  useEffect(() => {
    Uniwind.setTheme(theme);
  }, [theme]);

  const setAppTheme = useCallback((nextTheme: AppTheme) => {
    setThemePreference(nextTheme);
  }, []);

  const setLightTheme = useCallback(() => {
    setAppTheme('light');
  }, [setAppTheme]);

  const setDarkTheme = useCallback(() => {
    setAppTheme('dark');
  }, [setAppTheme]);

  const toggleTheme = useCallback(() => {
    setThemePreference((currentPreference) => {
      const currentTheme =
        currentPreference === 'system' ? systemTheme : currentPreference;
      return toggleThemeValue(currentTheme);
    });
  }, [systemTheme]);

  const setSystemTheme = useCallback(() => {
    setThemePreference('system');
  }, []);

  const value = useMemo(
    () => ({
      theme,
      themeMode,
      setAppTheme,
      setLightTheme,
      setDarkTheme,
      toggleTheme,
      setSystemTheme,
    }),
    [
      theme,
      themeMode,
      setAppTheme,
      setLightTheme,
      setDarkTheme,
      toggleTheme,
      setSystemTheme,
    ]
  );

  return (
    <AppThemeContext.Provider value={value}>{children}</AppThemeContext.Provider>
  );
}

export function useAppThemeController() {
  const context = useContext(AppThemeContext);

  if (!context) {
    throw new Error('useAppThemeController must be used within AppThemeProvider');
  }

  return context;
}
