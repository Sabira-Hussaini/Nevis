
import { useState } from "react";
import {
  FileText,
  PenLine,
  Check,
  Undo2,
  ArrowRight,
} from "lucide-react";

const originalText =
  "I am writing to let you know that I am very interested in this opportunity.";

const improvedText =
  "I'm excited about this opportunity.";

export default function EditorPreview() {
  const [isApplied, setIsApplied] = useState(false);

  const currentText = isApplied
    ? improvedText
    : originalText;

  const wordCount = currentText.trim().split(/\s+/).length;

  return (
    <section
      id="how-it-works"
      aria-labelledby="preview-heading"
      className="scroll-mt-24 bg-background"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">

        {/* Section introduction */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.18em] text-muted">
            The Nevis experience
          </p>

          <h2
            id="preview-heading"
            className="font-serif text-4xl font-normal tracking-tight text-primary lg:text-5xl"
          >
            Make every word count.
          </h2>

          <p className="mt-5 leading-7 text-muted">
            A better draft is just a small edit away.
            Try a writing suggestion below.
          </p>
        </div>

        {/* Interactive editor demonstration */}
        <div className="mx-auto max-w-5xl overflow-hidden rounded-xl border border-border bg-surface shadow-sm">

          {/* Document header */}
          <div className="flex items-center justify-between border-b border-border px-5 py-4 sm:px-7">
            <div className="flex items-center gap-3">
              <FileText
                size={19}
                className="text-primary"
                aria-hidden="true"
              />

              <span className="text-sm font-medium">
                Untitled document
              </span>
            </div>

            <span className="rounded-md bg-background px-3 py-1 text-xs text-muted">
              Interactive demo
            </span>
          </div>

          <div className="grid md:grid-cols-[1fr_300px]">

            {/* Document canvas */}
            <div className="flex min-h-[340px] flex-col p-7 sm:p-10">

              <p className="mb-7 text-xs uppercase tracking-widest text-muted">
                Your document
              </p>

              <h3 className="mb-6 font-serif text-3xl text-primary">
                A new opportunity
              </h3>

              <p
                aria-live="polite"
                className="font-serif text-lg leading-9 text-foreground"
              >
                <span
                  className={`rounded-sm transition-colors duration-300 ${
                    isApplied
                      ? "bg-[#E2EFE5]"
                      : "bg-[#F5E7D8]"
                  }`}
                >
                  {currentText}
                </span>
              </p>

              <p className="mt-6 font-serif text-lg leading-9 text-muted">
                Thank you for considering my application.
                I look forward to hearing from you.
              </p>

              <div className="mt-auto pt-10 text-xs text-muted">
                {wordCount + 13} words
              </div>
            </div>

            {/* Writing assistant */}
            <aside className="border-t border-border bg-[#FAFAF7] p-6 md:border-s md:border-t-0">

              <div className="flex items-center gap-2">
                <PenLine
                  size={19}
                  className="text-primary"
                  aria-hidden="true"
                />

                <h3 className="text-sm font-semibold text-primary">
                  Writing assistant
                </h3>
              </div>

              <div className="my-6 border-t border-border" />

              <div aria-live="polite">
                {isApplied ? (
                  <div className="flex items-center gap-2 text-sm text-primary">
                    <Check size={18} aria-hidden="true" />
                    Suggestion applied
                  </div>
                ) : (
                  <>
                    <p className="text-xs font-medium uppercase tracking-wider text-muted">
                      Clarity suggestion
                    </p>

                    <p className="mt-3 text-sm leading-6 text-foreground">
                      Make this sentence more concise
                      while keeping its original meaning.
                    </p>

                    <div className="mt-5 rounded-md border border-[#D8E5DA] bg-[#E7EFE8] p-4">
                      <p className="text-sm leading-6 text-primary">
                        {improvedText}
                      </p>
                    </div>
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={() =>
                  setIsApplied((previous) => !previous)
                }
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                {isApplied ? (
                  <>
                    <Undo2 size={16} aria-hidden="true" />
                    Undo changes
                  </>
                ) : (
                  <>
                    Apply suggestion
                    <ArrowRight size={16} aria-hidden="true" />
                  </>
                )}
              </button>

              <p className="mt-5 text-xs leading-5 text-muted">
                This demo uses a prepared example.
              </p>
            </aside>
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-muted">
          Your ideas. Your voice. A little more clarity.
        </p>
      </div>
    </section>
  );
}
