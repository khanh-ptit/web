import { Link } from 'react-router-dom';
import { APP_CONFIG } from '../../config/app.config';
import { ROUTES } from '../../config/routes.config';
import { useClientTranslate } from '../../hooks/useTranslate';

export function LandingFooter() {
  const { t } = useClientTranslate();

  return (
    <footer className="lp-footer">
      <div className="lp-container lp-footer__inner">
        <span>
          © {new Date().getFullYear()} {APP_CONFIG.appName} —{' '}
          {t('footer.tagline')}
        </span>
        <nav aria-label="Footer navigation" className="flex-row-gap">
          <a href="#architecture" className="lp-nav__link">
            {t('nav.architecture')}
          </a>
          <a href="#cicd" className="lp-nav__link">
            {t('nav.cicd')}
          </a>
          <Link to={ROUTES.ADMIN.LOGIN} className="lp-nav__link">
            {t('footer.login')}
          </Link>
        </nav>
      </div>
    </footer>
  );
}
