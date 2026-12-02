import React, { createContext, useMemo } from 'react';
import { getTheme, type AppTheme, type ThemeMode } from './tokens';

export const ThemeContext = createContext<AppTheme>(getTheme('light'));

interface ThemeProviderProps {
  mode: ThemeMode;
  children: React.ReactNode;
}

export function ThemeProvider({ mode, children }: ThemeProviderProps) {
  const theme = useMemo(() => getTheme(mode), [mode]);
  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}
