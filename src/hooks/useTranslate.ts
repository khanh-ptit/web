import { useTranslation } from 'react-i18next';
import type { AppLanguage, I18nModule } from '../i18n';

export function useTranslate(module: I18nModule = 'client') {
  const { t, i18n } = useTranslation(module);

  const currentLang: AppLanguage = i18n.language === 'en' ? 'en' : 'vi';

  const changeLanguage = (lang: AppLanguage) => {
    void i18n.changeLanguage(lang);
  };

  return {
    t,
    i18n,
    currentLang,
    changeLanguage,
  };
}

export function useClientTranslate() {
  return useTranslate('client');
}

export function useAdminTranslate() {
  return useTranslate('admin');
}
