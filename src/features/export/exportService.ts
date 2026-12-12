import { supabase } from "../../lib/supabase";

export type ExportFormat = "pdf" | "docx" | "txt";

export interface ExportQuota {
  allowed: boolean;
  used: number;
  remaining: number;
  limit: number;
}

export async function claimExport(
  documentId: string
): Promise<ExportQuota> {
  const { data, error } = await supabase.rpc(
    "claim_document_export",
    { p_document_id: documentId }
  );

  if (error) {
    throw new Error("export.error");
  }

  if (
    !data ||
    typeof data.allowed !== "boolean" ||
    typeof data.remaining !== "number"
  ) {
    throw new Error("export.error");
  }

  return data as ExportQuota;
}

function safeFilename(title: string): string {
  return title
    .replace(/[<>:"/\\|?*]/g, "_")
    .split("")
    .map(char => char.charCodeAt(0) < 32 ? "_" : char)
    .join("")
    .trim()
    .slice(0, 100) || "Nevis-document";
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;

  document.body.appendChild(link);
  link.click();
  link.remove();

  window.setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 30000);
}

export function exportTXT(
  title: string,
  text: string
) {
  const blob = new Blob(
    ["\uFEFF", title, "\n\n", text],
    { type: "text/plain;charset=utf-8" }
  );

  downloadBlob(
    blob,
    `${safeFilename(title)}.txt`
  );
}

export async function createWordBlob(
  title: string,
  text: string,
  language: string
): Promise<Blob> {
  const {
    Document,
    Packer,
    Paragraph,
    TextRun,
    AlignmentType,
    HeadingLevel
  } = await import("docx");

  const rtl = ["fa", "prs", "ps"].includes(language);

  const alignment = rtl
    ? AlignmentType.RIGHT
    : AlignmentType.LEFT;

  const doc = new Document({
    creator: "Nevis",
    title,
    sections: [{
      children: [
        new Paragraph({
          heading: HeadingLevel.TITLE,
          alignment,
          bidirectional: rtl,
          children: [
            new TextRun({
              text: title,
              bold: true,
              rightToLeft: rtl,
              font: "Arial",
              size: 36
            })
          ]
        }),
        ...text.split(/\r?\n/).map(
          line => new Paragraph({
            alignment,
            bidirectional: rtl,
            spacing: { after: 120 },
            children: [
              new TextRun({
                text: line,
                rightToLeft: rtl,
                font: "Arial",
                size: 24
              })
            ]
          })
        )
      ]
    }]
  });

  return Packer.toBlob(doc);
}

export function downloadWord(
  title: string,
  blob: Blob
) {
  downloadBlob(
    blob,
    `${safeFilename(title)}.docx`
  );
}

export function preparePDF(
  target: Window,
  title: string,
  text: string,
  language: string
) {
  const doc = target.document;
  const rtl = ["fa", "prs", "ps"].includes(language);

  doc.title = safeFilename(title);
  doc.documentElement.lang = language;
  doc.documentElement.dir = rtl ? "rtl" : "ltr";

  const style = doc.createElement("style");

  style.textContent = `
    @page {
      size: A4;
      margin: 22mm;
    }

    body {
      font-family: Arial, sans-serif;
      color: #222;
      font-size: 12pt;
      line-height: 1.8;
    }

    h1 {
      font-size: 22pt;
      margin-bottom: 24px;
      color: #234C42;
    }

    article {
      white-space: pre-wrap;
      overflow-wrap: anywhere;
    }
  `;

  doc.head.appendChild(style);

  const heading = doc.createElement("h1");
  heading.textContent = title;

  const article = doc.createElement("article");
  article.textContent = text;

  doc.body.replaceChildren(heading, article);

  target.focus();
  target.addEventListener("afterprint", () => {
    target.close();
  }, { once: true });

  target.print();
}