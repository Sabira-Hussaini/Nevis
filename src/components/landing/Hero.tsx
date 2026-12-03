
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="bg-background"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-12 sm:py-16 lg:grid-cols-2 lg:gap-10 lg:px-10 lg:py-20 xl:gap-20 xl:py-24">

        {/* Content */}
        <div className="min-w-0">
          <p className="mb-6 text-xs font-medium uppercase tracking-[0.18em] text-muted">
            Your everyday writing companion
          </p>

          <h1
            id="hero-heading"
            className="font-serif text-[clamp(2.25rem,5vw,4.5rem)] font-normal leading-[1.12] tracking-tight text-primary"
          >
            Better writing.
            <br />
            Clearer thinking.
            <br />
            <span className="italic text-[#A65F40]">
              More you.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
            A thoughtful space to write, edit, and organize
            your ideas. Find the right words without losing
            your own voice.
          </p>

          {/* Primary actions */}
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link
              to="/register"
              className="inline-flex items-center justify-center gap-3 rounded-md bg-primary px-7 py-4 text-sm font-medium text-white transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              Start writing
              <ArrowRight size={18} aria-hidden="true" />
            </Link>

            <a
              href="#features"
              className="text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              Explore features
            </a>
          </div>
        </div>

        {/* Visual */}
        <div className="relative min-w-0">
          <img
            src="/images/hero.webp"
            alt="An open notebook and laptop in a naturally lit writing space"
            width={800}
            height={700}
            fetchPriority="high"
            loading="eager"
            className="aspect-[8/7] w-full rounded-xl object-cover"
          />

          <div className="absolute bottom-3 left-3 right-3 max-w-xs rounded-lg border border-border bg-surface p-4 shadow-sm sm:bottom-5 sm:left-auto sm:right-5 sm:p-5">
            <p className="font-serif text-lg text-primary sm:text-xl">
              Your words. Your voice.
            </p>

            <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
              Make space for what you want to say.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
