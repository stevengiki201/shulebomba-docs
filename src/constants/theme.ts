import { Platform } from 'react-native';

export const palette = {
  brand: '#2563EB',
  brandDark: '#1D4ED8',
  brandLight: '#EFF6FF',
  accent: '#3B82F6',
  cyan: '#0891B2',
  green: '#16A34A',
  amber: '#D97706',
  red: '#DC2626',
  violet: '#7C3AED',
  ink: '#18181B',
  slate: '#52525B',
  line: '#E4E4E7',
  mist: '#FAFAFA',
  white: '#FFFFFF',
};

export type Theme = {
  mode: 'light' | 'dark';
  background: string;
  backgroundAlt: string;
  surface: string;
  surfaceAlt: string;
  surfaceStrong: string;
  text: string;
  textSoft: string;
  muted: string;
  border: string;
  borderStrong: string;
  brand: string;
  brandStrong: string;
  brandSoft: string;
  brandText: string;
  brandButton: string;
  success: string;
  successSoft: string;
  warning: string;
  warningSoft: string;
  danger: string;
  dangerSoft: string;
  header: string;
  footer: string;
  footerText: string;
  footerMuted: string;
  shadow: string;
  overlay: string;
};

export const lightTheme: Theme = {
  mode: 'light',
  background: '#FFFFFF',
  backgroundAlt: '#FAFAFA',
  surface: '#FFFFFF',
  surfaceAlt: '#F4F4F5',
  surfaceStrong: '#E4E4E7',
  text: '#18181B',
  textSoft: '#3F3F46',
  muted: '#71717A',
  border: '#E4E4E7',
  borderStrong: '#D4D4D8',
  brand: palette.brand,
  brandStrong: palette.brandDark,
  brandSoft: '#EFF6FF',
  brandText: '#1D4ED8',
  brandButton: palette.ink,
  success: '#15803D',
  successSoft: '#F0FDF4',
  warning: '#B45309',
  warningSoft: '#FFFBEB',
  danger: palette.red,
  dangerSoft: '#FEF2F2',
  header: '#FFFFFF',
  footer: '#FFFFFF',
  footerText: '#3F3F46',
  footerMuted: '#71717A',
  shadow: '#18181B',
  overlay: 'rgba(24,24,27,0.55)',
};

const monoStack = Platform.select({
  web: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
  default: 'monospace',
}) as string;

export const fonts = {
  display: monoStack,
  displayExtra: monoStack,
  displayMedium: monoStack,
  body: 'Inter_400Regular',
  bodyMedium: 'Inter_500Medium',
  bodySemi: 'Inter_600SemiBold',
  bodyBold: 'Inter_700Bold',
  mono: monoStack,
};

export const radius = {
  sm: 2,
  md: 4,
  lg: 6,
  xl: 8,
  pill: 999,
};

export const space = {
  xs: 4,
  sm: 8,
  md: 14,
  lg: 20,
  xl: 28,
  xxl: 40,
  section: 56,
};

export const layout = {
  maxWidth: 960,
  contentWidth: 720,
  headerHeight: 56,
};

export const breakpoints = {
  sm: 520,
  md: 760,
  lg: 1024,
};
