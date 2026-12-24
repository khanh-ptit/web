export const APP_CONFIG = {
  appName: import.meta.env.VITE_APP_NAME || 'LQK WMSx',
  appShort: import.meta.env.VITE_APP_SHORT || 'LQK',
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://lqk-wmsx.example.com',
  apiBaseUrl:
    import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api/v1',
} as const;

export const STORAGE_KEYS = {
  LANG: 'lqk_lang',
  THEME: 'lqk_theme',
} as const;

export const DEFAULT_LANGUAGE = 'vi' as const;
export const DEFAULT_THEME = 'light' as const;
