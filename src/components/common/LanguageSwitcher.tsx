
import { Globe, ChevronDown } from "lucide-react";
import { useTranslation } from "react-i18next";
import { isUILanguage } from "../../i18n";

const languages = [
  { value: "en", label: "English" },
  { value: "prs", label: "دری" },
  { value: "ps", label: "پښتو" },
] as const;

export default function LanguageSwitcher() {
  const { t, i18n } = useTranslation();

  const currentLanguage = i18n.resolvedLanguage ?? "en";

  const language = isUILanguage(currentLanguage)
    ? currentLanguage
    : "en";

  return (
    <div className="relative inline-flex items-center">
      <Globe
        size={16}
        aria-hidden="true"
        className="pointer-events-none absolute start-3 text-muted"
      />

      <select
        aria-label={t("common.language")}
        value={language}
        onChange={(event) => {
          const nextLanguage = event.target.value;

          if (isUILanguage(nextLanguage)) {
            void i18n.changeLanguage(nextLanguage);
          }
        }}
        className="cursor-pointer appearance-none rounded-md border border-border bg-transparent py-2 ps-9 pe-8 text-sm font-medium text-foreground transition-colors hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-primary"
      >
        {languages.map(({ value, label }) => (
          <option
            key={value}
            value={value}
            lang={value}
            dir={value === "en" ? "ltr" : "rtl"}
          >
            {label}
          </option>
        ))}
      </select>

      <ChevronDown
        size={13}
        aria-hidden="true"
        className="pointer-events-none absolute end-3 text-muted"
      />
    </div>
  );
}
