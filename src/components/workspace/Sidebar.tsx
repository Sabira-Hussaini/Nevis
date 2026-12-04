
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import {
  LayoutDashboard,
  Files,
  Star,
  Clock3,
  Trash2,
  Settings,
  Plus,
  X,
  LoaderCircle,
} from "lucide-react";

import {
  Link,
  useNavigate,
  useSearchParams,
} from "react-router-dom";

import { createDocument } from "../../features/documents/documentService";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navigation = [
  {
    label: "workspace.overview",
    icon: LayoutDashboard,
    view: "overview",
    path: "/dashboard",
  },
  {
    label: "workspace.all",
    icon: Files,
    view: "all",
    path: "/dashboard?view=all",
  },
  {
    label: "workspace.favorites",
    icon: Star,
    view: "favorites",
    path: "/dashboard?view=favorites",
  },
  {
    label: "workspace.recent",
    icon: Clock3,
    view: "recent",
    path: "/dashboard?view=recent",
  },
  {
    label: "workspace.trash",
    icon: Trash2,
    view: "trash",
    path: "/dashboard?view=trash",
  },
];

export default function Sidebar({
  isOpen,
  onClose,
}: SidebarProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const currentView =
    searchParams.get("view") || "overview";

  const [creating, setCreating] = useState(false);
  const [error, setError] = useState(false);
  const creatingRef = useRef(false);

  async function handleCreateDocument() {
    if (creatingRef.current) return;

    creatingRef.current = true;
    setCreating(true);
    setError(false);

    try {
      const document = await createDocument({
        title: t("workspace.untitled"),
        language: "en",
      });

      onClose();
      navigate(`/editor/${document.id}`);
    } catch {
      setError(true);
    } finally {
      creatingRef.current = false;
      setCreating(false);
    }
  }

  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label={t("workspace.closeSidebar")}
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 start-0 z-50 flex w-64 shrink-0 flex-col overflow-y-auto border-e border-border bg-[#EFEEE8] p-5 transition-transform lg:static lg:translate-x-0 rtl:lg:translate-x-0 ${
          isOpen
            ? "visible translate-x-0"
            : "invisible -translate-x-full rtl:translate-x-full lg:visible"
        }`}
      >
        <div className="mb-10 flex items-center justify-between">
          <Link
            to="/dashboard"
            onClick={onClose}
            className="font-serif text-4xl font-normal tracking-tight text-primary rtl:tracking-normal"
          >
            {t("common.brand")}
            <span className="text-accent">.</span>
          </Link>

          <button
            type="button"
            onClick={onClose}
            aria-label={t("nav.closeMenu")}
            className="text-muted lg:hidden"
          >
            <X size={22} />
          </button>
        </div>

        <button
          type="button"
          onClick={handleCreateDocument}
          disabled={creating}
          aria-busy={creating}
          className="flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-primary-hover disabled:opacity-60"
        >
          {creating ? (
            <LoaderCircle
              size={19}
              className="animate-spin"
            />
          ) : (
            <Plus size={19} />
          )}

          {creating
            ? t("workspace.creating")
            : t("workspace.newDocument")}
        </button>

        {error && (
          <p
            role="alert"
            className="mt-3 text-xs text-red-700"
          >
            {t("workspace.createError")}
          </p>
        )}

        <p className="mb-3 mt-10 px-3 text-[10px] font-semibold uppercase tracking-widest text-muted rtl:tracking-normal">
          {t("workspace.workspace")}
        </p>

        <nav
          aria-label={t("workspace.navigation")}
          className="space-y-1"
        >
          {navigation.map(
            ({ label, icon: Icon, view, path }) => {
              const active = currentView === view;

              return (
                <Link
                  key={view}
                  to={path}
                  onClick={onClose}
                  aria-current={
                    active ? "page" : undefined
                  }
                  className={`flex w-full items-center gap-3 rounded-md px-3 py-3 text-start text-sm transition-colors ${
                    active
                      ? "bg-[#DCE5DC] font-medium text-primary"
                      : "text-muted hover:bg-primary/5 hover:text-primary"
                  }`}
                >
                  <Icon
                    size={19}
                    strokeWidth={1.7}
                  />
                  {t(label)}
                </Link>
              );
            }
          )}
        </nav>

        <div className="mt-auto border-t border-border pt-5">
          <button
            type="button"
            disabled
            className="flex w-full items-center gap-3 rounded-md px-3 py-3 text-sm text-muted disabled:opacity-60"
          >
            <Settings
              size={19}
              strokeWidth={1.7}
            />
            {t("workspace.settings")}
          </button>

          <p className="mt-5 px-3 text-xs text-muted">
            {t("workspace.version")} ·{" "}
            <bdi>v0.1</bdi>
          </p>
        </div>
      </aside>
    </>
  );
}
