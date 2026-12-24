import { theme as antdTheme, type ThemeConfig } from 'antd';

export type ThemeMode = 'light' | 'dark';

export interface ThemePalette {
  bg: string;
  bgSubtle: string;
  bgMuted: string;
  headerBg: string;
  primary: string;
  primaryHover: string;
  primarySoft: string;
  primaryBorder: string;
  secondary: string;
  secondaryHover: string;
  secondarySoft: string;
  secondaryBorder: string;
  text: string;
  textSecondary: string;
  textMuted: string;
  border: string;
  shadowSm: string;
  shadowMd: string;
}

export const LIGHT_COLORS: ThemePalette = {
  bg: '#FFFFFF',
  bgSubtle: '#FFFAF8',
  bgMuted: '#F8F9FB',
  headerBg: 'rgba(255, 255, 255, 0.96)',

  primary: '#D92D20',
  primaryHover: '#B42318',
  primarySoft: '#FEF3F2',
  primaryBorder: '#FECDCA',

  secondary: '#F97316',
  secondaryHover: '#EA580C',
  secondarySoft: '#FFF7ED',
  secondaryBorder: '#FED7AA',

  text: '#18181B',
  textSecondary: '#52525B',
  textMuted: '#71717A',
  border: '#E4E4E7',

  shadowSm: '0 1px 2px rgba(24, 24, 27, 0.04)',
  shadowMd: '0 12px 32px -12px rgba(24, 24, 27, 0.08)',
};

export const DARK_COLORS: ThemePalette = {
  bg: '#0F1115',
  bgSubtle: '#151820',
  bgMuted: '#1B1F29',
  headerBg: 'rgba(15, 17, 21, 0.94)',

  primary: '#EF4444',
  primaryHover: '#DC2626',
  primarySoft: 'rgba(239, 68, 68, 0.14)',
  primaryBorder: 'rgba(239, 68, 68, 0.32)',

  secondary: '#FB923C',
  secondaryHover: '#F97316',
  secondarySoft: 'rgba(251, 146, 60, 0.14)',
  secondaryBorder: 'rgba(251, 146, 60, 0.32)',

  text: '#F4F4F5',
  textSecondary: '#A1A1AA',
  textMuted: '#71717A',
  border: '#27272A',

  shadowSm: '0 1px 2px rgba(0, 0, 0, 0.35)',
  shadowMd: '0 12px 32px -12px rgba(0, 0, 0, 0.55)',
};

export const THEME_FONT_FAMILY =
  "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif";

export function getThemeColors(mode: ThemeMode): ThemePalette {
  return mode === 'dark' ? DARK_COLORS : LIGHT_COLORS;
}

export function getAntdTheme(mode: ThemeMode): ThemeConfig {
  const colors = getThemeColors(mode);
  return {
    algorithm:
      mode === 'dark' ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
    token: {
      colorPrimary: colors.primary,
      colorInfo: colors.secondary,
      colorBgContainer: colors.bg,
      colorBgElevated: colors.bgSubtle,
      colorBgLayout: colors.bgMuted,
      colorText: colors.text,
      colorTextSecondary: colors.textSecondary,
      colorBorder: colors.border,
      colorBorderSecondary: colors.border,
      borderRadius: 6,
      fontFamily: THEME_FONT_FAMILY,
    },
  };
}

export function applyThemeCssVars(mode: ThemeMode) {
  if (typeof document === 'undefined') return;
  const colors = getThemeColors(mode);
  const root = document.documentElement;
  root.dataset.theme = mode;
  root.style.colorScheme = mode;

  const varMap: Record<string, string> = {
    '--color-bg': colors.bg,
    '--color-bg-subtle': colors.bgSubtle,
    '--color-bg-muted': colors.bgMuted,
    '--color-header-bg': colors.headerBg,
    '--color-primary': colors.primary,
    '--color-primary-hover': colors.primaryHover,
    '--color-primary-soft': colors.primarySoft,
    '--color-primary-border': colors.primaryBorder,
    '--color-secondary': colors.secondary,
    '--color-secondary-hover': colors.secondaryHover,
    '--color-secondary-soft': colors.secondarySoft,
    '--color-secondary-border': colors.secondaryBorder,
    '--color-text': colors.text,
    '--color-text-secondary': colors.textSecondary,
    '--color-text-muted': colors.textMuted,
    '--color-border': colors.border,
    '--shadow-sm': colors.shadowSm,
    '--shadow-md': colors.shadowMd,
    '--font-sans': THEME_FONT_FAMILY,
  };

  for (const [key, value] of Object.entries(varMap)) {
    root.style.setProperty(key, value);
  }
}
