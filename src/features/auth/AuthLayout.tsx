
import type { ReactNode } from "react";
import { Link } from "react-router-dom";

interface AuthLayoutProps {
  title: string;
  description: string;
  children: ReactNode;
}

export default function AuthLayout({
  title,
  description,
  children,
}: AuthLayoutProps) {
  return (
    <main className="grid min-h-dvh bg-background lg:grid-cols-2">
      <section className="flex flex-col px-6 py-8 sm:px-12 lg:px-16">

        <Link
          to="/"
          aria-label="Nevis home"
          className="w-fit font-serif text-4xl tracking-tight text-primary"
        >
          nevis<span className="text-accent">.</span>
        </Link>

        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-12">
          <h1 className="font-serif text-4xl font-normal tracking-tight text-primary sm:text-5xl">
            {title}
          </h1>

          <p className="mb-8 mt-3 leading-relaxed text-muted">
            {description}
          </p>

          {children}
        </div>

        <p className="text-xs text-muted">
          © {new Date().getFullYear()} Nevis
        </p>
      </section>

      <aside className="relative hidden overflow-hidden bg-primary p-16 text-white lg:flex lg:flex-col lg:justify-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/10"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full border border-white/10"
        />

        <div className="relative mx-auto max-w-lg">
          <span
            aria-hidden="true"
            className="mb-12 block font-serif text-8xl text-white/80"
          >
            n<span className="text-[#D49A78]">.</span>
          </span>

          <h2 className="font-serif text-5xl font-normal leading-tight">
            Good writing begins with a little space.
          </h2>

          <p className="mt-6 max-w-sm text-lg leading-relaxed text-white/70">
            A quieter place to think, create and find your voice.
          </p>
        </div>
      </aside>
    </main>
  );
}
