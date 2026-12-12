import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Download } from "lucide-react";
import {
  claimExport,
  exportTXT,
  createWordBlob,
  downloadWord,
  preparePDF,
  type ExportFormat,
  type ExportQuota
} from "./exportService";

interface Props {
  documentId: string;
  title: string;
  language: string;
  getText: () => string;
}

export default function ExportMenu({
  documentId,
  title,
  language,
  getText
}: Props) {
  const { i18n } = useTranslation();
  const lang = i18n.language.split("-")[0];

  const labels = lang === "prs" || lang === "fa"
    ? {
        export: "دانلود",
        quota: "سه سند در ماه",
        busy: "در حال آماده سازی...",
        limit: "سهمیه ماهانه شما تمام شده است.",
        error: "دانلود ممکن نشد. دوباره تلاش کنید.",
        popup: "لطفاً پنجره چاپ را اجازه دهید.",
        empty: "سند خالی است.",
        used: "سند استفاده شده"
      }
    : lang === "ps"
    ? {
        export: "ښکته کول",
        quota: "په میاشت کې درې سندونه",
        busy: "چمتو کېږي...",
        limit: "میاشتنی حد پوره شوی دی.",
        error: "بیا هڅه وکړئ.",
        popup: "د چاپ کړکۍ ته اجازه ورکړئ.",
        empty: "سند تش دی.",
        used: "کارول شوي سندونه"
      }
    : {
        export: "Export",
        quota: "3 documents per month",
        busy: "Preparing...",
        limit: "Monthly export limit reached.",
        error: "Export failed. Please try again.",
        popup: "Please allow the print window.",
        empty: "The document is empty.",
        used: "documents used"
      };

  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [quota, setQuota] = useState<ExportQuota | null>(null);
  const running = useRef(false);

  async function handleExport(format: ExportFormat) {
    if (running.current) return;

    setMessage("");

    const text = getText();

    if (!text.trim()) {
      setMessage(labels.empty);
      return;
    }

    let popup: Window | null = null;

    if (format === "pdf") {
      popup = window.open("", "_blank");

      if (!popup) {
        setMessage(labels.popup);
        return;
      }

      popup.opener = null;
    }

    running.current = true;
    setBusy(true);

    try {
      const filename = title.trim() || "Nevis document";

      const wordBlob = format === "docx"
        ? await createWordBlob(filename, text, language)
        : null;

      const result = await claimExport(documentId);

      setQuota(result);

      if (!result.allowed) {
        popup?.close();
        setMessage(labels.limit);
        return;
      }

      if (format === "txt") {
        exportTXT(filename, text);
      }

      if (format === "docx" && wordBlob) {
        downloadWord(filename, wordBlob);
      }

      if (format === "pdf" && popup) {
        preparePDF(popup, filename, text, language);
      }

    } catch {
      popup?.close();
      setMessage(labels.error);
    } finally {
      running.current = false;
      setBusy(false);
    }
  }

  return (
    <div className="relative">
      <button
        type="button"
        aria-expanded={open}
        disabled={busy}
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:opacity-90 disabled:opacity-50"
      >
        <Download size={16} />
        {busy ? labels.busy : labels.export}
      </button>

      {open && (
        <div className="absolute end-0 top-full z-50 mt-2 w-64 max-w-[85vw] rounded-xl border border-border bg-surface p-4 shadow-xl">

          <h3 className="font-semibold text-primary">
            {labels.export}
          </h3>

          <p className="mt-1 text-xs text-muted">
            {labels.quota}
          </p>

          {quota && (
            <div className="my-3">
              <div className="h-2 overflow-hidden rounded-full bg-background">
                <div
                  className="h-full rounded-full bg-primary"
                  style={{
                    width: `${quota.used / quota.limit * 100}%`
                  }}
                />
              </div>

              <p className="mt-1 text-xs text-muted">
                {quota.used} / {quota.limit} {labels.used}
              </p>
            </div>
          )}

          <div className="mt-3 space-y-2">
            {([
              ["pdf", "PDF Document"],
              ["docx", "Microsoft Word"],
              ["txt", "Plain Text"]
            ] as const).map(([format, name]) => (
              <button
                key={format}
                type="button"
                disabled={busy}
                onClick={() => void handleExport(format)}
                className="flex w-full items-center justify-between rounded-lg border border-border px-3 py-3 text-sm text-primary hover:bg-background disabled:opacity-50"
              >
                <span>{name}</span>
                <Download size={15} />
              </button>
            ))}
          </div>

          {message && (
            <p role="alert" className="mt-3 text-xs text-red-700">
              {message}
            </p>
          )}
        </div>
      )}
    </div>
  );
}