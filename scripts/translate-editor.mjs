import fs from "node:fs";

const read = (path) =>
  fs.readFileSync(path, "utf8").replace(/\r\n/g, "\n");

const updates = new Map();

function replace(code, oldText, newText) {
  if (!code.includes(oldText)) {
    throw new Error("Text not found: " + oldText);
  }

  return code.replaceAll(oldText, newText);
}

const translations = {
  en: {
    back: "Back to dashboard",
    title: "Document title",
    saved: "All changes saved",
    savedShort: "Saved",
    unsaved: "Unsaved changes",
    saving: "Saving...",
    saveError: "Save failed · Retry",
    trash: "This document is in the trash.",
    openError: "Unable to open this document.",
    notFound: "Document not found",
    returnMessage: "Return to your workspace to open another document or try again.",
    backWorkspace: "Back to workspace",
    opening: "Opening your document...",
    placeholder: "Every great idea begins with a few words...",
    content: "Document content",
    preparing: "Preparing your writing space...",
    writingSpace: "Writing space",
    assistant: "AI Assistant",
    confirmReplace: "Replace the entire document with this suggestion?",
    words: "{{count}} words",
    characters: "{{count}} characters",
    documentLanguage: "Document language",
    formatting: "Text formatting",
    undo: "Undo",
    redo: "Redo",
    paragraph: "Paragraph",
    heading1: "Heading 1",
    heading2: "Heading 2",
    heading3: "Heading 3",
    bold: "Bold",
    italic: "Italic",
    underline: "Underline",
    strike: "Strikethrough",
    bulletList: "Bullet list",
    orderedList: "Numbered list",
    quote: "Blockquote",
    alignLeft: "Align left",
    alignCenter: "Align center",
    alignRight: "Align right"
  },

  prs: {
    back: "بازگشت به فضای کاری",
    title: "عنوان سند",
    saved: "تمام تغییرات ذخیره شد",
    savedShort: "ذخیره شد",
    unsaved: "تغییرات ذخیره‌نشده",
    saving: "در حال ذخیره...",
    saveError: "ذخیره ناموفق بود · تلاش دوباره",
    trash: "این سند در سطل زباله است.",
    openError: "باز کردن سند ممکن نشد.",
    notFound: "سند پیدا نشد",
    returnMessage: "به فضای کاری برگردید و سند دیگری را باز کنید یا دوباره تلاش کنید.",
    backWorkspace: "بازگشت به فضای کاری",
    opening: "در حال باز کردن سند...",
    placeholder: "هر اندیشه بزرگ با چند واژه آغاز می‌شود...",
    content: "محتوای سند",
    preparing: "فضای نوشتن شما آماده می‌شود...",
    writingSpace: "فضای نوشتن",
    assistant: "دستیار هوش مصنوعی",
    confirmReplace: "آیا می‌خواهید تمام سند را با این پیشنهاد جایگزین کنید؟",
    words: "{{count}} واژه",
    characters: "{{count}} نویسه",
    documentLanguage: "زبان سند",
    formatting: "قالب‌بندی متن",
    undo: "بازگرداندن",
    redo: "انجام دوباره",
    paragraph: "پاراگراف",
    heading1: "عنوان ۱",
    heading2: "عنوان ۲",
    heading3: "عنوان ۳",
    bold: "درشت",
    italic: "مایل",
    underline: "زیرخط",
    strike: "خط‌خورده",
    bulletList: "فهرست نشانه‌دار",
    orderedList: "فهرست شماره‌دار",
    quote: "نقل قول",
    alignLeft: "چپ‌چین",
    alignCenter: "وسط‌چین",
    alignRight: "راست‌چین"
  },

  ps: {
    back: "کاري ځای ته ستنېدل",
    title: "د سند سرلیک",
    saved: "ټول بدلونونه خوندي شول",
    savedShort: "خوندي شو",
    unsaved: "ناخوندي بدلونونه",
    saving: "خوندي کېږي...",
    saveError: "خوندي نه شو · بیا هڅه وکړئ",
    trash: "دا سند د کثافاتو په ځای کې دی.",
    openError: "سند پرانیستل نه شو.",
    notFound: "سند ونه موندل شو",
    returnMessage: "خپل کاري ځای ته ستانه شئ او بل سند پرانیزئ یا بیا هڅه وکړئ.",
    backWorkspace: "کاري ځای ته ستنېدل",
    opening: "ستاسې سند پرانیستل کېږي...",
    placeholder: "هر ستر فکر له څو کلمو پیلېږي...",
    content: "د سند منځپانګه",
    preparing: "ستاسې د لیکلو ځای چمتو کېږي...",
    writingSpace: "د لیکلو ځای",
    assistant: "د مصنوعي ځیرکتیا مرستیال",
    confirmReplace: "ایا غواړئ ټول سند په دې وړاندیز بدل کړئ؟",
    words: "{{count}} کلمې",
    characters: "{{count}} توري",
    documentLanguage: "د سند ژبه",
    formatting: "د متن بڼه",
    undo: "بېرته ګرځول",
    redo: "بیا ترسره کول",
    paragraph: "پراګراف",
    heading1: "سرلیک ۱",
    heading2: "سرلیک ۲",
    heading3: "سرلیک ۳",
    bold: "پنډ",
    italic: "مایل",
    underline: "لاندې کرښه",
    strike: "پر متن کرښه",
    bulletList: "نښه لرونکی لړلیک",
    orderedList: "شمېره لرونکی لړلیک",
    quote: "نقل قول",
    alignLeft: "کیڼ لوري ته",
    alignCenter: "منځ ته",
    alignRight: "ښي لوري ته"
  }
};

// Locale files

for (const [lang, editor] of Object.entries(translations)) {
  const path = `src/i18n/locales/${lang}.json`;
  const locale = JSON.parse(read(path));

  locale.editor = editor;

  updates.set(path, JSON.stringify(locale, null, 2) + "\n");
}

// Editor Toolbar

{
  const path = "src/features/editor/EditorToolbar.tsx";
  let code = read(path);

  code =
    'import { useTranslation } from "react-i18next";\n' +
    code;

  code = replace(
    code,
    "  const state = useEditorState({",
    '  const { t } = useTranslation();\n\n  const state = useEditorState({'
  );

  const labels = [
    "undo", "redo", "paragraph",
    "heading1", "heading2", "heading3",
    "bold", "italic", "underline", "strike",
    "bulletList", "orderedList", "quote",
    "alignLeft", "alignCenter", "alignRight"
  ];

  for (const key of labels) {
    code = replace(
      code,
      `label: "${translations.en[key]}"`,
      `label: t("editor.${key}")`
    );
  }

  code = replace(
    code,
    'aria-label="Text formatting"',
    'aria-label={t("editor.formatting")}'
  );

  code = replace(
    code,
    "border-r border-border pr-2",
    "border-e border-border pe-2"
  );

  updates.set(path, code);
}

// Rich Text Editor

{
  const path = "src/features/editor/RichTextEditor.tsx";
  let code = read(path);

  code = replace(
    code,
    'import { useState } from "react";',
    `import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import type { DocumentLanguage } from "../documents/types";`
  );

  code = replace(
    code,
    'language?: "en" | "fa" | "prs";',
    "language?: DocumentLanguage;"
  );

  code = replace(
    code,
    "  const [assistant, setAssistant] =",
    `  const { t, i18n } = useTranslation();
  const translation = useRef(t);

  useEffect(() => {
    translation.current = t;
  }, [t]);

  const [assistant, setAssistant] =`
  );

  code = replace(
    code,
    '"Every great idea begins with a few words..."',
    '() => translation.current("editor.placeholder")'
  );

  code = replace(
    code,
    '"aria-label": "Document content"',
    '"aria-label": t("editor.content")'
  );

  code = replace(
    code,
    "  const counts = useEditorState({",
    `  useEffect(() => {
    if (!editor) return;

    editor.setOptions({
      editorProps: {
        attributes: {
          class: "nevis-editor",
          role: "textbox",
          "aria-label": t("editor.content"),
          "aria-multiline": "true",
          lang: language,
          dir: language === "en" ? "ltr" : "rtl",
        },
      },
    });

    editor.view.dispatch(
      editor.state.tr.setMeta("addToHistory", false)
    );
  }, [editor, language, t, i18n.resolvedLanguage]);

  const counts = useEditorState({`
  );

  code = replace(
    code,
    '"Replace the entire document with this suggestion?"',
    't("editor.confirmReplace")'
  );

  code = replace(
    code,
    "Preparing your writing space...",
    '{t("editor.preparing")}'
  );

  code = replace(
    code,
    "Writing space\n",
    '{t("editor.writingSpace")}\n'
  );

  code = replace(
    code,
    "AI Assistant\n",
    '{t("editor.assistant")}\n'
  );

  code = replace(
    code,
    "{counts?.words ?? 0} words",
    '{t("editor.words", { count: counts?.words ?? 0 })}'
  );

  code = replace(
    code,
    "{counts?.characters ?? 0} characters",
    '{t("editor.characters", { count: counts?.characters ?? 0 })}'
  );

  code = replace(
    code,
    ': "Dari"}',
    ': language === "ps" ? "پښتو" : "دری"}'
  );

  updates.set(path, code);
}

// Editor Page

{
  const path = "src/pages/Editor.tsx";
  let code = read(path);

  code =
    `import { useTranslation } from "react-i18next";
import LanguageSwitcher from "../components/common/LanguageSwitcher";
import type { DocumentLanguage } from "../features/documents/types";
` + code;

  code = replace(
    code,
    "  const navigate = useNavigate();",
    `  const navigate = useNavigate();
  const { t } = useTranslation();
  const [language, setLanguage] =
    useState<DocumentLanguage>(document.language);`
  );

  code = replace(
    code,
    'aria-label="Back to dashboard"',
    'aria-label={t("editor.back")}'
  );

  code = replace(
    code,
    'title="Back to dashboard"',
    'title={t("editor.back")}'
  );

  code = replace(
    code,
    "<ArrowLeft size={20} />",
    '<ArrowLeft size={20} className="rtl:rotate-180" />'
  );

  code = replace(
    code,
    'nevis<span className="text-accent">',
    '{t("common.brand")}<span className="text-accent">'
  );

  code = replace(
    code,
    'value.trim() || "Untitled document"',
    'value.trim() || t("workspace.untitled")'
  );

  code = replace(
    code,
    'aria-label="Document title"',
    'aria-label={t("editor.title")}'
  );

  code = replace(
    code,
    'placeholder="Untitled document"',
    'placeholder={t("workspace.untitled")}'
  );

  code = replace(
    code,
    "{/* Auto-save status */}",
    `{/* Language controls */}
        <div className="flex flex-wrap items-center gap-2">
          <LanguageSwitcher />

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

        {/* Auto-save status */}`
  );

  const statusKeys = [
    "saved",
    "savedShort",
    "unsaved",
    "saving",
    "saveError"
  ];

  for (const key of statusKeys) {
    const value = translations.en[key]
      .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    const pattern = new RegExp(
      ">\\s*" + value + "\\s*<",
      "g"
    );

    if (!pattern.test(code)) {
      throw new Error("Status not found: " + key);
    }

    code = code.replace(
      pattern,
      `>{t("editor.${key}")}<`
    );
  }

  code = replace(
    code,
    "language={document.language}",
    "language={language}"
  );

  code = replace(
    code,
    "function DocumentLoader({ id }: { id?: string }) {",
    `function DocumentLoader({ id }: { id?: string }) {
      const { t } = useTranslation();`
  );

  code = replace(
    code,
    'setError("This document is in the trash.")',
    'setError("editor.trash")'
  );

  code = replace(
    code,
    'setError("Unable to open this document.")',
    'setError("editor.openError")'
  );

  code = replace(
    code,
    '{error || "Document not found"}',
    '{t(error || "editor.notFound")}'
  );

  code = code.replace(
    /Return to your workspace to open another\s+document or try again\./,
    '{t("editor.returnMessage")}'
  );

  code = replace(
    code,
    "Back to workspace\n",
    '{t("editor.backWorkspace")}\n'
  );

  code = replace(
    code,
    "Opening your document...",
    '{t("editor.opening")}'
  );

  updates.set(path, code);
}

// Write only after validation

for (const path of updates.keys()) {
  if (fs.existsSync(path + ".editor.bak")) {
    throw new Error("Backup already exists: " + path);
  }
}

for (const [path, code] of updates) {
  fs.copyFileSync(path, path + ".editor.bak");
  fs.writeFileSync(path, code, "utf8");
  console.log("Updated:", path);
}

console.log("Editor localization files updated.");