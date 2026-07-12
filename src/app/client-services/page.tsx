import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Client Services",
  description:
    "Direct local support for active ZenTen Vending locations in North Dallas and North DFW.",
  alternates: { canonical: "/client-services" },
  robots: {
    index: false,
    follow: true,
  },
};

const supportAreas = [
  {
    number: "01",
    title: "Stocking & assortment",
    description:
      "Share a product request, a stocking question, or feedback about what people at your location want to see.",
  },
  {
    number: "02",
    title: "Equipment support",
    description:
      "Tell us what you are seeing at the cooler so the local team can coordinate the right service response.",
  },
  {
    number: "03",
    title: "Pantry coordination",
    description:
      "Connect with us about delivery details, program changes, or the needs of your workplace pantry.",
  },
];

export default function ClientServices() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy text-white">
        <div className="hero-grid" aria-hidden="true" />
        <div className="absolute -right-24 top-12 h-80 w-80 rounded-full bg-accent/20 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-24 sm:px-6 sm:py-32 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:px-8">
          <div className="max-w-3xl">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-accent-light">
              For current clients
            </p>
            <h1 className="font-heading text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Local support for active ZenTen locations
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75 sm:text-xl">
              For stocking, product questions, equipment support, or pantry
              coordination, reach the local team that knows your location.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="tel:+12144949985"
                className="inline-flex min-h-12 items-center justify-center rounded-lg bg-accent px-6 py-3 font-semibold text-white transition-colors hover:bg-accent-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky"
              >
                Call 214-494-9985
              </a>
              <a
                href="sms:+12144949985"
                className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/25 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky"
              >
                Text ZenTen
              </a>
            </div>
          </div>

          <aside className="rounded-3xl border border-white/12 bg-white/[0.07] p-7 shadow-2xl backdrop-blur sm:p-9">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky">
              Direct client care
            </p>
            <h2 className="mt-4 font-heading text-2xl font-semibold">
              Service without the runaround
            </h2>
            <p className="mt-4 leading-7 text-white/68">
              No generic ticket queue and no extra platform to manage. Call,
              text, or email the people responsible for your service.
            </p>
            <a
              href="mailto:Admin@ZenTenVending.com"
              className="mt-7 block break-words font-semibold text-accent-light transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky"
            >
              Admin@ZenTenVending.com
            </a>
          </aside>
        </div>
      </section>

      <section className="section-pad bg-bg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="eyebrow">HOW WE CAN HELP</p>
            <h2 className="section-title mt-4">
              Start with the need. We&apos;ll coordinate the next step.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {supportAreas.map((area) => (
              <article
                key={area.number}
                className="rounded-2xl border border-border bg-white p-7 shadow-sm sm:p-8"
              >
                <p className="font-heading text-sm font-bold text-accent">
                  {area.number}
                </p>
                <h3 className="mt-6 font-heading text-xl font-semibold text-navy">
                  {area.title}
                </h3>
                <p className="mt-3 leading-7 text-text-muted">
                  {area.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-14 grid overflow-hidden rounded-3xl bg-navy text-white lg:grid-cols-[1fr_0.9fr]">
            <div className="p-8 sm:p-10 lg:p-12">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky">
                Helpful context
              </p>
              <h2 className="mt-4 font-heading text-2xl font-semibold sm:text-3xl">
                A few details help us start in the right place.
              </h2>
              <p className="mt-4 max-w-2xl leading-7 text-white/68">
                Include your property or company name, whether the request is
                for vending or pantry service, and a short description of what
                you need. A photo is helpful for equipment questions.
              </p>
            </div>
            <div className="border-t border-white/10 bg-white/[0.06] p-8 sm:p-10 lg:border-l lg:border-t-0 lg:p-12">
              <p className="font-heading text-xl font-semibold">
                Direct support is the account experience.
              </p>
              <p className="mt-4 leading-7 text-white/68">
                Online account access is not required to receive service.
                ZenTen coordinates current-client needs directly by phone, text,
                or email.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
