import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CTAButtons } from "@/components/CTAButtons";

export const metadata: Metadata = {
  title: "About ZenTen Vending",
  description:
    "Meet the local owners behind ZenTen Vending and learn why they built an owner-led smart vending service for North Dallas and North DFW.",
  alternates: { canonical: "/about" },
};

const principles = [
  {
    number: "01",
    title: "Stay reachable",
    description:
      "Clients can call, text, or email the local team instead of working through a generic support queue.",
  },
  {
    number: "02",
    title: "Fit the location",
    description:
      "The machine, product mix, and service plan should reflect the people who actually use the space.",
  },
  {
    number: "03",
    title: "Keep improving",
    description:
      "Purchase patterns and direct feedback help guide product changes after the initial setup.",
  },
];

export default function About() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy text-white">
        <div className="hero-grid" aria-hidden="true" />
        <div className="absolute -right-32 top-0 h-96 w-96 rounded-full bg-accent/18 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-24 sm:px-6 sm:py-32 lg:grid-cols-[0.85fr_1.15fr] lg:items-end lg:px-8">
          <div>
            <p className="eyebrow text-sky">ABOUT ZENTEN</p>
            <h1 className="mt-5 font-heading text-5xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-6xl">
              <span className="block">Local owners.</span>{" "}
              <span className="block">Real accountability.</span>
            </h1>
          </div>
          <div className="max-w-2xl lg:pb-1">
            <p className="text-xl leading-9 text-white/68 sm:text-2xl">
              ZenTen pairs modern vending technology with the kind of direct,
              hands-on service that only works when the people behind the
              business stay involved.
            </p>
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
            <div>
              <p className="eyebrow">WHY WE STARTED</p>
              <h2 className="section-title mt-4">We saw room for a better kind of vending partner.</h2>
            </div>
            <div className="max-w-3xl">
              <p className="font-heading text-2xl font-medium leading-10 tracking-tight text-navy sm:text-3xl sm:leading-[1.45]">
                The technology had moved forward. The service experience often
                had not.
              </p>
              <div className="mt-8 grid gap-6 text-lg leading-8 text-text-muted sm:grid-cols-2">
                <p>
                  We saw businesses and communities looking for a more polished
                  on-site amenity, while property teams were still expected to
                  chase vendors, guess what should be stocked, or live with
                  outdated equipment.
                </p>
                <p>
                  ZenTen was built around a simple response: combine modern,
                  cashless equipment with local owners who answer the phone,
                  learn the location, and remain part of the service after
                  installation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad border-y border-border bg-bg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">THE OWNERS</p>
            <h2 className="section-title mt-4">Two people behind one service standard.</h2>
            <p className="section-copy mx-auto mt-6">
              Both owners stay close to the work and accessible to the clients
              ZenTen serves.
            </p>
          </div>

          <div className="mt-14 grid gap-7 lg:grid-cols-2">
            <article className="overflow-hidden rounded-3xl border border-border bg-white shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
              <div className="grid sm:grid-cols-[0.9fr_1.1fr]">
                <div className="relative min-h-[360px] bg-slate-dark sm:min-h-[470px]">
                  <Image
                    src="/bryan-profile.jpg"
                    alt="Bryan, co-owner of ZenTen Vending"
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover object-center"
                  />
                </div>
                <div className="flex flex-col justify-between p-7 sm:p-8">
                  <div>
                    <p className="text-xs font-bold tracking-[0.18em] text-accent uppercase">CO-OWNER</p>
                    <h3 className="mt-4 font-heading text-3xl font-semibold text-navy">Bryan</h3>
                    <p className="mt-5 leading-7 text-text-muted">
                      Bryan brings a background in technology, operations, and
                      building practical systems. At ZenTen, he focuses on using
                      modern tools and responsive local service to make vending
                      easier for the locations that host it.
                    </p>
                  </div>
                  <p className="mt-8 border-t border-border pt-5 font-heading text-sm font-semibold leading-6 text-navy">
                    Focus: systems, operations, and the client experience.
                  </p>
                </div>
              </div>
            </article>

            <article className="overflow-hidden rounded-3xl border border-border bg-white shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
              <div className="grid sm:grid-cols-[0.9fr_1.1fr]">
                <div className="relative min-h-[360px] bg-slate-dark sm:min-h-[470px]">
                  <Image
                    src="/chris-profile.jpg"
                    alt="Chris, co-owner of ZenTen Vending"
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover object-[50%_28%]"
                  />
                </div>
                <div className="flex flex-col justify-between p-7 sm:p-8">
                  <div>
                    <p className="text-xs font-bold tracking-[0.18em] text-accent uppercase">CO-OWNER</p>
                    <h3 className="mt-4 font-heading text-3xl font-semibold text-navy">Chris</h3>
                    <p className="mt-5 leading-7 text-text-muted">
                      As a co-owner, Chris is part of the hands-on team behind
                      ZenTen&apos;s local service and client relationships. He
                      helps keep the company focused on listening well, following
                      through, and making the experience straightforward.
                    </p>
                  </div>
                  <p className="mt-8 border-t border-border pt-5 font-heading text-sm font-semibold leading-6 text-navy">
                    Focus: relationships, follow-through, and local service.
                  </p>
                </div>
              </div>
            </article>
          </div>

        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
            <div>
              <p className="eyebrow">HOW WE WORK</p>
              <h2 className="section-title mt-4">Simple principles. Visible in the service.</h2>
              <p className="section-copy mt-6">
                Good service starts with a clear offer, direct communication,
                and accountability for the work after installation.
              </p>
            </div>
            <div className="divide-y divide-border border-y border-border">
              {principles.map((principle) => (
                <article key={principle.number} className="grid grid-cols-[3.5rem_1fr] gap-5 py-7 sm:py-8">
                  <p className="font-heading text-sm font-semibold text-accent">{principle.number}</p>
                  <div>
                    <h3 className="font-heading text-xl font-semibold text-navy">{principle.title}</h3>
                    <p className="mt-2 leading-7 text-text-muted">{principle.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-navy text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:px-8">
          <div className="max-w-3xl">
            <p className="eyebrow text-sky">NORTH DALLAS & NORTH DFW</p>
            <h2 className="mt-4 font-heading text-3xl font-semibold tracking-[-0.035em] sm:text-5xl">
              Close enough to know the location. Accessible enough to help.
            </h2>
            <p className="mt-5 text-lg leading-8 text-white/62">
              If your workplace or community is in North DFW, tell us where you
              are and what you need. We&apos;ll confirm service fit directly.
            </p>
          </div>
          <div className="lg:min-w-[330px]">
            <CTAButtons variant="dark" center={false} />
            <Link href="/contact#current-clients" className="mt-5 inline-flex text-sm font-semibold text-sky hover:text-white">
              Already a client? Contact the local team <span className="ml-2" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
