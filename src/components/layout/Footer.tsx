
import { Link } from "react-router-dom";

const footerLinks = [
  { label: "Features", href: "/#features" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Pricing", href: "/#pricing" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10">

        <div className="flex flex-col justify-between gap-10 md:flex-row">

          <div className="max-w-xs">
            <Link
              to="/"
              aria-label="Nevis home"
              className="font-serif text-[38px] leading-none tracking-tight text-primary"
            >
              nevis<span className="text-accent">.</span>
            </Link>

            <p className="mt-5 text-sm leading-7 text-muted">
              A thoughtful space for your words,
              your ideas, and your everyday writing.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h3 className="mb-5 text-sm font-semibold text-primary">
              Product
            </h3>

            <ul className="flex flex-col gap-4">
              {footerLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-sm text-muted hover:text-primary"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="mb-5 text-sm font-semibold text-primary">
              Get started
            </h3>

            <div className="flex flex-col gap-4">
              <Link
                to="/login"
                className="text-sm text-muted hover:text-primary"
              >
                Log in
              </Link>

              <Link
                to="/register"
                className="text-sm text-muted hover:text-primary"
              >
                Create an account
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} Nevis.
            All rights reserved.
          </p>

          <p className="text-xs text-muted">
            Your words. Your voice.
          </p>
        </div>

      </div>
    </footer>
  );
}
