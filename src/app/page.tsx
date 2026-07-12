import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CTAButtons } from "@/components/CTAButtons";

export const metadata: Metadata = {
  title: { absolute: "Smart Vending in North Dallas | ZenTen Vending" },
  description:
    "Owner-led smart vending and custom office pantry service for qualifying workplaces and communities across North Dallas and North DFW.",
  alternates: { canonical: "/" },
};

const locationTypes = [
  {
    title: "Apartment communities",
    description:
      "Give residents and guests convenient access to cold drinks, snacks, and everyday favorites.",
  },
  {
    title: "Offices & coworking",
    description:
      "Add a modern breakroom amenity without handing your team another program to operate.",
  },
  {
    title: "Warehouses & production",
    description:
      "Make refreshments available near the people who need them, including outside traditional lunch hours.",
  },
  {
    title: "Professional spaces",
    description:
      "Create a polished, self-serve option for employees, visitors, and customers in shared spaces.",
  },
];

const process = [
  {
    number: "01",
    title: "Start with a short conversation",
    description:
      "Tell us about your location, who uses the space, and what you want the amenity to accomplish.",
  },
  {
    number: "02",
    title: "Review the space together",
    description:
      "We look at placement, expected use, access, and the product mix that makes sense for your audience.",
  },
  {
    number: "03",
    title: "Launch a tailored setup",
    description:
      "For approved locations, we coordinate installation and stocking around the plan we agreed on.",
  },
  {
    number: "04",
    title: "Learn and adjust",
    description:
      "Sales visibility and direct feedback help us refine the mix as we learn what people actually choose.",
  },
];

const technology = [
  {
    eyebrow: "PAYMENT",
    title: "Cashless checkout",
    description:
      "Support for major cards and mobile wallets keeps the experience familiar and quick.",
  },
  {
    eyebrow: "EXPERIENCE",
    title: "Touchscreen browsing",
    description:
      "A modern interface makes it easy to browse items, view details, and complete a purchase.",
  },
  {
    eyebrow: "VISIBILITY",
    title: "Remote inventory insight",
    description:
      "Product-level data helps the service team plan restocking and understand what is moving.",
  },
  {
    eyebrow: "SELECTION",
    title: "A mix built for your location",
    description:
      "We start with your preferences and adjust the assortment using demand and feedback.",
  },
];

const faqs = [
  {
    question: "What does a qualifying host pay for smart vending?",
    answer:
      "ZenTen does not charge qualifying hosts equipment purchase, rental, stocking, routine service, or maintenance fees. Employees, residents, and guests purchase their own items. The host provides an approved location and reasonable service access; we confirm fit before moving forward. Pantry service is a separate, employer-funded program.",
  },
  {
    question: "How do you decide whether a location is a good fit?",
    answer:
      "We look at the people who regularly use the space, the placement opportunity, expected demand, and service logistics. A short conversation is usually enough to decide whether an on-site review makes sense.",
  },
  {
    question: "Who chooses the products?",
    answer:
      "We build the opening assortment with your audience in mind, then use purchase patterns and feedback to guide changes. The goal is a useful mix, not a one-size-fits-all planogram.",
  },
  {
    question: "What is the difference between vending and pantry service?",
    answer:
      "With smart vending, individual customers purchase their own items. With pantry service, the company sponsors snacks and drinks for its team through a custom budget and delivery plan.",
  },
  {
    question: "What happens when we need help?",
    answer:
      "You can call, text, or email the local ZenTen team directly. We coordinate product questions and service needs without sending you through a generic support queue.",
  },
];

export default function Home() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy text-white">
        <div className="hero-grid" aria-hidden="true" />
        <div className="absolute -left-36 top-8 h-80 w-80 rounded-full bg-accent/20 blur-3xl" aria-hidden="true" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-sky/10 blur-3xl" aria-hidden="true" />

        <div className="relative mx-auto grid min-h-[760px] max-w-7xl items-center gap-16 px-4 py-20 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:px-8 lg:py-24">
          <div className="max-w-3xl">
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-semibold tracking-[0.18em] text-sky uppercase backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-sky" aria-hidden="true" />
              Owner-led vending across North DFW
            </div>
            <h1 className="font-heading text-[clamp(3rem,5.8vw,5rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-balance">
              Smart vending, fully managed.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/72 sm:text-xl">
              ZenTen provides the equipment and handles stocking, routine
              service, and maintenance. Employees, residents, and guests
              purchase their own items.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex min-h-14 items-center justify-center rounded-xl bg-accent px-7 py-3.5 text-base font-semibold text-white shadow-[0_18px_45px_rgba(3,105,161,0.32)] transition hover:-translate-y-0.5 hover:bg-accent-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky"
              >
                Check your location
              </Link>
              <a
                href="sms:2144949985"
                className="inline-flex min-h-14 items-center justify-center rounded-xl border border-white/20 bg-white/[0.06] px-7 py-3.5 text-base font-semibold text-white backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/12 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky"
              >
                Text 214-494-9985
              </a>
            </div>
            <p className="mt-5 text-sm leading-6 text-white/52">
              ZenTen charges qualifying hosts no equipment purchase, rental,
              stocking, routine service, or maintenance fees. We confirm fit first.
            </p>

            <dl className="mt-12 grid max-w-2xl grid-cols-2 gap-x-8 gap-y-6 border-t border-white/12 pt-8 sm:grid-cols-4">
              {[
                ["Local", "Owner-led service"],
                ["Modern", "Cashless checkout"],
                ["Managed", "Stocking & support"],
                ["Tailored", "Location-specific mix"],
              ].map(([value, label]) => (
                <div key={value}>
                  <dt className="font-heading text-lg font-semibold text-white">{value}</dt>
                  <dd className="mt-1 text-xs leading-5 text-white/48">{label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mx-auto w-full max-w-[520px] lg:mx-0 lg:justify-self-end">
            <div className="relative">
              <div className="absolute -inset-5 rotate-3 rounded-[2rem] border border-white/10 bg-white/[0.04]" aria-hidden="true" />
              <div className="relative overflow-hidden rounded-[1.65rem] border border-white/15 bg-white/8 p-2 shadow-[0_35px_90px_rgba(0,0,0,0.38)]">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.2rem] bg-slate-dark">
                  <Image
                    src="/machine-hero.jpg"
                    alt="A stocked ZenTen smart vending cooler at a North Texas apartment community"
                    fill
                    loading="eager"
                    fetchPriority="high"
                    sizes="(max-width: 1024px) 90vw, 42vw"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy via-navy/70 to-transparent px-6 pb-6 pt-24">
                    <p className="text-xs font-semibold tracking-[0.16em] text-sky uppercase">
                      Real ZenTen installation
                    </p>
                    <p className="mt-2 font-heading text-xl font-semibold text-white">
                      Stocked, cashless, and ready for everyday use
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative z-10 ml-auto mr-3 mt-5 max-w-[290px] rounded-2xl border border-white/15 bg-white p-5 text-navy shadow-2xl sm:mr-6">
              <p className="text-[0.68rem] font-bold tracking-[0.16em] text-accent uppercase">Direct support</p>
              <p className="mt-2 font-heading text-base font-semibold leading-6">
                When you call, you reach the local team that knows your location.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-white" aria-label="ZenTen service highlights">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-border px-4 sm:px-6 md:grid-cols-4 md:divide-y-0 lg:px-8">
          {[
            "Serving North Dallas & North DFW",
            "Cashless smart coolers",
            "Product mix shaped by demand",
            "Phone, text & email access",
          ].map((item) => (
            <p key={item} className="flex min-h-24 items-center px-4 py-5 text-sm font-semibold leading-5 text-navy sm:px-6">
              <span className="mr-3 h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              {item}
            </p>
          ))}
        </div>
      </section>

      <section className="section-pad bg-bg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
            <div>
              <p className="eyebrow">WHERE WE FIT</p>
              <h2 className="section-title mt-4">Built for places people return to every day.</h2>
              <p className="section-copy mt-6">
                The best setups pair regular daily use with a visible, convenient
                location. We&apos;ll help determine whether vending or a sponsored
                pantry is the better match.
              </p>
              <Link href="/contact" className="text-link mt-8 inline-flex">
                Tell us about your location <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
              {locationTypes.map((location, index) => (
                <article key={location.title} className="bg-white p-7 sm:p-8">
                  <p className="font-heading text-sm font-semibold text-accent">0{index + 1}</p>
                  <h3 className="mt-8 font-heading text-xl font-semibold text-navy">{location.title}</h3>
                  <p className="mt-3 leading-7 text-text-muted">{location.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">TWO WAYS TO SERVE YOUR PEOPLE</p>
            <h2 className="section-title mt-4">Choose the experience, not the operational burden.</h2>
            <p className="section-copy mx-auto mt-6">
              Both programs are tailored and locally supported. The funding model
              is the key difference.
            </p>
          </div>

          <div className="mt-14 grid gap-7 lg:grid-cols-2">
            <article className="group relative overflow-hidden rounded-3xl bg-navy p-8 text-white shadow-[0_24px_60px_rgba(15,23,42,0.15)] sm:p-10">
              <div className="absolute right-0 top-0 h-48 w-48 rounded-full bg-accent/20 blur-3xl" aria-hidden="true" />
              <p className="relative text-xs font-bold tracking-[0.18em] text-sky uppercase">SMART VENDING</p>
              <h3 className="relative mt-5 font-heading text-3xl font-semibold tracking-tight">Customers purchase what they want.</h3>
              <p className="relative mt-5 max-w-xl text-lg leading-8 text-white/68">
                For qualifying locations, ZenTen provides the equipment and
                handles stocking, routine service, and maintenance. Employees,
                residents, and guests purchase their own items.
              </p>
              <ul className="relative mt-8 space-y-3 text-sm text-white/76">
                {[
                  "No equipment purchase or rental fee charged to qualifying hosts",
                  "No stocking, routine service, or maintenance fee charged to qualifying hosts",
                  "Cashless customers purchase their own items",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/smart-vending" className="relative mt-9 inline-flex items-center gap-2 font-semibold text-sky transition group-hover:gap-3">
                Explore smart vending <span aria-hidden="true">→</span>
              </Link>
            </article>

            <article className="group relative overflow-hidden rounded-3xl border border-border bg-bg p-8 shadow-[0_24px_60px_rgba(15,23,42,0.07)] sm:p-10">
              <p className="text-xs font-bold tracking-[0.18em] text-accent uppercase">PANTRY SERVICE</p>
              <h3 className="mt-5 font-heading text-3xl font-semibold tracking-tight text-navy">Your company sponsors the experience.</h3>
              <p className="mt-5 max-w-xl text-lg leading-8 text-text-muted">
                We build a custom employer-funded program around your team size,
                preferences, budget, and desired service cadence—without a vending
                machine in the room.
              </p>
              <ul className="mt-8 space-y-3 text-sm text-text-muted">
                {[
                  "Custom scope and budget",
                  "Curated snacks, drinks, and pantry essentials",
                  "Delivery and replenishment plan shaped to your office",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/pantry-service" className="text-link mt-9 inline-flex group-hover:gap-3">
                Explore pantry service <span aria-hidden="true">→</span>
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className="section-pad overflow-hidden bg-bg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="relative mt-12 aspect-[3/4] overflow-hidden rounded-3xl shadow-xl">
                  <Image
                    src="/machine-snacks.jpeg"
                    alt="ZenTen smart vending cooler stocked with snacks"
                    fill
                    sizes="(max-width: 1024px) 44vw, 22vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[3/4] overflow-hidden rounded-3xl shadow-xl">
                  <Image
                    src="/machine-full.jpeg"
                    alt="ZenTen smart vending cooler stocked with drinks"
                    fill
                    sizes="(max-width: 1024px) 44vw, 22vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="absolute -bottom-5 left-1/2 w-[78%] -translate-x-1/2 rounded-2xl border border-border bg-white p-5 text-center shadow-xl">
                <p className="text-xs font-bold tracking-[0.16em] text-accent uppercase">REAL EQUIPMENT. REAL LOCATION.</p>
                <p className="mt-1 font-heading font-semibold text-navy">A ZenTen installation in Denton, Texas</p>
              </div>
            </div>

            <div>
              <p className="eyebrow">FROM FIRST CALL TO EVERYDAY USE</p>
              <h2 className="section-title mt-4">A straightforward process, with an owner in the loop.</h2>
              <div className="mt-10 space-y-8">
                {process.map((step) => (
                  <article key={step.number} className="grid grid-cols-[3.5rem_1fr] gap-5 border-b border-border pb-8 last:border-0 last:pb-0">
                    <p className="font-heading text-sm font-semibold text-accent">{step.number}</p>
                    <div>
                      <h3 className="font-heading text-xl font-semibold text-navy">{step.title}</h3>
                      <p className="mt-2 leading-7 text-text-muted">{step.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad relative overflow-hidden bg-navy text-white">
        <div className="hero-grid opacity-50" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div>
              <p className="eyebrow text-sky">THE TECHNOLOGY</p>
              <h2 className="section-title mt-4 text-white">Modern for the customer. Useful for the service team.</h2>
              <p className="mt-6 max-w-xl text-lg leading-8 text-white/62">
                The hardware should make buying simple. The data behind it should
                help ZenTen make better stocking and service decisions.
              </p>
            </div>
            <div className="grid gap-px overflow-hidden rounded-2xl border border-white/12 bg-white/12 sm:grid-cols-2">
              {technology.map((item) => (
                <article key={item.title} className="bg-navy/90 p-7 sm:p-8">
                  <p className="text-[0.68rem] font-bold tracking-[0.18em] text-sky">{item.eyebrow}</p>
                  <h3 className="mt-5 font-heading text-xl font-semibold">{item.title}</h3>
                  <p className="mt-3 leading-7 text-white/58">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
            <div>
              <p className="eyebrow">CLIENT NOTES</p>
              <h2 className="section-title mt-4">The amenity should make the location look good.</h2>
              <p className="section-copy mt-6">
                These comments came from property teams after bringing ZenTen
                vending into their communities.
              </p>
            </div>
            <div className="grid gap-6">
              <figure className="rounded-3xl border border-border bg-bg p-8 sm:p-10">
                <blockquote className="font-heading text-2xl font-medium leading-10 tracking-tight text-navy">
                  “The vending machine looks great!! Love it. Our residents and
                  guests are going to love it being here.”
                </blockquote>
                <figcaption className="mt-7 border-t border-border pt-5">
                  <p className="font-semibold text-navy">John Thacker</p>
                  <p className="mt-1 text-sm text-text-muted">Assistant Manager, Wade Crossing Apartments · Frisco</p>
                </figcaption>
              </figure>
              <figure className="rounded-3xl bg-navy p-8 text-white sm:p-10">
                <blockquote className="font-heading text-2xl font-medium leading-10 tracking-tight">
                  “I was the first customer! We show the smart cooler during our
                  property tours and include it in our monthly resident emails.”
                </blockquote>
                <figcaption className="mt-7 border-t border-white/12 pt-5">
                  <p className="font-semibold">Christopher Guilliani</p>
                  <p className="mt-1 text-sm text-white/56">Community Manager, City North Apartments · Dallas</p>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad border-y border-border bg-bg">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="eyebrow">COMMON QUESTIONS</p>
            <h2 className="section-title mt-4">Before we talk, here are the basics.</h2>
          </div>
          <div className="mt-12 divide-y divide-border border-y border-border">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-heading text-lg font-semibold text-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
                  {faq.question}
                  <span className="text-2xl font-light text-accent transition group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="max-w-3xl pt-4 leading-7 text-text-muted">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2rem] bg-navy px-6 py-16 text-center text-white shadow-[0_30px_80px_rgba(15,23,42,0.2)] sm:px-12 lg:py-20">
            <div className="hero-grid opacity-50" aria-hidden="true" />
            <div className="relative mx-auto max-w-3xl">
              <p className="eyebrow text-sky">A QUICK FIT CHECK IS ENOUGH TO START</p>
              <h2 className="mt-4 font-heading text-3xl font-semibold tracking-[-0.035em] sm:text-5xl">
                Tell us about your space. We&apos;ll tell you what makes sense.
              </h2>
              <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/65">
                Start with a 15-minute call, a text, or an email. No elaborate
                proposal request required.
              </p>
              <div className="mt-9">
                <CTAButtons variant="dark" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
