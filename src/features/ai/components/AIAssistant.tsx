
import { useEffect, useRef, useState } from "react";

import {
  Feather,
  X,
  LoaderCircle,
  Check,
  Copy,
  Plus,
  RefreshCw,
} from "lucide-react";

import { useAI } from "../useAI";

import type {
  AIAction,
  AILanguage,
  AITone,
} from "../types";

interface AIAssistantProps {
  text: string;
  language: AILanguage;
  hasSelection: boolean;
  onClose: () => void;
  onRefresh: () => void;
  onApply: (
    text: string,
    mode: "replace" | "insert"
  ) => boolean;
}

const actions: { id: AIAction; label: string }[] = [
  { id: "grammar", label: "Fix grammar" },
  { id: "improve", label: "Improve writing" },
  { id: "rewrite", label: "Rewrite" },
  { id: "summarize", label: "Make shorter" },
  { id: "expand", label: "Make longer" },
  { id: "continue", label: "Continue writing" },
  { id: "tone", label: "Change tone" },
  { id: "translate", label: "Translate" },
  { id: "custom", label: "Custom instruction" },
];

const fieldClass =
  "w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-primary outline-none focus:border-primary";

export default function AIAssistant({
  text,
  language,
  hasSelection,
  onClose,
  onRefresh,
  onApply,
}: AIAssistantProps) {
  const [action, setAction] =
    useState<AIAction>("improve");

  const [tone, setTone] =
    useState<AITone>("professional");

  const [targetLanguage, setTargetLanguage] =
    useState<AILanguage>("en");

  const [instruction, setInstruction] = useState("");
  const [feedback, setFeedback] = useState("");

  const resultRef = useRef<HTMLElement | null>(null);

  const {
    status,
    result,
    error,
    generate,
    reset,
  } = useAI();

  const loading = status === "loading";

  useEffect(() => {
    if (result) {
      resultRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [result]);

  function clearResult() {
    reset();
    setFeedback("");
  }

  async function handleGenerate() {
    setFeedback("");

    await generate({
      action,
      text,
      language,
      tone,
      targetLanguage,
      instruction,
    });
  }

  function handleApply(mode: "replace" | "insert") {
    if (!result) return;

    if (onApply(result.text, mode)) {
      reset();
      setFeedback("Suggestion applied successfully.");
    } else {
      setFeedback(
        "Suggestion not applied. Refresh the text context if the document has changed."
      );
    }
  }

  async function handleCopy() {
    if (!result) return;

    try {
      await navigator.clipboard.writeText(result.text);
      setFeedback("Copied to clipboard.");
    } catch {
      setFeedback("Unable to copy the suggestion.");
    }
  }

  return (
    <aside
      aria-label="AI writing assistant"
      className="flex min-h-0 w-full shrink-0 flex-col overflow-hidden border-t border-border bg-surface lg:w-[360px] lg:border-l lg:border-t-0"
    >
      {/* Panel header */}
      <header className="flex shrink-0 items-start justify-between border-b border-border px-5 py-4">
        <div>
          <div className="flex items-center gap-2 text-primary">
            <Feather size={19} strokeWidth={1.6} />

            <h2 className="font-serif text-xl">
              Writing assistant
            </h2>
          </div>

          <p className="mt-1 text-xs text-muted">
            Your words, thoughtfully refined.
          </p>
        </div>

        <button
          type="button"
          aria-label="Close writing assistant"
          onClick={onClose}
          className="rounded-md p-1 text-muted hover:bg-background"
        >
          <X size={19} />
        </button>
      </header>

      {/* Scrollable content */}
      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain p-5">

        {/* Selected text */}
        <section className="rounded-md border border-border bg-background p-3">
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="text-[10px] font-semibold uppercase tracking-widest text-muted">
              {hasSelection
                ? "Selected text"
                : "Entire document"}
            </span>

            <button
              type="button"
              disabled={loading}
              aria-label="Refresh text context"
              title="Refresh text context"
              onClick={() => {
                clearResult();
                onRefresh();
              }}
              className="rounded p-1 text-muted hover:text-primary disabled:opacity-50"
            >
              <RefreshCw size={14} />
            </button>
          </div>

          <p
            dir="auto"
            className="max-h-24 overflow-y-auto whitespace-pre-wrap break-words text-xs leading-relaxed text-primary"
          >
            {text || "Write or select some text to get started."}
          </p>
        </section>

        {/* AI action */}
        <div>
          <label
            htmlFor="ai-action"
            className="mb-2 block text-xs font-medium text-primary"
          >
            What would you like to do?
          </label>

          <select
            id="ai-action"
            value={action}
            disabled={loading}
            onChange={(event) => {
              setAction(event.target.value as AIAction);
              clearResult();
            }}
            className={fieldClass}
          >
            {actions.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        {/* Tone */}
        {action === "tone" && (
          <div>
            <label
              htmlFor="ai-tone"
              className="mb-2 block text-xs font-medium text-primary"
            >
              Writing tone
            </label>

            <select
              id="ai-tone"
              value={tone}
              disabled={loading}
              onChange={(event) => {
                setTone(event.target.value as AITone);
                clearResult();
              }}
              className={fieldClass}
            >
              <option value="professional">
                Professional
              </option>
              <option value="friendly">Friendly</option>
              <option value="academic">Academic</option>
              <option value="formal">Formal</option>
              <option value="simple">Simple</option>
            </select>
          </div>
        )}

        {/* Translation */}
        {action === "translate" && (
          <div>
            <label
              htmlFor="ai-language"
              className="mb-2 block text-xs font-medium text-primary"
            >
              Translate to
            </label>

            <select
              id="ai-language"
              value={targetLanguage}
              disabled={loading}
              onChange={(event) => {
                setTargetLanguage(
                  event.target.value as AILanguage
                );
                clearResult();
              }}
              className={fieldClass}
            >
              <option value="en">English</option>
              <option value="fa">Persian - فارسی</option>
              <option value="prs">Dari - دری</option>
            </select>
          </div>
        )}

        {/* Custom instruction */}
        {action === "custom" && (
          <div>
            <label
              htmlFor="ai-instruction"
              className="mb-2 block text-xs font-medium text-primary"
            >
              Your instruction
            </label>

            <textarea
              id="ai-instruction"
              rows={4}
              dir="auto"
              value={instruction}
              disabled={loading}
              onChange={(event) => {
                setInstruction(event.target.value);
                clearResult();
              }}
              placeholder="Tell Nevis what to do..."
              className={`${fieldClass} resize-y`}
            />
          </div>
        )}

        {/* Loading state */}
        {loading && (
          <div
            role="status"
            className="flex items-center justify-center gap-2 rounded-md border border-border bg-background p-5 text-xs text-muted"
          >
            <LoaderCircle
              size={17}
              className="animate-spin"
            />
            Preparing your suggestion...
          </div>
        )}

        {/* Error */}
        {error && (
          <p
            role="alert"
            className="rounded-md border border-red-200 bg-red-50 p-3 text-xs text-red-700"
          >
            {error}
          </p>
        )}

        {/* Generated result */}
        {result && (
          <section
            ref={resultRef}
            className="overflow-hidden rounded-md border border-border"
          >
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <h3 className="text-xs font-medium text-primary">
                Suggested text
              </h3>

              {result.isMock && (
                <span className="text-[10px] text-accent">
                  Demo result
                </span>
              )}
            </div>

            <p
              dir="auto"
              className="whitespace-pre-wrap break-words p-4 text-sm leading-relaxed"
            >
              {result.text}
            </p>

            <div className="space-y-2 border-t border-border p-3">
              <button
                type="button"
                onClick={() => handleApply("replace")}
                className="flex w-full items-center justify-center gap-2 rounded-md bg-primary px-3 py-2.5 text-xs text-white hover:bg-primary-hover"
              >
                <Check size={15} />

                {hasSelection
                  ? "Replace selection"
                  : "Replace document"}
              </button>

              <button
                type="button"
                onClick={() => handleApply("insert")}
                className="flex w-full items-center justify-center gap-2 rounded-md border border-border px-3 py-2.5 text-xs text-primary hover:bg-background"
              >
                <Plus size={15} />
                Insert after text
              </button>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => void handleCopy()}
                  className="flex flex-1 items-center justify-center gap-2 rounded-md border border-border py-2 text-xs text-muted hover:bg-background"
                >
                  <Copy size={14} />
                  Copy
                </button>

                <button
                  type="button"
                  onClick={clearResult}
                  className="flex-1 rounded-md border border-border py-2 text-xs text-muted hover:bg-background"
                >
                  Discard
                </button>
              </div>
            </div>
          </section>
        )}

        {feedback && (
          <p
            role="status"
            className="rounded-md bg-background p-3 text-xs leading-relaxed text-primary"
          >
            {feedback}
          </p>
        )}

        {!result && !loading && !error && (
          <div className="py-6 text-center">
            <Feather
              size={28}
              strokeWidth={1.2}
              className="mx-auto mb-3 text-primary/40"
            />

            <p className="text-sm text-muted">
              A little help with your next words.
            </p>

            <p className="mt-2 text-xs leading-relaxed text-muted">
              Choose an action to refine your writing.
              Your original text stays unchanged until
              you apply a suggestion.
            </p>
          </div>
        )}
      </div>

      {/* Fixed bottom action */}
      <footer className="shrink-0 border-t border-border bg-surface p-4">
        <button
          type="button"
          onClick={() => void handleGenerate()}
          disabled={
            loading ||
            !text.trim() ||
            (action === "custom" && !instruction.trim())
          }
          className="flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? (
            <LoaderCircle
              size={17}
              className="animate-spin"
            />
          ) : (
            <Feather size={17} />
          )}

          {loading
            ? "Generating..."
            : "Generate suggestion"}
        </button>

        <p className="mt-3 text-center text-[10px] leading-relaxed text-muted">
          Local AI · Review suggestions before applying.
        </p>
      </footer>
    </aside>
  );
}
