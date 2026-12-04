import { useTranslation } from "react-i18next";

import type { Editor } from "@tiptap/react";
import { useEditorState } from "@tiptap/react";

import {
  Undo2,
  Redo2,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  List,
  ListOrdered,
  Quote,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Heading1,
  Heading2,
  Heading3,
  Pilcrow,
} from "lucide-react";

interface EditorToolbarProps {
  editor: Editor;
}

export default function EditorToolbar({
  editor,
}: EditorToolbarProps) {
  const { t } = useTranslation();

  const state = useEditorState({
    editor,
    selector: ({ editor }) => ({
      bold: editor.isActive("bold"),
      italic: editor.isActive("italic"),
      underline: editor.isActive("underline"),
      strike: editor.isActive("strike"),
      paragraph: editor.isActive("paragraph"),
      heading1: editor.isActive("heading", { level: 1 }),
      heading2: editor.isActive("heading", { level: 2 }),
      heading3: editor.isActive("heading", { level: 3 }),
      bulletList: editor.isActive("bulletList"),
      orderedList: editor.isActive("orderedList"),
      blockquote: editor.isActive("blockquote"),
      left: editor.isActive({ textAlign: "left" }),
      center: editor.isActive({ textAlign: "center" }),
      right: editor.isActive({ textAlign: "right" }),
      canUndo: editor.can().undo(),
      canRedo: editor.can().redo(),
    }),
  });

  const groups = [
    [
      {
        label: t("editor.undo"),
        icon: Undo2,
        disabled: !state.canUndo,
        action: () => editor.chain().focus().undo().run(),
      },
      {
        label: t("editor.redo"),
        icon: Redo2,
        disabled: !state.canRedo,
        action: () => editor.chain().focus().redo().run(),
      },
    ],
    [
      {
        label: t("editor.paragraph"),
        icon: Pilcrow,
        active: state.paragraph,
        action: () =>
          editor.chain().focus().setParagraph().run(),
      },
      {
        label: t("editor.heading1"),
        icon: Heading1,
        active: state.heading1,
        action: () =>
          editor.chain().focus().toggleHeading({ level: 1 }).run(),
      },
      {
        label: t("editor.heading2"),
        icon: Heading2,
        active: state.heading2,
        action: () =>
          editor.chain().focus().toggleHeading({ level: 2 }).run(),
      },
      {
        label: t("editor.heading3"),
        icon: Heading3,
        active: state.heading3,
        action: () =>
          editor.chain().focus().toggleHeading({ level: 3 }).run(),
      },
    ],
    [
      {
        label: t("editor.bold"),
        icon: Bold,
        active: state.bold,
        action: () =>
          editor.chain().focus().toggleBold().run(),
      },
      {
        label: t("editor.italic"),
        icon: Italic,
        active: state.italic,
        action: () =>
          editor.chain().focus().toggleItalic().run(),
      },
      {
        label: t("editor.underline"),
        icon: Underline,
        active: state.underline,
        action: () =>
          editor.chain().focus().toggleUnderline().run(),
      },
      {
        label: t("editor.strike"),
        icon: Strikethrough,
        active: state.strike,
        action: () =>
          editor.chain().focus().toggleStrike().run(),
      },
    ],
    [
      {
        label: t("editor.bulletList"),
        icon: List,
        active: state.bulletList,
        action: () =>
          editor.chain().focus().toggleBulletList().run(),
      },
      {
        label: t("editor.orderedList"),
        icon: ListOrdered,
        active: state.orderedList,
        action: () =>
          editor.chain().focus().toggleOrderedList().run(),
      },
      {
        label: t("editor.quote"),
        icon: Quote,
        active: state.blockquote,
        action: () =>
          editor.chain().focus().toggleBlockquote().run(),
      },
    ],
    [
      {
        label: t("editor.alignLeft"),
        icon: AlignLeft,
        active: state.left,
        action: () =>
          editor.chain().focus().setTextAlign("left").run(),
      },
      {
        label: t("editor.alignCenter"),
        icon: AlignCenter,
        active: state.center,
        action: () =>
          editor.chain().focus().setTextAlign("center").run(),
      },
      {
        label: t("editor.alignRight"),
        icon: AlignRight,
        active: state.right,
        action: () =>
          editor.chain().focus().setTextAlign("right").run(),
      },
    ],
  ];

  return (
    <div
      role="group"
      aria-label={t("editor.formatting")}
      className="flex flex-wrap items-center gap-2 border-b border-border bg-surface px-4 py-3"
    >
      {groups.map((group, index) => (
        <div
          key={index}
          className="flex items-center gap-1 border-e border-border pe-2 last:border-0"
        >
          {group.map((item) => {
            const Icon = item.icon;

            const active =
              "active" in item && item.active;

            const disabled =
              "disabled" in item && item.disabled;

            return (
              <button
                key={item.label}
                type="button"
                title={item.label}
                aria-label={item.label}
                aria-pressed={
                  "active" in item ? !!active : undefined
                }
                disabled={!!disabled}
                onMouseDown={(event) =>
                  event.preventDefault()
                }
                onClick={item.action}
                className={`flex h-9 w-9 items-center justify-center rounded-md transition-colors disabled:opacity-30 ${
                  active
                    ? "bg-primary/10 text-primary"
                    : "text-muted hover:bg-background hover:text-primary"
                }`}
              >
                <Icon size={18} strokeWidth={1.7} />
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
