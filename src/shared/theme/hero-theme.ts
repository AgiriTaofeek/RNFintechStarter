import type { ColorSchemeName } from 'react-native';
import type { AppTheme } from '@/shared/types/app-theme';

// Uniwind theming layer:
// - Drives className-based styling and CSS variable variants (light/dark/custom).
// - HeroUI semantic tokens resolve through this layer when using className/utilities.
export const APP_THEMES = {
  light: 'light',
  dark: 'dark',
  // Optional custom theme names:
  // oceanLight: 'ocean-light',
  // oceanDark: 'ocean-dark',
} as const;

export type AppThemeName = (typeof APP_THEMES)[keyof typeof APP_THEMES];

export function getSystemTheme(colorScheme: ColorSchemeName): AppTheme {
  return colorScheme === 'dark' ? APP_THEMES.dark : APP_THEMES.light;
}

export function toggleThemeValue(theme: AppTheme): AppTheme {
  return theme === APP_THEMES.dark ? APP_THEMES.light : APP_THEMES.dark;
}
