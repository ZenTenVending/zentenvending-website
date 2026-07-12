import type { Metadata } from "next";
import Image from "next/image";
import { CTAButtons } from "@/components/CTAButtons";

export const metadata: Metadata = {
  title: "Smart Vending",
  description:
    "Fully managed smart coolers with cashless checkout, stocking, routine service, and maintenance for qualifying North Dallas workplaces and communities.",
  alternates: { canonical: "/smart-vending" },
};

const features = [
  {
    title: "Easy cashless checkout",
    description:
      "A touchscreen experience with support for major cards and mobile wallets keeps purchasing simple and familiar.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
      </svg>
    ),
  },
  {
    title: "A modern presentation",
    description:
      "Clean glass-front coolers and intuitive screens create a polished amenity for employees, residents, and guests.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 3.75H6.75A2.25 2.25 0 004.5 6v12a2.25 2.25 0 002.25 2.25h10.5A2.25 2.25 0 0019.5 18V6a2.25 2.25 0 00-2.25-2.25H15m-6 0V2.25h6v1.5m-6 0h6M9 17.25h6" />
      </svg>
    ),
  },
  {
    title: "Inventory-informed service",
    description:
      "Sales and inventory visibility help us plan restocking and refine the product mix as purchasing patterns emerge.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
      </svg>
    ),
  },
  {
    title: "A mix shaped for your location",
    description:
      "We start with your preferences and use ongoing feedback and purchasing data to guide future snack and beverage selections.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
      </svg>
    ),
  },
];

const process = [
  {
    step: "01",
    title: "Confirm the fit",
    description:
      "We learn about your space, expected traffic, access, and the people you want to serve.",
  },
  {
    step: "02",
    title: "Plan the setup",
    description:
      "Together, we choose a practical location and an initial mix of snacks and beverages.",
  },
  {
    step: "03",
    title: "Manage the service",
    description:
      "ZenTen coordinates stocking and routine service based on the needs and activity of the location.",
  },
];

export default function SmartVending() {
  return (
    <>
      <section className="bg-navy text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-24 sm:px-6 sm:py-32 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-8">
          <div className="max-w-3xl">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-accent-light">
              Smart vending, locally managed
            </p>
            <h1 className="font-heading text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Smart vending, managed from stocking through service
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75 sm:text-xl">
              Give employees, residents, or guests convenient access to snacks
              and drinks through a modern cooler that ZenTen stocks and
              services.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 text-sm text-white/80">
              <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2">
                Cashless checkout
              </span>
              <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2">
                Locally managed service
              </span>
              <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2">
                Product mix tailored over time
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-8 sm:p-10">
            <p className="font-heading text-2xl font-semibold">
              No equipment or service fees charged to qualifying hosts
            </p>
            <p className="mt-4 leading-relaxed text-white/70">
              ZenTen provides the equipment and handles stocking, routine
              service, and maintenance without charging qualifying hosts
              equipment purchase, rental, stocking, routine service, or
              maintenance fees. Customers purchase their own items. Location
              fit depends on traffic, access, space, and expected demand.
            </p>
            <a
              href="/contact"
              className="mt-8 inline-flex items-center text-sm font-semibold text-accent-light transition-colors hover:text-white"
            >
              See if your location qualifies
              <span aria-hidden="true" className="ml-2">→</span>
            </a>
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
              The experience
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold text-navy sm:text-4xl">
              Modern convenience, backed by attentive service
            </h2>
          </div>
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            {features.map((feature) => (
              <article
                key={feature.title}
                className="rounded-2xl border border-border bg-white p-7 sm:p-8"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  {feature.icon}
                </div>
                <h3 className="mt-6 font-heading text-xl font-semibold text-navy">
                  {feature.title}
                </h3>
                <p className="mt-3 leading-relaxed text-text-muted">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
                Real ZenTen equipment
              </p>
              <h2 className="mt-4 font-heading text-3xl font-bold text-navy sm:text-4xl">
                A clean, flexible setup for shared spaces
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-text-muted">
                These are ZenTen smart coolers in service. Each setup can
                support a different product mix based on the location and the
                people using it.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="overflow-hidden rounded-2xl border border-border bg-bg shadow-sm">
                <Image
                  src="/machine-snacks.jpeg"
                  alt="Smart vending cooler stocked with packaged snacks"
                  width={600}
                  height={800}
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-2xl border border-border bg-bg shadow-sm">
                <Image
                  src="/machine-full.jpeg"
                  alt="Smart vending cooler stocked with drinks and snacks"
                  width={600}
                  height={800}
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
              From conversation to service
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold text-navy sm:text-4xl">
              A straightforward process
            </h2>
          </div>
          <ol className="mt-14 grid gap-6 lg:grid-cols-3">
            {process.map((item) => (
              <li key={item.step} className="rounded-2xl border border-border p-7 sm:p-8">
                <span className="font-heading text-sm font-bold text-accent">
                  {item.step}
                </span>
                <h3 className="mt-5 font-heading text-xl font-semibold text-navy">
                  {item.title}
                </h3>
                <p className="mt-3 leading-relaxed text-text-muted">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-bold text-navy sm:text-4xl">
            Would smart vending work at your location?
          </h2>
          <p className="mx-auto mb-10 mt-4 max-w-2xl text-lg leading-relaxed text-text-muted">
            Tell us about your space and the people you serve. We&apos;ll help
            you evaluate the fit and outline a practical next step.
          </p>
          <CTAButtons />
        </div>
      </section>
    </>
  );
}
