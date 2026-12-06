import { useTranslation } from "react-i18next";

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
  { id: "grammar", label: "ai.grammar" },
  { id: "improve", label: "ai.improve" },
  { id: "rewrite", label: "ai.rewrite" },
  { id: "summarize", label: "ai.summarize" },
  { id: "expand", label: "ai.expand" },
  { id: "continue", label: "ai.continue" },
  { id: "tone", label: "ai.tone" },
  { id: "translate", label: "ai.translate" },
  { id: "custom", label: "ai.custom" },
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
  const { t } = useTranslation();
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
        behavior: window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches ? "auto" : "smooth",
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
      setFeedback("ai.applied");
    } else {
      setFeedback(
        "ai.notApplied"
      );
    }
  }

  async function handleCopy() {
    if (!result) return;

    try {
      await navigator.clipboard.writeText(result.text);
      setFeedback("ai.copied");
    } catch {
      setFeedback("ai.copyError");
    }
  }

  return (
    <aside
      aria-label={t("ai.title")}
      className="flex min-h-0 w-full shrink-0 flex-col overflow-hidden border-t border-border bg-surface lg:w-[360px] lg:border-s lg:border-t-0"
    >
      {/* Panel header */}
      <header className="flex shrink-0 items-start justify-between border-b border-border px-5 py-4">
        <div>
          <div className="flex items-center gap-2 text-primary">
            <Feather size={19} strokeWidth={1.6} />

            <h2 className="font-serif text-xl">{t("ai.title")}</h2>
          </div>

          <p className="mt-1 text-xs text-muted">{t("ai.subtitle")}</p>
        </div>

        <button
          type="button"
          aria-label={t("ai.close")}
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
            <span className="text-[10px] font-semibold uppercase tracking-widest rtl:normal-case rtl:tracking-normal text-muted">
              {hasSelection
                ? t("ai.selected")
                : t("ai.entire")}
            </span>

            <button
              type="button"
              disabled={loading}
              aria-label={t("ai.refresh")}
              title={t("ai.refresh")}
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
            {text || t("ai.emptyText")}
          </p>
        </section>

        {/* AI action */}
        <div>
          <label
            htmlFor="ai-action"
            className="mb-2 block text-xs font-medium text-primary"
          >{t("ai.chooseAction")}</label>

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
                {t(item.label)}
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
            >{t("ai.writingTone")}</label>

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
              <option value="professional">{t("ai.professional")}</option>
              <option value="friendly">{t("ai.friendly")}</option>
              <option value="academic">{t("ai.academic")}</option>
              <option value="formal">{t("ai.formal")}</option>
              <option value="simple">{t("ai.simple")}</option>
            </select>
          </div>
        )}

        {/* Translation */}
        {action === "translate" && (
          <div>
            <label
              htmlFor="ai-language"
              className="mb-2 block text-xs font-medium text-primary"
            >{t("ai.translateTo")}</label>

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
              <option value="en">{t("ai.english")}</option>
              <option value="ps">{t("ai.pashto")}</option>
              <option value="prs">{t("ai.dari")}</option>
            </select>
          </div>
        )}

        {/* Custom instruction */}
        {action === "custom" && (
          <div>
            <label
              htmlFor="ai-instruction"
              className="mb-2 block text-xs font-medium text-primary"
            >{t("ai.instruction")}</label>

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
              placeholder={t("ai.instructionPlaceholder")}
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
            />{t("ai.preparing")}</div>
        )}

        {/* Error */}
        {error && (
          <p
            role="alert"
            className="rounded-md border border-red-200 bg-red-50 p-3 text-xs text-red-700"
          >
            {t(error, { defaultValue: t("ai.errors.generic") })}
          </p>
        )}

        {/* Generated result */}
        {result && (
          <section
            ref={resultRef}
            className="overflow-hidden rounded-md border border-border"
          >
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <h3 className="text-xs font-medium text-primary">{t("ai.suggested")}</h3>

              {result.isMock && (
                <span className="text-[10px] text-accent">{t("ai.demo")}</span>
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
                  ? t("ai.replaceSelection")
                  : t("ai.replaceDocument")}
              </button>

              <button
                type="button"
                onClick={() => handleApply("insert")}
                className="flex w-full items-center justify-center gap-2 rounded-md border border-border px-3 py-2.5 text-xs text-primary hover:bg-background"
              >
                <Plus size={15} />{t("ai.insert")}</button>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => void handleCopy()}
                  className="flex flex-1 items-center justify-center gap-2 rounded-md border border-border py-2 text-xs text-muted hover:bg-background"
                >
                  <Copy size={14} />{t("ai.copy")}</button>

                <button
                  type="button"
                  onClick={clearResult}
                  className="flex-1 rounded-md border border-border py-2 text-xs text-muted hover:bg-background"
                >{t("ai.discard")}</button>
              </div>
            </div>
          </section>
        )}

        {feedback && (
          <p
            role="status"
            className="rounded-md bg-background p-3 text-xs leading-relaxed text-primary"
          >
            {t(feedback)}
          </p>
        )}

        {!result && !loading && !error && (
          <div className="py-6 text-center">
            <Feather
              size={28}
              strokeWidth={1.2}
              className="mx-auto mb-3 text-primary/40"
            />

            <p className="text-sm text-muted">{t("ai.emptyTitle")}</p>

            <p className="mt-2 text-xs leading-relaxed text-muted">{t("ai.emptyDescription")}</p>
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
            ? t("ai.generating")
            : t("ai.generate")}
        </button>

        <p className="mt-3 text-center text-[10px] leading-relaxed text-muted">{t("ai.footer")}</p>
      </footer>
    </aside>
  );
}
