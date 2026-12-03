
import { useRef, useState } from "react";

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
    label: "Overview",
    icon: LayoutDashboard,
    view: "overview",
    path: "/dashboard",
  },
  {
    label: "All documents",
    icon: Files,
    view: "all",
    path: "/dashboard?view=all",
  },
  {
    label: "Favorites",
    icon: Star,
    view: "favorites",
    path: "/dashboard?view=favorites",
  },
  {
    label: "Recent",
    icon: Clock3,
    view: "recent",
    path: "/dashboard?view=recent",
  },
  {
    label: "Trash",
    icon: Trash2,
    view: "trash",
    path: "/dashboard?view=trash",
  },
];

export default function Sidebar({
  isOpen,
  onClose,
}: SidebarProps) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const currentView =
    searchParams.get("view") || "overview";

  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");
  const creatingRef = useRef(false);

  async function handleCreateDocument() {
    if (creatingRef.current) return;

    creatingRef.current = true;
    setCreating(true);
    setError("");

    try {
      const document = await createDocument({
        title: "Untitled document",
        language: "en",
      });

      onClose();
      navigate(`/editor/${document.id}`);
    } catch {
      setError("Unable to create document. Please try again.");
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
          aria-label="Close sidebar"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 shrink-0 flex-col border-r border-border bg-[#EFEEE8] p-5 transition-transform lg:static lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-10 flex items-center justify-between">
          <Link
            to="/dashboard"
            onClick={onClose}
            className="font-serif text-4xl tracking-tight text-primary"
          >
            nevis<span className="text-accent">.</span>
          </Link>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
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
            <LoaderCircle size={19} className="animate-spin" />
          ) : (
            <Plus size={19} />
          )}

          {creating ? "Creating..." : "New document"}
        </button>

        {error && (
          <p role="alert" className="mt-3 text-xs text-red-700">
            {error}
          </p>
        )}

        <p className="mb-3 mt-10 px-3 text-[10px] font-semibold uppercase tracking-widest text-muted">
          Workspace
        </p>

        <nav
          aria-label="Workspace navigation"
          className="space-y-1"
        >
          {navigation.map(({ label, icon: Icon, view, path }) => {
            const active = currentView === view;

            return (
              <Link
                key={view}
                to={path}
                onClick={onClose}
                aria-current={active ? "page" : undefined}
                className={`flex w-full items-center gap-3 rounded-md px-3 py-3 text-left text-sm transition-colors ${
                  active
                    ? "bg-[#DCE5DC] font-medium text-primary"
                    : "text-muted hover:bg-primary/5 hover:text-primary"
                }`}
              >
                <Icon size={19} strokeWidth={1.7} />
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto border-t border-border pt-5">
          <button
            type="button"
            disabled
            className="flex w-full items-center gap-3 rounded-md px-3 py-3 text-sm text-muted disabled:opacity-60"
          >
            <Settings size={19} strokeWidth={1.7} />
            Settings
          </button>

          <p className="mt-5 px-3 text-xs text-muted">
            Nevis Workspace &middot; v0.1
          </p>
        </div>
      </aside>
    </>
  );
}
