
import { useState } from "react";

import {
  FilePlus2,
  LayoutTemplate,
  Files,
  ArrowUpRight,
  Search,
  Star,
  Pencil,
  Trash2,
  RotateCcw,
  X,
} from "lucide-react";

import {
  Link,
  useNavigate,
  useSearchParams,
} from "react-router-dom";

import WorkspaceLayout from "../components/workspace/WorkspaceLayout";
import { useAuth } from "../features/auth/useAuth";
import { useDocuments } from "../features/documents/useDocuments";

import type { Document } from "../features/documents/types";

const viewTitles: Record<string, string> = {
  overview: "Recent documents",
  all: "All documents",
  favorites: "Favorites",
  recent: "Recent documents",
  trash: "Trash",
};

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const requestedView = searchParams.get("view") || "overview";

  const view = Object.hasOwn(viewTitles, requestedView)
    ? requestedView
    : "overview";

  const [search, setSearch] = useState("");

  const [cutoff] = useState(
    () => Date.now() - 7 * 24 * 60 * 60 * 1000
  );
  const [renaming, setRenaming] = useState<Document | null>(null);
  const [newTitle, setNewTitle] = useState("");
  const [deleting, setDeleting] = useState<Document | null>(null);

  const {
    documents,
    trashedDocuments,
    loading,
    creating,
    busy,
    error,
    addDocument,
    refresh,
    renameDocument,
    toggleFavorite,
    trashDocument,
    recoverDocument,
    permanentlyDeleteDocument,
  } = useDocuments();

  const disabled = loading || creating || busy;

  const fullName = user?.user_metadata?.full_name;

  const firstName =
    typeof fullName === "string" && fullName.trim()
      ? fullName.trim().split(/\s+/)[0]
      : "writer";

  let visibleDocuments =
    view === "trash" ? trashedDocuments : documents;

  if (view === "favorites") {
    visibleDocuments = visibleDocuments.filter(
      (document) => document.is_favorite
    );
  }

  if (view === "recent") {
    

    visibleDocuments = visibleDocuments.filter(
      (document) =>
        new Date(document.updated_at).getTime() >= cutoff
    );
  }

  visibleDocuments = visibleDocuments.filter((document) =>
    document.title
      .toLowerCase()
      .includes(search.trim().toLowerCase())
  );

  if (view === "overview") {
    visibleDocuments = visibleDocuments.slice(0, 6);
  }

  async function handleCreateDocument() {
    if (disabled) return;

    const document = await addDocument({
      title: "Untitled document",
      language: "en",
    });

    if (document) {
      navigate(`/editor/${document.id}`);
    }
  }

  function openRename(document: Document) {
    setRenaming(document);
    setNewTitle(document.title);
  }

  async function handleRename() {
    if (!renaming || !newTitle.trim()) return;

    const success = await renameDocument(
      renaming.id,
      newTitle
    );

    if (success) {
      setRenaming(null);
    }
  }

  async function handleDelete() {
    if (!deleting) return;

    const success = await permanentlyDeleteDocument(
      deleting.id
    );

    if (success) {
      setDeleting(null);
    }
  }

  return (
    <WorkspaceLayout>
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:px-12 lg:py-14">

        {view === "overview" ? (
          <>
            <section>
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-muted">
                Your writing space
              </p>

              <h1 className="font-serif text-4xl font-normal tracking-tight text-primary sm:text-5xl">
                Welcome back, {firstName}.
              </h1>

              <p className="mt-4 text-base leading-relaxed text-muted">
                What would you like to write today?
              </p>
            </section>

            <section
              aria-label="Quick actions"
              className="mt-10 grid gap-4 sm:grid-cols-2"
            >
              <button
                type="button"
                onClick={handleCreateDocument}
                disabled={disabled}
                className="group rounded-xl border border-[#CCD7C9] bg-[#E5EBE2] p-6 text-left transition-colors hover:bg-[#DCE5DC] disabled:opacity-60 sm:p-8"
              >
                <div className="flex items-start justify-between">
                  <FilePlus2
                    size={32}
                    strokeWidth={1.4}
                    className="text-primary"
                  />

                  <ArrowUpRight
                    size={20}
                    className="text-primary/60 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </div>

                <h2 className="mt-8 font-serif text-2xl text-primary">
                  {creating ? "Creating..." : "Blank document"}
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Start from scratch and make room for your ideas.
                </p>
              </button>

              <button
                type="button"
                disabled
                className="rounded-xl border border-border bg-surface p-6 text-left disabled:cursor-not-allowed sm:p-8"
              >
                <div className="flex items-start justify-between">
                  <LayoutTemplate
                    size={32}
                    strokeWidth={1.4}
                    className="text-accent"
                  />

                  <span className="rounded-full border border-border px-3 py-1 text-[10px] text-muted">
                    Coming soon
                  </span>
                </div>

                <h2 className="mt-8 font-serif text-2xl text-primary">
                  Templates
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Find a starting point for your next piece of writing.
                </p>
              </button>
            </section>
          </>
        ) : (
          <section>
            <p className="mb-4 text-xs uppercase tracking-widest text-muted">
              Workspace
            </p>

            <h1 className="font-serif text-4xl text-primary">
              {viewTitles[view]}
            </h1>

            <p className="mt-3 text-sm text-muted">
              {view === "trash"
                ? "Restore documents or permanently remove them."
                : view === "favorites"
                  ? "Keep your important writing close."
                  : view === "recent"
                    ? "Documents edited in the last seven days."
                    : "A place for everything you write."}
            </p>
          </section>
        )}

        <section className="mt-12">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-serif text-2xl text-primary">
              {view === "overview" ? "Recent documents" : "Documents"}
            </h2>

            <span className="text-sm text-muted">
              {visibleDocuments.length}{" "}
              {visibleDocuments.length === 1
                ? "document"
                : "documents"}
            </span>
          </div>

          <div className="mb-6 flex items-center gap-3 rounded-lg border border-border bg-surface px-4 py-3 focus-within:border-primary">
            <Search size={18} className="text-muted" />

            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search your documents..."
              aria-label="Search documents"
              className="min-w-0 flex-1 bg-transparent text-sm outline-none"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="text-muted hover:text-primary"
              >
                <X size={16} />
              </button>
            )}
          </div>

          {error && (
            <div
              role="alert"
              className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >
              <p>{error}</p>

              <button
                type="button"
                disabled={disabled}
                onClick={() => void refresh()}
                className="underline disabled:opacity-50"
              >
                Refresh documents
              </button>
            </div>
          )}

          {loading ? (
            <div
              role="status"
              className="flex min-h-64 items-center justify-center rounded-xl border border-border bg-surface text-sm text-muted"
            >
              Loading your documents...
            </div>
          ) : visibleDocuments.length === 0 ? (
            <div className="flex min-h-64 flex-col items-center justify-center rounded-xl border border-dashed border-border bg-surface p-8 text-center">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-background">
                {view === "trash" ? (
                  <Trash2 size={28} className="text-muted" />
                ) : view === "favorites" ? (
                  <Star size={28} className="text-accent" />
                ) : (
                  <Files size={28} className="text-primary" />
                )}
              </div>

              <h3 className="font-serif text-2xl text-primary">
                {error
                  ? "Documents unavailable"
                  : search
                    ? "No matching documents"
                    : view === "trash"
                      ? "Your trash is empty"
                      : view === "favorites"
                        ? "No favorites yet"
                        : view === "recent"
                          ? "No recent documents"
                          : "A fresh start."}
              </h3>

              <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
                {error
                  ? "Please refresh and try again."
                  : search
                    ? "Try a different search term."
                    : view === "favorites"
                      ? "Star a document to find it here."
                      : view === "trash"
                        ? "Deleted documents will appear here."
                        : view === "recent"
                          ? "Recently edited documents will appear here."
                          : "Your documents will appear here once you start writing."}
              </p>

              {!error &&
                !search &&
                (view === "overview" || view === "all") && (
                  <button
                    type="button"
                    onClick={handleCreateDocument}
                    disabled={disabled}
                    className="mt-6 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-medium text-white hover:bg-primary-hover disabled:opacity-60"
                  >
                    <FilePlus2 size={16} />
                    Create a document
                  </button>
                )}
            </div>
          ) : (
            <div className="space-y-3">
              {visibleDocuments.map((document) => (
                <article
                  key={document.id}
                  className="flex flex-wrap items-center gap-4 rounded-lg border border-border bg-surface p-4 transition-colors hover:border-primary/30 sm:flex-nowrap sm:p-5"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-background">
                    <Files
                      size={23}
                      strokeWidth={1.4}
                      className="text-primary"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    {view === "trash" ? (
                      <h3
                        dir="auto"
                        className="truncate text-sm font-medium text-primary"
                      >
                        {document.title}
                      </h3>
                    ) : (
                      <Link
                        to={`/editor/${document.id}`}
                        dir="auto"
                        className="block truncate text-sm font-medium text-primary hover:underline sm:text-base"
                      >
                        {document.title}
                      </Link>
                    )}

                    <p className="mt-1 text-xs text-muted">
                      {view === "trash" ? "Deleted " : "Edited "}
                      {new Date(
                        view === "trash"
                          ? document.deleted_at || document.updated_at
                          : document.updated_at
                      ).toLocaleDateString()}
                    </p>
                  </div>

                  <span className="rounded-md border border-border px-2 py-1 text-xs uppercase text-muted">
                    {document.language}
                  </span>

                  <div className="flex items-center gap-1">
                    {view === "trash" ? (
                      <>
                        <button
                          type="button"
                          title="Restore document"
                          aria-label={`Restore ${document.title}`}
                          disabled={disabled}
                          onClick={() =>
                            void recoverDocument(document.id)
                          }
                          className="rounded-md p-2 text-primary hover:bg-primary/10 disabled:opacity-50"
                        >
                          <RotateCcw size={18} />
                        </button>

                        <button
                          type="button"
                          title="Delete permanently"
                          aria-label={`Permanently delete ${document.title}`}
                          disabled={disabled}
                          onClick={() => setDeleting(document)}
                          className="rounded-md p-2 text-red-700 hover:bg-red-50 disabled:opacity-50"
                        >
                          <Trash2 size={18} />
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          title={
                            document.is_favorite
                              ? "Remove from favorites"
                              : "Add to favorites"
                          }
                          aria-label={`Favorite ${document.title}`}
                          aria-pressed={document.is_favorite}
                          disabled={disabled}
                          onClick={() =>
                            void toggleFavorite(document)
                          }
                          className={`rounded-md p-2 transition-colors hover:bg-background disabled:opacity-50 ${
                            document.is_favorite
                              ? "text-accent"
                              : "text-muted"
                          }`}
                        >
                          <Star
                            size={18}
                            fill={
                              document.is_favorite
                                ? "currentColor"
                                : "none"
                            }
                          />
                        </button>

                        <button
                          type="button"
                          title="Rename document"
                          aria-label={`Rename ${document.title}`}
                          disabled={disabled}
                          onClick={() => openRename(document)}
                          className="rounded-md p-2 text-muted hover:bg-background hover:text-primary disabled:opacity-50"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          type="button"
                          title="Move to trash"
                          aria-label={`Move ${document.title} to trash`}
                          disabled={disabled}
                          onClick={() =>
                            void trashDocument(document.id)
                          }
                          className="rounded-md p-2 text-muted hover:bg-red-50 hover:text-red-700 disabled:opacity-50"
                        >
                          <Trash2 size={18} />
                        </button>

                        <Link
                          to={`/editor/${document.id}`}
                          title="Open document"
                          aria-label={`Open ${document.title}`}
                          className="rounded-md p-2 text-muted hover:bg-background hover:text-primary"
                        >
                          <ArrowUpRight size={18} />
                        </Link>
                      </>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}

          {view === "overview" && documents.length > 6 && (
            <Link
              to="/dashboard?view=all"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              View all documents
              <ArrowUpRight size={16} />
            </Link>
          )}
        </section>
      </div>

      {renaming && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/30 p-5">
          <form
            role="dialog"
            aria-modal="true"
            aria-labelledby="rename-heading"
            onSubmit={(event) => {
              event.preventDefault();
              void handleRename();
            }}
            className="w-full max-w-md rounded-xl border border-border bg-surface p-7 shadow-xl"
          >
            <h2
              id="rename-heading"
              className="font-serif text-2xl text-primary"
            >
              Rename document
            </h2>

            <p className="mt-2 text-sm text-muted">
              Give your writing a new title.
            </p>

            <input
              autoFocus
              value={newTitle}
              onChange={(event) =>
                setNewTitle(event.target.value)
              }
              aria-label="New document title"
              dir="auto"
              required
              className="mt-6 w-full rounded-md border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
            />

            {error && (
              <p role="alert" className="mt-3 text-sm text-red-700">
                {error}
              </p>
            )}

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                disabled={busy}
                onClick={() => setRenaming(null)}
                className="rounded-md border border-border px-4 py-2.5 text-sm text-muted"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={disabled || !newTitle.trim()}
                className="rounded-md bg-primary px-5 py-2.5 text-sm text-white hover:bg-primary-hover disabled:opacity-50"
              >
                {busy ? "Saving..." : "Save title"}
              </button>
            </div>
          </form>
        </div>
      )}

      {deleting && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/30 p-5">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-heading"
            className="w-full max-w-md rounded-xl border border-border bg-surface p-7 shadow-xl"
          >
            <Trash2 size={26} className="mb-4 text-red-700" />

            <h2
              id="delete-heading"
              className="font-serif text-2xl text-primary"
            >
              Delete permanently?
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-muted">
              "{deleting.title}" will be permanently deleted.
              This action cannot be undone.
            </p>

            {error && (
              <p role="alert" className="mt-3 text-sm text-red-700">
                {error}
              </p>
            )}

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                autoFocus
                disabled={busy}
                onClick={() => setDeleting(null)}
                className="rounded-md border border-border px-4 py-2.5 text-sm text-muted"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={disabled}
                onClick={() => void handleDelete()}
                className="rounded-md bg-red-700 px-5 py-2.5 text-sm text-white hover:bg-red-800 disabled:opacity-50"
              >
                {busy ? "Deleting..." : "Delete permanently"}
              </button>
            </div>
          </div>
        </div>
      )}
    </WorkspaceLayout>
  );
}

