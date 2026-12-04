
import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "../common/LanguageSwitcher";

const navigation = [
  { label: "nav.features", href: "/#features" },
  { label: "nav.howItWorks", href: "/#how-it-works" },
  { label: "nav.pricing", href: "/#pricing" },
] as const;

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t } = useTranslation();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <nav
        aria-label={t("nav.mainNavigation")}
        className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-4 px-6 lg:px-10"
      >
        {/* Brand */}
        <Link
          to="/"
          aria-label={t("nav.home")}
          className="shrink-0 font-serif text-[38px] font-normal leading-none tracking-[-0.04em] text-primary"
        >
          {t("common.brand")}
          <span className="text-accent">.</span>
        </Link>

        {/* Desktop navigation */}
        <ul className="hidden items-center gap-7 lg:flex">
          {navigation.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                className="whitespace-nowrap text-sm text-muted transition-colors hover:text-primary"
              >
                {t(label)}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop actions */}
        <div className="hidden items-center gap-4 lg:flex">
          <LanguageSwitcher />

          <Link
            to="/login"
            className="whitespace-nowrap text-sm font-medium text-foreground hover:text-primary"
          >
            {t("common.login")}
          </Link>

          <Link
            to="/register"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-primary px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
          >
            {t("common.getStarted")}

            <ArrowRight
              size={16}
              aria-hidden="true"
              className="rtl:rotate-180"
            />
          </Link>
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher />

          <button
            type="button"
            aria-label={
              isMenuOpen
                ? t("nav.closeMenu")
                : t("nav.openMenu")
            }
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((previous) => !previous)}
            className="rounded-md p-2 text-primary"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile navigation */}
      {isMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-border px-6 py-6 lg:hidden"
        >
          <ul className="flex flex-col gap-5">
            {navigation.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-sm text-muted hover:text-primary"
                >
                  {t(label)}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-col gap-4 border-t border-border pt-6">
            <Link
              to="/login"
              onClick={() => setIsMenuOpen(false)}
              className="text-sm font-medium"
            >
              {t("common.login")}
            </Link>

            <Link
              to="/register"
              onClick={() => setIsMenuOpen(false)}
              className="rounded-md bg-primary px-5 py-3 text-center text-sm text-white"
            >
              {t("common.getStarted")}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
