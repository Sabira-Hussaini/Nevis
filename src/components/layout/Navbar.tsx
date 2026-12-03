import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ArrowRight } from "lucide-react";

const navigation = [
  { label: "Features", href: "/#features" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Pricing", href: "/#pricing" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-6 lg:px-10"
      >
        {/* Brand */}
       <Link
  to="/"
  aria-label="Nevis home"
  className="font-serif text-[38px] font-normal leading-none tracking-[-0.04em] text-primary"
>
  nevis<span className="text-accent">.</span>
</Link>

        {/* Desktop navigation */}
        <ul className="hidden items-center gap-8 lg:flex">
          {navigation.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                className="text-sm text-muted transition-colors hover:text-primary"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop actions */}
        <div className="hidden items-center gap-6 lg:flex">
          <Link
            to="/login"
            className="text-sm font-medium text-foreground hover:text-primary"
          >
            Log in
          </Link>

          <Link
            to="/register"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
          >
            Get started
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((previous) => !previous)}
          className="rounded-md p-2 text-primary lg:hidden"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile navigation */}
      {isMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-border px-6 py-6 lg:hidden"
        >
          <ul className="flex flex-col gap-5">
            {navigation.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-sm text-muted hover:text-primary"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-col gap-4 border-t border-border pt-6">
            <Link
              to="/login"
              onClick={() => setIsMenuOpen(false)}
              className="text-sm font-medium"
            >
              Log in
            </Link>

            <Link
              to="/register"
              onClick={() => setIsMenuOpen(false)}
              className="rounded-md bg-primary px-5 py-3 text-center text-sm text-white"
            >
              Get started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}