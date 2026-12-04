
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section
      aria-labelledby="hero-heading"
      className="bg-background"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-12 sm:py-16 lg:grid-cols-2 lg:gap-10 lg:px-10 lg:py-20 xl:gap-20 xl:py-24">

        {/* Content */}
        <div className="min-w-0">
          <p className="mb-6 text-xs font-medium uppercase tracking-[0.18em] text-muted rtl:tracking-normal">
            {t("hero.eyebrow")}
          </p>

          <h1
            id="hero-heading"
            className="font-serif text-[clamp(2.25rem,5vw,4.5rem)] font-normal leading-[1.12] tracking-tight text-primary rtl:leading-[1.5] rtl:tracking-normal"
          >
            {t("hero.heading1")}
            <br />

            {t("hero.heading2")}
            <br />

            <span className="italic text-[#A65F40] rtl:not-italic">
              {t("hero.heading3")}
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg rtl:leading-loose">
            {t("hero.description")}
          </p>

          {/* Primary actions */}
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link
              to="/register"
              className="inline-flex items-center justify-center gap-3 rounded-md bg-primary px-7 py-4 text-sm font-medium text-white transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              {t("hero.startWriting")}

              <ArrowRight
                size={18}
                aria-hidden="true"
                className="rtl:rotate-180"
              />
            </Link>

            <a
              href="#features"
              className="text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              {t("hero.exploreFeatures")}
            </a>
          </div>
        </div>

        {/* Visual */}
        <div className="relative min-w-0">
          <img
            src="/images/hero.webp"
            alt={t("hero.imageAlt")}
            width={800}
            height={700}
            fetchPriority="high"
            loading="eager"
            className="aspect-[8/7] w-full rounded-xl object-cover"
          />

          <div className="absolute bottom-3 start-3 end-3 max-w-xs rounded-lg border border-border bg-surface p-4 shadow-sm sm:bottom-5 sm:start-auto sm:end-5 sm:p-5">
            <p className="font-serif text-lg text-primary sm:text-xl">
              {t("hero.cardTitle")}
            </p>

            <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
              {t("hero.cardDescription")}
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
