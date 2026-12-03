
import {
  GraduationCap,
  BriefcaseBusiness,
  BookOpen,
} from "lucide-react";

const audiences = [
  {
    icon: GraduationCap,
    title: "Students & researchers",
    description:
      "Develop your ideas, structure essays, and write research with greater clarity.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Professionals",
    description:
      "Communicate confidently through emails, proposals, and everyday documents.",
  },
  {
    icon: BookOpen,
    title: "Creative minds",
    description:
      "Explore ideas, tell stories, and develop your own writing style.",
  },
];

export default function UseCases() {
  return (
    <section
      aria-labelledby="use-cases-heading"
      className="border-y border-border bg-surface"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:gap-20 lg:px-10 lg:py-24">
        {/* Editorial image */}
        <div className="overflow-hidden rounded-xl">
          <img
            src="/images/writing-space.webp"
            alt="An open notebook and books on a naturally lit desk"
            width={800}
            height={900}
            loading="lazy"
            decoding="async"
            className="aspect-[8/9] w-full object-cover"
          />
        </div>

        {/* Content */}
        <div>
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.18em] text-muted">
            Made for your everyday
          </p>

          <h2
            id="use-cases-heading"
            className="font-serif text-4xl font-normal leading-tight tracking-tight text-primary lg:text-5xl"
          >
            Whatever you write,
            <br />
            make it{" "}
            <span className="italic text-[#A65F40]">
              your own.
            </span>
          </h2>

          <div className="mt-9 divide-y divide-border">
            {audiences.map(
              ({ icon: Icon, title, description }) => (
                <article
                  key={title}
                  className="flex items-start gap-4 py-6"
                >
                  <Icon
                    size={25}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-[#A65F40]"
                  />

                  <div>
                    <h3 className="text-lg font-medium text-primary">
                      {title}
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-muted">
                      {description}
                    </p>
                  </div>
                </article>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
