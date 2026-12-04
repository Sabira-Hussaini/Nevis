import { useTranslation } from "react-i18next";

import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function FinalCTA() {
  const { t } = useTranslation();



  return (
    <section
      aria-labelledby="cta-heading"
      className="bg-primary px-6 py-20 text-center text-white lg:py-28"
    >
      <div className="mx-auto max-w-3xl">
        <h2
          id="cta-heading"
          className="font-serif text-4xl font-normal leading-tight sm:text-5xl lg:text-6xl"
        >
          {t("landing.text58")}
          <br />
          {t("landing.text59")}
        </h2>

        <p className="mt-6 text-lg text-white/80">
          {t("landing.text60")}
        </p>

        <Link
          to="/register"
          className="mt-9 inline-flex items-center gap-3 rounded-md bg-background px-7 py-4 text-sm font-medium text-primary transition-colors hover:bg-white"
        >
          {t("landing.text61")}
          <ArrowRight className="rtl:rotate-180" size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
