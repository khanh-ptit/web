import { Link } from 'react-router-dom';
import { APP_CONFIG } from '../../config/app.config';
import { ROUTES } from '../../config/routes.config';
import { useClientTranslate } from '../../hooks/useTranslate';
import { LanguageSwitcher } from '../common/LanguageSwitcher';
import { ThemeSwitcher } from '../common/ThemeSwitcher';

export function LandingHeader() {
  const { t } = useClientTranslate();

  return (
    <header className="lp-header">
      <div className="lp-container lp-header__inner">
        <a href="#top" className="lp-brand" aria-label={APP_CONFIG.appName}>
          <span className="lp-brand__mark">{APP_CONFIG.appShort}</span>
          <span>{APP_CONFIG.appName}</span>
        </a>

        <nav className="lp-nav" aria-label="Main navigation">
          <a href="#architecture" className="lp-nav__link">
            {t('nav.architecture')}
          </a>
          <a href="#capabilities" className="lp-nav__link">
            {t('nav.capabilities')}
          </a>
          <a href="#cicd" className="lp-nav__link">
            {t('nav.cicd')}
          </a>
        </nav>

        <div className="flex-row-gap">
          <ThemeSwitcher />
          <LanguageSwitcher />
          <Link to={ROUTES.ADMIN.LOGIN} className="lp-btn lp-btn--primary">
            {t('nav.adminPortal')}
          </Link>
        </div>
      </div>
    </header>
  );
}
