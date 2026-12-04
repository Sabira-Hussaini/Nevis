import { useTranslation } from "react-i18next";
import LanguageSwitcher from "../../components/common/LanguageSwitcher";

import type { ReactNode } from "react";
import { Link } from "react-router-dom";

interface AuthLayoutProps {
  title: string;
  description: string;
  children: ReactNode;
}

export default function AuthLayout({
  title,
  description,
  children,
}: AuthLayoutProps) {
  const { t } = useTranslation();
  return (
    <main className="grid min-h-dvh bg-background lg:grid-cols-2">
      <section className="flex flex-col px-6 py-8 sm:px-12 lg:px-16">

        <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/"
          aria-label={t("auth.home")}
          className="w-fit font-serif text-4xl tracking-tight rtl:tracking-normal text-primary"
        >
          {t("common.brand")}<span className="text-accent">.</span>
        </Link>
        <LanguageSwitcher />
        </div>

        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-12">
          <h1 className="font-serif text-4xl font-normal tracking-tight rtl:tracking-normal text-primary sm:text-5xl">
            {title}
          </h1>

          <p className="mb-8 mt-3 leading-relaxed text-muted">
            {description}
          </p>

          {children}
        </div>

        <p className="text-xs text-muted">
          © {new Date().getFullYear()} Nevis
        </p>
      </section>

      <aside className="relative hidden overflow-hidden bg-primary p-16 text-white lg:flex lg:flex-col lg:justify-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -end-32 -top-32 h-96 w-96 rounded-full border border-white/10"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -start-32 h-96 w-96 rounded-full border border-white/10"
        />

        <div className="relative mx-auto max-w-lg">
          <span
            aria-hidden="true"
            className="mb-12 block font-serif text-8xl text-white/80"
          >
            {t("auth.brandInitial")}<span className="text-[#D49A78]">.</span>
          </span>

          <h2 className="font-serif text-5xl font-normal leading-tight">
            {t("auth.panelTitle")}
          </h2>

          <p className="mt-6 max-w-sm text-lg leading-relaxed text-white/70">
            {t("auth.panelDescription")}
          </p>
        </div>
      </aside>
    </main>
  );
}
