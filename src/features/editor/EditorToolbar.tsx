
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
        label: "Undo",
        icon: Undo2,
        disabled: !state.canUndo,
        action: () => editor.chain().focus().undo().run(),
      },
      {
        label: "Redo",
        icon: Redo2,
        disabled: !state.canRedo,
        action: () => editor.chain().focus().redo().run(),
      },
    ],
    [
      {
        label: "Paragraph",
        icon: Pilcrow,
        active: state.paragraph,
        action: () =>
          editor.chain().focus().setParagraph().run(),
      },
      {
        label: "Heading 1",
        icon: Heading1,
        active: state.heading1,
        action: () =>
          editor.chain().focus().toggleHeading({ level: 1 }).run(),
      },
      {
        label: "Heading 2",
        icon: Heading2,
        active: state.heading2,
        action: () =>
          editor.chain().focus().toggleHeading({ level: 2 }).run(),
      },
      {
        label: "Heading 3",
        icon: Heading3,
        active: state.heading3,
        action: () =>
          editor.chain().focus().toggleHeading({ level: 3 }).run(),
      },
    ],
    [
      {
        label: "Bold",
        icon: Bold,
        active: state.bold,
        action: () =>
          editor.chain().focus().toggleBold().run(),
      },
      {
        label: "Italic",
        icon: Italic,
        active: state.italic,
        action: () =>
          editor.chain().focus().toggleItalic().run(),
      },
      {
        label: "Underline",
        icon: Underline,
        active: state.underline,
        action: () =>
          editor.chain().focus().toggleUnderline().run(),
      },
      {
        label: "Strikethrough",
        icon: Strikethrough,
        active: state.strike,
        action: () =>
          editor.chain().focus().toggleStrike().run(),
      },
    ],
    [
      {
        label: "Bullet list",
        icon: List,
        active: state.bulletList,
        action: () =>
          editor.chain().focus().toggleBulletList().run(),
      },
      {
        label: "Numbered list",
        icon: ListOrdered,
        active: state.orderedList,
        action: () =>
          editor.chain().focus().toggleOrderedList().run(),
      },
      {
        label: "Blockquote",
        icon: Quote,
        active: state.blockquote,
        action: () =>
          editor.chain().focus().toggleBlockquote().run(),
      },
    ],
    [
      {
        label: "Align left",
        icon: AlignLeft,
        active: state.left,
        action: () =>
          editor.chain().focus().setTextAlign("left").run(),
      },
      {
        label: "Align center",
        icon: AlignCenter,
        active: state.center,
        action: () =>
          editor.chain().focus().setTextAlign("center").run(),
      },
      {
        label: "Align right",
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
      aria-label="Text formatting"
      className="flex flex-wrap items-center gap-2 border-b border-border bg-surface px-4 py-3"
    >
      {groups.map((group, index) => (
        <div
          key={index}
          className="flex items-center gap-1 border-r border-border pr-2 last:border-0"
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
