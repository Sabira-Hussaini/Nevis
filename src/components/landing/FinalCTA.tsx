
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function FinalCTA() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="bg-primary px-6 py-20 text-center text-white lg:py-28"
    >
      <div className="mx-auto max-w-3xl">
        <h2
          id="cta-heading"
          className="font-serif text-4xl font-normal leading-tight sm:text-5xl lg:text-6xl"
        >
          Every great idea
          <br />
          begins with a word.
        </h2>

        <p className="mt-6 text-lg text-white/80">
          Make room for yours.
        </p>

        <Link
          to="/register"
          className="mt-9 inline-flex items-center gap-3 rounded-md bg-background px-7 py-4 text-sm font-medium text-primary transition-colors hover:bg-white"
        >
          Start writing
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
