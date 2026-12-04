import { useTranslation } from "react-i18next";

import { Link } from "react-router-dom";


export default function Footer() {
  const { t } = useTranslation();

const footerLinks = [
  { label: t("landing.text66"), href: "/#features" },
  { label: t("landing.text67"), href: "/#how-it-works" },
  { label: t("landing.text68"), href: "/#pricing" },
];

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10">

        <div className="flex flex-col justify-between gap-10 md:flex-row">

          <div className="max-w-xs">
            <Link
              to="/"
              aria-label={t("landing.text62")}
              className="font-serif text-[38px] leading-none tracking-tight text-primary"
            >
              {t("common.brand")}<span className="text-accent">.</span>
            </Link>

            <p className="mt-5 text-sm leading-7 text-muted">
              {t("landing.text63")}
            </p>
          </div>

          <nav aria-label={t("landing.text64")}>
            <h3 className="mb-5 text-sm font-semibold text-primary">
              {t("landing.text71")}
            </h3>

            <ul className="flex flex-col gap-4">
              {footerLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-sm text-muted hover:text-primary"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="mb-5 text-sm font-semibold text-primary">
              {t("landing.text56")}
            </h3>

            <div className="flex flex-col gap-4">
              <Link
                to="/login"
                className="text-sm text-muted hover:text-primary"
              >
                {t("landing.text69")}
              </Link>

              <Link
                to="/register"
                className="text-sm text-muted hover:text-primary"
              >
                {t("landing.text70")}
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} {t("common.brand")}. {t("landing.text65")}
          </p>

          <p className="text-xs text-muted">
            {t("landing.text72")}
          </p>
        </div>

      </div>
    </footer>
  );
}
