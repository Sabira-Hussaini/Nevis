
import { Check, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const plans = [
  {
    name: "Free",
    description: "For everyday writing.",
    price: "$0",
    features: [
      "Personal writing space",
      "Document management",
      "Basic formatting",
      "Limited writing suggestions",
    ],
    isPro: false,
  },
  {
    name: "Pro",
    description: "For your best work.",
    price: "Coming soon",
    features: [
      "Everything in Free",
      "Advanced writing assistance",
      "More document storage",
      "Advanced export options",
    ],
    isPro: true,
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="scroll-mt-24 bg-background"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">

        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.18em] text-muted">
            Membership
          </p>

          <h2
            id="pricing-heading"
            className="font-serif text-4xl font-normal text-primary lg:text-5xl"
          >
            Room for every writer.
          </h2>

          <p className="mt-5 leading-7 text-muted">
            Start with the essentials. Grow at your own pace.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">

          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`flex flex-col rounded-xl border p-8 sm:p-10 ${
                plan.isPro
                  ? "border-primary bg-primary text-white"
                  : "border-border bg-surface text-foreground"
              }`}
            >
              <h3 className="font-serif text-3xl">
                {plan.name}
              </h3>

              <p
                className={`mt-3 text-sm ${
                  plan.isPro ? "text-white/75" : "text-muted"
                }`}
              >
                {plan.description}
              </p>

              <div className="mt-8 font-serif text-4xl">
                {plan.price}
              </div>

              <ul
                className={`my-8 flex flex-col gap-5 border-t pt-8 ${
                  plan.isPro
                    ? "border-white/20"
                    : "border-border"
                }`}
              >
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 text-sm"
                  >
                    <Check
                      size={18}
                      aria-hidden="true"
                      className="shrink-0"
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-auto">
                {plan.isPro ? (
                  <p className="rounded-md border border-white/30 py-3 text-center text-sm text-white/80">
                    Coming soon
                  </p>
                ) : (
                  <Link
                    to="/register"
                    className="flex items-center justify-center gap-3 rounded-md border border-primary px-6 py-3 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-white"
                  >
                    Get started
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-muted">
          Planned memberships. Features and availability may change before launch.
        </p>
      </div>
    </section>
  );
}
