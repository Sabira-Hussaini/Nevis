
import { Menu, Search, LogOut } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

import { useAuth } from "../../features/auth/useAuth";
import LanguageSwitcher from "../common/LanguageSwitcher";

interface WorkspaceHeaderProps {
  onMenuClick: () => void;
}

export default function WorkspaceHeader({
  onMenuClick,
}: WorkspaceHeaderProps) {
  const { t } = useTranslation();
  const { signOut } = useAuth();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  async function handleLogout() {
    if (loading) return;

    setLoading(true);
    setError(false);

    try {
      await signOut();
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <header className="border-b border-border bg-background px-4 py-4 sm:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3">

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onMenuClick}
            aria-label={t("nav.openMenu")}
            className="text-primary lg:hidden"
          >
            <Menu size={23} />
          </button>

          <p className="hidden text-sm font-medium text-primary sm:block">
            {t("workspace.myWorkspace")}
          </p>
        </div>

        <div className="flex items-center gap-3 sm:gap-5">

          <LanguageSwitcher />

          <button
            type="button"
            disabled
            aria-label={t("workspace.search")}
            className="hidden text-muted disabled:opacity-60 sm:block"
          >
            <Search size={20} />
          </button>

          <button
            type="button"
            onClick={handleLogout}
            disabled={loading}
            aria-label={
              loading
                ? t("workspace.loggingOut")
                : t("workspace.logout")
            }
            className="flex items-center gap-2 text-sm text-muted hover:text-primary disabled:opacity-60"
          >
            <LogOut
              size={18}
              className="rtl:rotate-180"
            />

            <span className="hidden sm:inline">
              {loading
                ? t("workspace.loggingOut")
                : t("workspace.logout")}
            </span>
          </button>
        </div>
      </div>

      {error && (
        <p
          role="alert"
          className="mt-2 text-sm text-red-700"
        >
          {t("workspace.logoutError")}
        </p>
      )}
    </header>
  );
}
