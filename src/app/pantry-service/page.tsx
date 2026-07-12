import type { Metadata } from "next";
import { CTAButtons } from "@/components/CTAButtons";

export const metadata: Metadata = {
  title: "Office Pantry Service",
  description:
    "A custom, employer-sponsored pantry program with curated snacks and drinks, a planned delivery cadence, and pricing shaped around your team and budget.",
  alternates: { canonical: "/pantry-service" },
};

const programElements = [
  {
    title: "A budget-led plan",
    description:
      "We shape the program around your headcount, workplace goals, and monthly budget so expectations are clear from the start.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.069.879 4.24 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.22 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "A thoughtful product mix",
    description:
      "Choose the balance that suits your team—from familiar favorites to better-for-you snacks, beverages, and pantry essentials.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
      </svg>
    ),
  },
  {
    title: "A planned service cadence",
    description:
      "We agree on a delivery and replenishment rhythm that reflects your consumption, storage, and available pantry space.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.079-.481 1.09-1.101l.164-10.025A1.125 1.125 0 0021.064 6H18M2.25 14.25h3.146a1.5 1.5 0 011.44 1.085l.16.614a1.5 1.5 0 001.44 1.085h2.107a1.5 1.5 0 001.44-1.085l.16-.614a1.5 1.5 0 011.44-1.085H21.75" />
      </svg>
    ),
  },
];

const steps = [
  {
    title: "Define the program",
    description:
      "Share your team size, budget range, preferences, and what a successful pantry looks like to you.",
  },
  {
    title: "Build the starting mix",
    description:
      "We propose a practical assortment and service cadence for your review before the program begins.",
  },
  {
    title: "Refine with feedback",
    description:
      "As preferences become clearer, we can discuss adjustments to the mix, quantity, or delivery rhythm.",
  },
];

export default function PantryService() {
  return (
    <>
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
          <div className="max-w-3xl">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-accent-light">
              Employer-sponsored office pantry
            </p>
            <h1 className="font-heading text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              A workplace pantry designed around your team
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-white/75 sm:text-xl">
              ZenTen plans and supplies a custom, employer-funded selection of
              snacks, drinks, and pantry essentials for employees to enjoy
              without paying at the point of sale.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <p className="max-w-4xl text-base leading-relaxed text-text-muted sm:text-lg">
            <span className="font-semibold text-navy">How pricing works:</span>{" "}
            Pantry service is a paid program funded by the employer. Pricing is
            customized around headcount, product choices, budget, and service
            cadence.
          </p>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
              Built for your workplace
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold text-navy sm:text-4xl">
              A practical program with room to adapt
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-text-muted">
              Your pantry should reflect your people, your space, and the level
              of investment that makes sense for the business.
            </p>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {programElements.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-border bg-white p-7 sm:p-8"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  {item.icon}
                </div>
                <h3 className="mt-6 font-heading text-xl font-semibold text-navy">
                  {item.title}
                </h3>
                <p className="mt-3 leading-relaxed text-text-muted">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
                How it works
              </p>
              <h2 className="mt-4 font-heading text-3xl font-bold text-navy sm:text-4xl">
                Start with a clear plan
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-text-muted">
                We use a consultative process so the initial program reflects
                your priorities before products arrive.
              </p>
            </div>
            <ol className="space-y-5">
              {steps.map((step, index) => (
                <li
                  key={step.title}
                  className="grid gap-4 rounded-2xl border border-border p-6 sm:grid-cols-[3rem_1fr] sm:p-7"
                >
                  <span className="font-heading text-sm font-bold text-accent">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-heading text-xl font-semibold text-navy">
                      {step.title}
                    </h3>
                    <p className="mt-2 leading-relaxed text-text-muted">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-bold text-navy sm:text-4xl">
            Explore a pantry plan for your office
          </h2>
          <p className="mx-auto mb-10 mt-4 max-w-2xl text-lg leading-relaxed text-text-muted">
            Tell us about your team and budget. We&apos;ll discuss a service
            approach and product mix that fit your workplace.
          </p>
          <CTAButtons />
        </div>
      </section>
    </>
  );
}
