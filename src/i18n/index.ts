import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { DEFAULT_LANGUAGE, STORAGE_KEYS } from '../config/app.config';
import viClient from './locales/vi/client.json';
import viAdmin from './locales/vi/admin.json';
import enClient from './locales/en/client.json';
import enAdmin from './locales/en/admin.json';

export type AppLanguage = 'vi' | 'en';
export type I18nModule = 'client' | 'admin';

const savedLang =
  typeof window !== 'undefined'
    ? window.localStorage.getItem(STORAGE_KEYS.LANG)
    : null;
const initialLang: AppLanguage =
  savedLang === 'en' ? 'en' : DEFAULT_LANGUAGE;

i18n.use(initReactI18next).init({
  resources: {
    vi: { client: viClient, admin: viAdmin },
    en: { client: enClient, admin: enAdmin },
  },
  lng: initialLang,
  fallbackLng: DEFAULT_LANGUAGE,
  ns: ['client', 'admin'],
  defaultNS: 'client',
  interpolation: {
    escapeValue: false,
  },
});

if (typeof document !== 'undefined') {
  document.documentElement.lang = initialLang;
}

i18n.on('languageChanged', (lng) => {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEYS.LANG, lng);
  }
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lng;
  }
});

export default i18n;
