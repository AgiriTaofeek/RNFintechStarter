import { useColorScheme } from 'react-native';
import type { AppTheme } from '../types/app-theme';

export function useAppTheme(): AppTheme {
  const colorScheme = useColorScheme();
  return colorScheme === 'dark' ? 'dark' : 'light';
}
