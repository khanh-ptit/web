import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import type { AppLanguage } from '../../i18n';

function FlagShell({ children }: { children: ReactNode }) {
  return (
    <svg
      width="18"
      height="13"
      viewBox="0 0 24 18"
      aria-hidden="true"
      style={{ borderRadius: 2, flexShrink: 0 }}
    >
      {children}
    </svg>
  );
}

function FlagIcon({ lang }: { lang: AppLanguage }) {
  if (lang === 'vi') {
    return (
      <FlagShell>
        <rect width="24" height="18" fill="#DA251D" />
        <polygon
          points="12,3.5 13.5,8 18.2,8 14.4,10.7 15.8,15.2 12,12.5 8.2,15.2 9.6,10.7 5.8,8 10.5,8"
          fill="#FFFF00"
        />
      </FlagShell>
    );
  }

  return (
    <FlagShell>
      <rect width="24" height="18" fill="#012169" />
      <path d="M0,0 L24,18 M24,0 L0,18" stroke="#FFFFFF" strokeWidth="3" />
      <path d="M0,0 L24,18 M24,0 L0,18" stroke="#C8102E" strokeWidth="1.5" />
      <path d="M12,0 V18 M0,9 H24" stroke="#FFFFFF" strokeWidth="5" />
      <path d="M12,0 V18 M0,9 H24" stroke="#C8102E" strokeWidth="3" />
    </FlagShell>
  );
}

const LANGUAGES: { code: AppLanguage; label: string; short: string }[] = [
  { code: 'vi', label: 'Tiếng Việt', short: 'VI' },
  { code: 'en', label: 'English', short: 'EN' },
];

export function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentLang: AppLanguage = i18n.language === 'en' ? 'en' : 'vi';
  const activeOption =
    LANGUAGES.find((l) => l.code === currentLang) ?? LANGUAGES[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleSelect = (lang: AppLanguage) => {
    if (lang !== currentLang) {
      void i18n.changeLanguage(lang);
    }
    setOpen(false);
  };

  return (
    <div ref={containerRef} className="lang-switcher">
      <button
        type="button"
        className="lang-switcher__trigger"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Select language"
      >
        <FlagIcon lang={currentLang} />
        <span>{activeOption.short}</span>
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden="true"
          className={`lang-switcher__chevron ${open ? 'lang-switcher__chevron--open' : ''}`}
        >
          <path
            d="M3 4.5L6 7.5L9 4.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Language options"
          className="lang-switcher__menu"
        >
          {LANGUAGES.map((item) => {
            const isSelected = item.code === currentLang;
            return (
              <li key={item.code} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => handleSelect(item.code)}
                  className={`lang-switcher__option ${isSelected ? 'lang-switcher__option--active' : ''}`}
                >
                  <span className="lang-switcher__option-label">
                    <FlagIcon lang={item.code} />
                    <span>{item.label}</span>
                  </span>
                  {isSelected && (
                    <span className="lang-switcher__check">✓</span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
