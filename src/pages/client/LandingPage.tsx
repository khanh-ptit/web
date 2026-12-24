import { Link } from "react-router-dom";
import { ROUTES } from "../../config/routes.config";
import { useClientTranslate } from "../../hooks/useTranslate";

const SAMPLE_ORDERS = [
  {
    code: "ORD-2026-104",
    customer: "Nguyễn Minh Anh",
    amount: "2.450.000 đ",
    statusKey: "preview.status.completed",
    done: true,
  },
  {
    code: "ORD-2026-105",
    customer: "Trần Quốc Bảo",
    amount: "1.180.000 đ",
    statusKey: "preview.status.shipping",
    done: false,
  },
  {
    code: "ORD-2026-106",
    customer: "Lê Thảo Vy",
    amount: "4.920.000 đ",
    statusKey: "preview.status.completed",
    done: true,
  },
];

const CAPABILITY_KEYS = ["unified", "s3", "cdc"] as const;
const PIPELINE_KEYS = ["merge", "build", "config", "deploy"] as const;

export function LandingPage() {
  const { t } = useClientTranslate();

  return (
    <>
      <section className="lp-hero" aria-labelledby="hero-heading">
        <div className="lp-container lp-hero__grid">
          <div>
            <h1 id="hero-heading" className="lp-hero__title">
              {t("hero.titlePrefix")}{" "}
              <span className="lp-hero__accent">
                {t("hero.titleHighlight")}
              </span>{" "}
              {t("hero.titleSuffix")}
            </h1>
            <p className="lp-hero__desc">{t("hero.description")}</p>
            <div className="lp-hero__actions">
              <Link to={ROUTES.ADMIN.LOGIN} className="lp-btn lp-btn--primary">
                {t("hero.primaryCta")}
              </Link>
              <a href="#architecture" className="lp-btn lp-btn--secondary">
                {t("hero.secondaryCta")}
              </a>
            </div>
          </div>

          <aside className="lp-preview" aria-label={t("preview.ariaLabel")}>
            <div className="lp-preview__bar">
              <span className="lp-preview__title">{t("preview.title")}</span>
              <span className="lp-preview__meta">{t("preview.meta")}</span>
            </div>
            <table className="lp-table">
              <thead>
                <tr>
                  <th>{t("preview.columns.code")}</th>
                  <th>{t("preview.columns.customer")}</th>
                  <th>{t("preview.columns.amount")}</th>
                  <th>{t("preview.columns.status")}</th>
                </tr>
              </thead>
              <tbody>
                {SAMPLE_ORDERS.map((row) => (
                  <tr key={row.code}>
                    <td>{row.code}</td>
                    <td>{row.customer}</td>
                    <td>{row.amount}</td>
                    <td>
                      <span
                        className={`lp-status ${
                          row.done ? "lp-status--done" : "lp-status--progress"
                        }`}
                      >
                        {t(row.statusKey)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </aside>
        </div>
      </section>

      <section
        id="architecture"
        className="lp-section lp-section--subtle"
        aria-labelledby="capabilities-heading"
      >
        <div className="lp-container lp-split">
          <div id="capabilities">
            <h2 id="capabilities-heading" className="lp-section__title">
              {t("architecture.title")}
            </h2>
            <p className="lp-section__desc">{t("architecture.description")}</p>
          </div>

          <div className="lp-feature-list">
            {CAPABILITY_KEYS.map((key) => (
              <article key={key} className="lp-feature-item">
                <h3 className="lp-feature-item__title">
                  {t(`architecture.items.${key}.title`)}
                </h3>
                <p className="lp-feature-item__body">
                  {t(`architecture.items.${key}.body`)}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="cicd" className="lp-section" aria-labelledby="cicd-heading">
        <div className="lp-container">
          <div style={{ maxWidth: 620 }}>
            <h2 id="cicd-heading" className="lp-section__title">
              {t("cicd.title")}
            </h2>
            <p className="lp-section__desc">{t("cicd.description")}</p>
          </div>

          <div className="lp-flow">
            {PIPELINE_KEYS.map((key) => (
              <article key={key}>
                <h3 className="lp-flow__step-title">
                  {t(`cicd.steps.${key}.title`)}
                </h3>
                <p className="lp-flow__step-desc">
                  {t(`cicd.steps.${key}.desc`)}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="lp-section lp-section--subtle"
        aria-label={t("cta.title")}
      >
        <div className="lp-container lp-cta">
          <div>
            <h2 className="lp-cta__title">{t("cta.title")}</h2>
            <p className="lp-cta__desc">{t("cta.description")}</p>
          </div>
          <Link to="/admin/login" className="lp-btn lp-btn--primary">
            {t("cta.button")}
          </Link>
        </div>
      </section>
    </>
  );
}
