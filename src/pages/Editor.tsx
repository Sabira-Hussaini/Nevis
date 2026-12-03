
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import {
  ArrowLeft,
  CheckCircle2,
  LoaderCircle,
  AlertCircle,
  Cloud,
} from "lucide-react";

import RichTextEditor from "../features/editor/RichTextEditor";
import { getDocument } from "../features/documents/documentService";
import { useAutoSave } from "../features/documents/useAutoSave";

import type {
  Document,
  DocumentContent,
} from "../features/documents/types";

function DocumentEditor({ document }: { document: Document }) {
  const navigate = useNavigate();

  const [title, setTitle] = useState(document.title);

  const { status, scheduleSave, saveNow } = useAutoSave(
    document.id
  );

  useEffect(() => {
    function handleBeforeUnload(event: BeforeUnloadEvent) {
      if (status !== "saved") {
        event.preventDefault();
        event.returnValue = "";
      }
    }

    window.addEventListener(
      "beforeunload",
      handleBeforeUnload
    );

    return () => {
      window.removeEventListener(
        "beforeunload",
        handleBeforeUnload
      );
    };
  }, [status]);

  async function handleBack() {
    if (status !== "saved") {
      await saveNow();
      return;
    }

    navigate("/dashboard");
  }

  return (
    <main className="flex h-dvh flex-col overflow-hidden bg-background">

      {/* Editor header */}
      <header className="flex shrink-0 flex-wrap items-center justify-between gap-4 border-b border-border bg-surface px-4 py-4 sm:px-8">

        {/* Navigation and document title */}
        <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-5">

          <button
            type="button"
            onClick={handleBack}
            aria-label="Back to dashboard"
            title="Back to dashboard"
            className="shrink-0 rounded-md p-1 text-muted transition-colors hover:bg-background hover:text-primary"
          >
            <ArrowLeft size={20} />
          </button>

          {/* Brand */}
          <span className="shrink-0 font-serif text-2xl text-primary sm:text-3xl">
            nevis<span className="text-accent">.</span>
          </span>

          <div className="h-7 w-px shrink-0 bg-border" />

          {/* Document title */}
          <input
            value={title}
            onChange={(event) => {
              const value = event.target.value;

              setTitle(value);

              scheduleSave({
                title: value.trim() || "Untitled document",
              });
            }}
            aria-label="Document title"
            dir="auto"
            placeholder="Untitled document"
            className="w-full min-w-0 max-w-xs rounded-md bg-transparent px-2 py-1 text-sm font-medium text-primary outline-none transition-colors hover:bg-background focus:bg-background"
          />
        </div>

        {/* Auto-save status */}
        <div
          role="status"
          aria-live="polite"
          className="flex shrink-0 items-center gap-2 text-xs text-muted"
        >
          {status === "saved" && (
            <>
              <CheckCircle2
                size={15}
                className="text-primary"
              />

              <span className="hidden sm:inline">
                All changes saved
              </span>

              <span className="sm:hidden">
                Saved
              </span>
            </>
          )}

          {status === "unsaved" && (
            <>
              <Cloud size={15} />

              <span>Unsaved changes</span>
            </>
          )}

          {status === "saving" && (
            <>
              <LoaderCircle
                size={15}
                className="animate-spin"
              />

              <span>Saving...</span>
            </>
          )}

          {status === "error" && (
            <button
              type="button"
              onClick={() => void saveNow()}
              className="flex items-center gap-2 rounded-md px-2 py-1 text-red-700 transition-colors hover:bg-red-50"
            >
              <AlertCircle size={15} />

              <span>Save failed · Retry</span>
            </button>
          )}
        </div>
      </header>

      {/* Writing workspace */}
      <RichTextEditor
        content={document.content}
        language={document.language}
        onChange={(content) => {
          scheduleSave({
            content: content as DocumentContent,
          });
        }}
      />
    </main>
  );
}

export default function Editor() {
  const { id } = useParams<{ id: string }>();

  return <DocumentLoader key={id} id={id} />;
}

function DocumentLoader({ id }: { id?: string }) {
  const [document, setDocument] =
    useState<Document | null>(null);

  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;

    let cancelled = false;

    getDocument(id)
      .then((data) => {
        if (cancelled) return;

        if (data.deleted_at) {
          setError("This document is in the trash.");
          return;
        }

        setDocument(data);
      })
      .catch(() => {
        if (!cancelled) {
          setError("Unable to open this document.");
        }
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  /* Error state */
  if (error || !id) {
    return (
      <main className="flex min-h-dvh flex-col items-center justify-center gap-5 bg-background px-6">

        <AlertCircle
          size={32}
          className="text-accent"
        />

        <h1 className="text-center font-serif text-3xl text-primary">
          {error || "Document not found"}
        </h1>

        <p className="max-w-sm text-center text-sm leading-relaxed text-muted">
          Return to your workspace to open another
          document or try again.
        </p>

        <Link
          to="/dashboard"
          className="rounded-md bg-primary px-6 py-3 text-sm text-white transition-colors hover:bg-primary-hover"
        >
          Back to workspace
        </Link>
      </main>
    );
  }

  /* Loading state */
  if (!document || document.id !== id) {
    return (
      <main className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-background">

        <LoaderCircle
          size={30}
          className="animate-spin text-primary"
        />

        <p
          role="status"
          className="text-sm text-muted"
        >
          Opening your document...
        </p>
      </main>
    );
  }

  return (
    <DocumentEditor
      key={document.id}
      document={document}
    />
  );
}
