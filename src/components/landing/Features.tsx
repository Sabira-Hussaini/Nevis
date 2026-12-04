import { useTranslation } from "react-i18next";

import {
  PenLine,
  SpellCheck,
  FolderOpen,
  Languages,
} from "lucide-react";


export default function Features() {
  const { t } = useTranslation();

const features = [
  {
    icon: PenLine,
    title: t("landing.text3"),
    description:
      t("landing.text4"),
  },
  {
    icon: SpellCheck,
    title: t("landing.text5"),
    description:
      t("landing.text6"),
  },
  {
    icon: FolderOpen,
    title: t("landing.text7"),
    description:
      t("landing.text8"),
  },
  {
    icon: Languages,
    title: t("landing.text9"),
    description:
      t("landing.text10"),
  },
];

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="scroll-mt-24 border-y border-border bg-surface"
    >
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">

        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.18em] text-muted">
            {t("landing.text0")}
          </p>

          <h2
            id="features-heading"
            className="font-serif text-4xl font-normal tracking-tight text-primary lg:text-5xl"
          >
            {t("landing.text1")}
          </h2>

          <p className="mt-5 text-base leading-relaxed text-muted">
            {t("landing.text2")}
          </p>
        </div>

        <div className="mt-14 grid gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-y-0">
          {features.map(
            ({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="px-2 sm:px-6 lg:border-e lg:border-border lg:last:border-e-0"
              >
                <Icon
                  size={30}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="mb-5 text-[#A65F40]"
                />

                <h3 className="mb-3 text-lg font-medium text-primary">
                  {title}
                </h3>

                <p className="text-sm leading-7 text-muted">
                  {description}
                </p>
              </article>
            )
          )}
        </div>
      </div>
    </section>
  );
}
