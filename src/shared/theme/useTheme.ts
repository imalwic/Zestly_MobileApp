import { useContext } from 'react';
import { ThemeContext } from './ThemeProvider';
import type { AppTheme } from './tokens';

export function useTheme(): AppTheme {
  return useContext(ThemeContext);
}
