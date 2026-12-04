
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import type { DocumentLanguage } from "../documents/types";

import {
  EditorContent,
  useEditor,
  useEditorState,
} from "@tiptap/react";

import type { JSONContent } from "@tiptap/react";
import type { Node as ProseMirrorNode } from "@tiptap/pm/model";

import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import TextAlign from "@tiptap/extension-text-align";
import CharacterCount from "@tiptap/extension-character-count";

import { Feather } from "lucide-react";

import EditorToolbar from "./EditorToolbar";
import AIAssistant from "../ai/components/AIAssistant";

import type { TextSelection } from "../ai/types";

import "./editor.css";

interface RichTextEditorProps {
  content?: JSONContent;
  onChange?: (content: JSONContent) => void;
  language?: DocumentLanguage;
}

interface AssistantContext {
  selection: TextSelection;
  snapshot: ProseMirrorNode;
  hasSelection: boolean;
}

export default function RichTextEditor({
  content,
  onChange,
  language = "en",
}: RichTextEditorProps) {
  const { t, i18n } = useTranslation();


  const [assistant, setAssistant] =
    useState<AssistantContext | null>(null);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
        },
      }),

      Placeholder.configure({
        placeholder:
          () => i18n.t("editor.placeholder"),
      }),

      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),

      CharacterCount,
    ],

    content: content ?? {
      type: "doc",
      content: [{ type: "paragraph" }],
    },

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

    onUpdate: ({ editor }) => {
      onChange?.(editor.getJSON());
    },
  });

  useEffect(() => {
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

  const counts = useEditorState({
    editor,
    selector: ({ editor }) => ({
      words:
        editor?.storage.characterCount.words() ?? 0,

      characters:
        editor?.storage.characterCount.characters() ?? 0,
    }),
  });

  function refreshAssistantContext(
    forceEntireDocument = false
  ) {
    if (!editor) return;

    const { from, to, empty } =
      editor.state.selection;

    const selectedText =
      editor.state.doc.textBetween(from, to, "\n");

    const hasSelection =
      !forceEntireDocument &&
      !empty &&
      Boolean(selectedText.trim());

    setAssistant({
      selection: {
        from: hasSelection ? from : 0,

        to: hasSelection
          ? to
          : editor.state.doc.content.size,

        text: hasSelection
          ? selectedText
          : editor.getText(),
      },

      snapshot: editor.state.doc,
      hasSelection,
    });
  }

  function applySuggestion(
    text: string,
    mode: "replace" | "insert"
  ): boolean {
    if (!editor || !assistant || !text.trim()) {
      return false;
    }

    // Protect against stale document context.
    if (!editor.state.doc.eq(assistant.snapshot)) {
      return false;
    }

    const { from, to } = assistant.selection;

    const paragraphs: JSONContent[] = text
      .split(/\r?\n/)
      .map((line) => ({
        type: "paragraph",
        content: line
          ? [{ type: "text", text: line }]
          : [],
      }));

    let applied: boolean;

    if (mode === "replace") {
      if (!assistant.hasSelection) {
        const confirmed = window.confirm(
          t("editor.confirmReplace")
        );

        if (!confirmed) return false;

        applied = editor
          .chain()
          .focus()
          .setContent(
            {
              type: "doc",
              content: paragraphs,
            },
            { emitUpdate: true }
          )
          .run();
      } else {
        const replacement: JSONContent | JSONContent[] =
          paragraphs.length === 1
            ? { type: "text", text }
            : paragraphs;

        applied = editor
          .chain()
          .focus()
          .insertContentAt(
            { from, to },
            replacement
          )
          .run();
      }
    } else {
      const position = assistant.hasSelection
        ? to
        : editor.state.doc.content.size;

      applied = editor
        .chain()
        .focus()
        .insertContentAt(position, paragraphs)
        .run();
    }

    if (applied) {
      // Refresh the snapshot after a successful edit.
      refreshAssistantContext(true);
    }

    return applied;
  }

  if (!editor) {
    return (
      <div
        role="status"
        className="py-20 text-center text-muted"
      >
        {t("editor.preparing")}
      </div>
    );
  }

  return (
    <div className="nevis-workspace flex min-h-0 flex-1 flex-col overflow-hidden">

      {/* Formatting controls */}
      <div className="shrink-0 border-b border-border bg-surface">
        <div className="flex items-center justify-between gap-3 px-5 py-2.5">

          <span className="text-xs text-muted">
            {t("editor.writingSpace")}
          </span>

          <button
            type="button"
            aria-expanded={Boolean(assistant)}
            onMouseDown={(event) =>
              event.preventDefault()
            }
            onClick={() => {
              if (assistant) {
                setAssistant(null);
              } else {
                refreshAssistantContext();
              }
            }}
            className={`inline-flex items-center gap-2 rounded-md border px-4 py-2 text-xs font-medium transition-colors ${
              assistant
                ? "border-primary bg-[#E5EBE2] text-primary"
                : "border-border text-primary hover:bg-background"
            }`}
          >
            <Feather size={16} strokeWidth={1.7} />
            {t("editor.assistant")}
          </button>
        </div>

        <EditorToolbar editor={editor} />
      </div>

      {/* Workspace */}
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden lg:flex-row">

        {/* Independently scrollable editor */}
        <div
          className={`min-h-0 min-w-0 flex-1 overflow-y-auto overscroll-contain bg-background px-4 py-6 sm:px-8 lg:py-10 ${
            assistant
              ? "hidden lg:block"
              : "block"
          }`}
        >
          <div className="mx-auto min-h-[700px] max-w-[850px] rounded-sm border border-border bg-surface shadow-sm">
            <EditorContent editor={editor} />
          </div>
        </div>

        {/* AI Assistant */}
        {assistant && (
          <AIAssistant
            text={assistant.selection.text}
            language={language}
            hasSelection={assistant.hasSelection}
            onClose={() => setAssistant(null)}
            onRefresh={() =>
              refreshAssistantContext()
            }
            onApply={applySuggestion}
          />
        )}
      </div>

      {/* Fixed document status */}
      <footer className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-border bg-surface px-5 py-3 text-xs text-muted">
        <span aria-live="polite">
          {t("editor.words", { count: counts?.words ?? 0 })} &middot;{" "}
          {t("editor.characters", { count: counts?.characters ?? 0 })}
        </span>

        <span>
          {language === "en"
            ? "English"
            : language === "fa"
              ? "Persian"
              : language === "ps" ? "پښتو" : "دری"}

          {" "}&middot;{" "}

          {language === "en" ? "LTR" : "RTL"}
        </span>
      </footer>
    </div>
  );
}

