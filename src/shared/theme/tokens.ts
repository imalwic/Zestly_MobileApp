export type ThemeMode = 'light' | 'dark';

export interface ThemeColors {
  primary: string;
  primarySoft: string;
  onPrimary: string;
  background: string;
  surface: string;
  surfaceSubtle: string;
  text: string;
  muted: string;
  danger: string;
  dangerSoft: string;
  border: string;
  success: string;
  skeleton: string;
  overlay: string;
}

export const lightColors: ThemeColors = {
  primary: '#E8742A',
  primarySoft: '#FDF0E6',
  onPrimary: '#FFFFFF',
  background: '#FFF8F0',
  surface: '#FFFFFF',
  surfaceSubtle: '#F5EFE6',
  text: '#1F2933',
  muted: '#616E7C',
  danger: '#D64545',
  dangerSoft: '#FDECEC',
  border: '#E5DDD3',
  success: '#2E7D32',
  skeleton: '#E6DFD5',
  overlay: 'rgba(15, 23, 42, 0.55)',
};

export const darkColors: ThemeColors = {
  primary: '#E8742A',
  primarySoft: '#3A2618',
  onPrimary: '#FFFFFF',
  background: '#15181C',
  surface: '#222830',
  surfaceSubtle: '#2C333D',
  text: '#F3F4F6',
  muted: '#9AA5B1',
  danger: '#F26D6D',
  dangerSoft: '#3B2023',
  border: '#333B46',
  success: '#66BB6A',
  skeleton: '#2E3642',
  overlay: 'rgba(0, 0, 0, 0.72)',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const radius = {
  sm: 6,
  md: 10,
  lg: 16,
  pill: 999,
} as const;

export const typography = {
  title: {
    fontSize: 22,
    fontWeight: '700' as const,
    lineHeight: 28,
  },
  heading: {
    fontSize: 17,
    fontWeight: '600' as const,
    lineHeight: 24,
  },
  body: {
    fontSize: 15,
    fontWeight: '400' as const,
    lineHeight: 22,
  },
  caption: {
    fontSize: 12,
    fontWeight: '400' as const,
    lineHeight: 16,
  },
} as const;

export interface AppTheme {
  mode: ThemeMode;
  isDark: boolean;
  colors: ThemeColors;
  spacing: typeof spacing;
  radius: typeof radius;
  typography: typeof typography;
}

export function getTheme(mode: ThemeMode): AppTheme {
  return {
    mode,
    isDark: mode === 'dark',
    colors: mode === 'dark' ? darkColors : lightColors,
    spacing,
    radius,
    typography,
  };
}
