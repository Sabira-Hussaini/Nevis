import ExportMenu from "../features/export/ExportMenu";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "../components/common/LanguageSwitcher";
import type { DocumentLanguage } from "../features/documents/types";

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
  const { t } = useTranslation();
  const [language, setLanguage] =
    useState<DocumentLanguage>(document.language);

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
            aria-label={t("editor.back")}
            title={t("editor.back")}
            className="shrink-0 rounded-md p-1 text-muted transition-colors hover:bg-background hover:text-primary"
          >
            <ArrowLeft size={20} className="rtl:rotate-180" />
          </button>

          {/* Brand */}
          <span className="shrink-0 font-serif text-2xl text-primary sm:text-3xl">
            {t("common.brand")}<span className="text-accent">.</span>
          </span>

          <div className="h-7 w-px shrink-0 bg-border" />

          {/* Document title */}
          <input
            value={title}
            onChange={(event) => {
              const value = event.target.value;

              setTitle(value);

              scheduleSave({
                title: value.trim() || t("workspace.untitled"),
              });
            }}
            aria-label={t("editor.title")}
            dir="auto"
            placeholder={t("workspace.untitled")}
            className="w-full min-w-0 max-w-xs rounded-md bg-transparent px-2 py-1 text-sm font-medium text-primary outline-none transition-colors hover:bg-background focus:bg-background"
          />
        </div>

        {/* Language controls */}
        <div className="flex flex-wrap items-center gap-2">
          <LanguageSwitcher />

          <ExportMenu
            documentId={document.id}
            title={title}
            language={language}
            getText={() =>
              window.document.querySelector<HTMLElement>(
                ".tiptap"
              )?.innerText ?? ""
            }
          />

          <select
            aria-label={t("editor.documentLanguage")}
            title={t("editor.documentLanguage")}
            value={language}
            onChange={(event) => {
              const value = event.target.value;

              if (
                value === "en" ||
                value === "prs" ||
                value === "ps"
              ) {
                setLanguage(value);
                scheduleSave({ language: value });
              }
            }}
            className="rounded-md border border-border bg-surface px-3 py-2 text-sm text-primary"
          >
            <option value="en">English</option>
            <option value="prs">دری</option>
            <option value="ps">پښتو</option>
            {language === "fa" && (
              <option value="fa">فارسی</option>
            )}
          </select>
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

              <span className="hidden sm:inline">{t("editor.saved")}</span>

              <span className="sm:hidden">{t("editor.savedShort")}</span>
            </>
          )}

          {status === "unsaved" && (
            <>
              <Cloud size={15} />

              <span>{t("editor.unsaved")}</span>
            </>
          )}

          {status === "saving" && (
            <>
              <LoaderCircle
                size={15}
                className="animate-spin"
              />

              <span>{t("editor.saving")}</span>
            </>
          )}

          {status === "error" && (
            <button
              type="button"
              onClick={() => void saveNow()}
              className="flex items-center gap-2 rounded-md px-2 py-1 text-red-700 transition-colors hover:bg-red-50"
            >
              <AlertCircle size={15} />

              <span>{t("editor.saveError")}</span>
            </button>
          )}
        </div>
      </header>

      {/* Writing workspace */}
      <RichTextEditor
        content={document.content}
        language={language}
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
      const { t } = useTranslation();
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
          setError("editor.trash");
          return;
        }

        setDocument(data);
      })
      .catch(() => {
        if (!cancelled) {
          setError("editor.openError");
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
          {t(error || "editor.notFound")}
        </h1>

        <p className="max-w-sm text-center text-sm leading-relaxed text-muted">
          {t("editor.returnMessage")}
        </p>

        <Link
          to="/dashboard"
          className="rounded-md bg-primary px-6 py-3 text-sm text-white transition-colors hover:bg-primary-hover"
        >
          {t("editor.backWorkspace")}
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
          {t("editor.opening")}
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
