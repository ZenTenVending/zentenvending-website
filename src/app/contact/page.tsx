import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk with ZenTen Vending about smart vending or a custom office pantry program in North Dallas.",
  alternates: { canonical: "/contact" },
};

const contactMethods = [
  {
    label: "Call",
    value: "214-494-9985",
    href: "tel:+12144949985",
    description: "Talk through your location or service question.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
      </svg>
    ),
  },
  {
    label: "Text",
    value: "214-494-9985",
    href: "sms:+12144949985",
    description: "Send a short note and we can continue from there.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.76 9.76 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.455-.169-.913-.542-1.186C3.905 16.62 3 14.887 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
      </svg>
    ),
  },
  {
    label: "Email",
    value: "Admin@ZenTenVending.com",
    href: "mailto:Admin@ZenTenVending.com",
    description: "Share details about your space, team, or current service.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
  },
];

export default function Contact() {
  return (
    <>
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
          <div className="max-w-3xl">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-accent-light">
              Start a conversation
            </p>
            <h1 className="font-heading text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Tell us what your space needs
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-white/75 sm:text-xl">
              We&apos;ll help you evaluate smart vending or shape a custom pantry
              program for your workplace.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
                Contact ZenTen
              </p>
              <h2 className="mt-4 font-heading text-3xl font-bold text-navy">
                Choose the easiest way to connect
              </h2>
              <div className="mt-10 space-y-4">
                {contactMethods.map((method) => (
                  <a
                    key={method.label}
                    href={method.href}
                    className="group flex gap-4 rounded-2xl border border-border bg-white p-5 transition-colors hover:border-accent/40 sm:p-6"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                      {method.icon}
                    </span>
                    <span>
                      <span className="block text-sm font-semibold uppercase tracking-[0.12em] text-text-muted">
                        {method.label}
                      </span>
                      <span className="mt-1 block break-words font-heading text-lg font-semibold text-navy transition-colors group-hover:text-accent sm:text-xl">
                        {method.value}
                      </span>
                      <span className="mt-2 block leading-relaxed text-text-muted">
                        {method.description}
                      </span>
                    </span>
                  </a>
                ))}
              </div>

              <div className="mt-8 rounded-2xl border border-border p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.12em] text-text-muted">
                  Service area
                </p>
                <p className="mt-2 font-heading text-lg font-semibold text-navy">
                  North Dallas and nearby communities
                </p>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
                Schedule online
              </p>
              <h2 className="mt-4 font-heading text-3xl font-bold text-navy">
                Book a 15-minute conversation
              </h2>
              <p className="mt-4 leading-relaxed text-text-muted">
                Choose a convenient time below, or open the scheduling page in
                a separate tab if the calendar does not appear.
              </p>
              <a
                href="https://calendly.com/bryan-zentenvending/15-minute-meeting"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center justify-center rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-light"
              >
                Open scheduling page
                <span aria-hidden="true" className="ml-2">↗</span>
              </a>
              <div
                className="calendly-inline-widget mt-8 overflow-hidden rounded-2xl border border-border bg-white"
                data-url="https://calendly.com/bryan-zentenvending/15-minute-meeting?hide_gdpr_banner=1"
                style={{ minWidth: "280px", height: "700px" }}
              />
            </div>
          </div>
        </div>
      </section>

      <section id="current-clients" className="scroll-mt-24 border-t border-border bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-navy px-6 py-10 text-white sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-12">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-light">
                Current clients
              </p>
              <h2 className="mt-3 font-heading text-2xl font-bold sm:text-3xl">
                Need help with an active location?
              </h2>
              <p className="mt-4 leading-relaxed text-white/70">
                Please coordinate stocking, product requests, or service needs
                directly with the local ZenTen team by phone, text, or email.
                You&apos;ll reach people familiar with your location—not a generic
                support queue.
              </p>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0">
              <a
                href="sms:+12144949985"
                className="inline-flex items-center justify-center rounded-lg bg-accent px-6 py-3 font-semibold text-white transition-colors hover:bg-accent-light"
              >
                Text ZenTen
              </a>
              <a
                href="mailto:Admin@ZenTenVending.com"
                className="inline-flex items-center justify-center rounded-lg border border-white/25 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"
              >
                Email ZenTen
              </a>
            </div>
          </div>
        </div>
      </section>

      <Script
        src="https://assets.calendly.com/assets/external/widget.js"
        strategy="lazyOnload"
      />
    </>
  );
}
