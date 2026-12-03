
import {
  PenLine,
  SpellCheck,
  FolderOpen,
  Languages,
} from "lucide-react";

const features = [
  {
    icon: PenLine,
    title: "Write freely",
    description:
      "A quiet, distraction-free space to turn your thoughts into words.",
  },
  {
    icon: SpellCheck,
    title: "Find the right words",
    description:
      "Improve clarity, grammar, and style without losing your own voice.",
  },
  {
    icon: FolderOpen,
    title: "Stay organized",
    description:
      "Keep your documents, drafts, and ideas together in one workspace.",
  },
  {
    icon: Languages,
    title: "Beyond languages",
    description:
      "Express yourself naturally across different languages.",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="scroll-mt-24 border-y border-border bg-surface"
    >
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">

        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.18em] text-muted">
            Built for every kind of writer
          </p>

          <h2
            id="features-heading"
            className="font-serif text-4xl font-normal tracking-tight text-primary lg:text-5xl"
          >
            Everything your words need.
          </h2>

          <p className="mt-5 text-base leading-relaxed text-muted">
            From your first thought to your final draft.
          </p>
        </div>

        <div className="mt-14 grid gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-y-0">
          {features.map(
            ({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="px-2 sm:px-6 lg:border-e lg:border-border lg:last:border-e-0"
              >
                <Icon
                  size={30}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="mb-5 text-[#A65F40]"
                />

                <h3 className="mb-3 text-lg font-medium text-primary">
                  {title}
                </h3>

                <p className="text-sm leading-7 text-muted">
                  {description}
                </p>
              </article>
            )
          )}
        </div>
      </div>
    </section>
  );
}
