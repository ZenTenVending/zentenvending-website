import Link from "next/link";

const focusClasses =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light focus-visible:ring-offset-4 focus-visible:ring-offset-navy";

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">
            <div className="max-w-3xl">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-accent-light">
                Local service. Modern equipment.
              </p>
              <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
                Is ZenTen a fit for your location?
              </h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/70">
                Tell us about your property, team, and daily traffic. We&apos;ll
                recommend a practical refreshment setup and explain the next
                steps.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:flex-col">
              <Link
                href="/contact"
                className="inline-flex min-h-12 items-center justify-center rounded-lg bg-accent px-7 py-3 text-base font-bold text-white shadow-sm transition-colors duration-200 hover:bg-accent-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
              >
                Check Your Location
              </Link>
              <a
                href="https://calendly.com/bryan-zentenvending/15-minute-meeting"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex min-h-12 items-center justify-center rounded-lg border border-white/25 px-7 py-3 text-base font-bold text-white transition-colors duration-200 hover:bg-white/10 ${focusClasses}`}
              >
                Book a 15-Minute Call
              </a>
            </div>
          </div>

          <div className="mt-10 grid gap-3 border-t border-white/10 pt-6 text-sm text-white/65 sm:grid-cols-2">
            <p>
              <span className="font-bold text-white">Smart vending:</span>{" "}
              qualifying hosts are not charged equipment, rental, stocking,
              routine service, or maintenance fees.
            </p>
            <p>
              <span className="font-bold text-white">Pantry service:</span>{" "}
              custom paid programs based on your team and budget.
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="font-heading text-lg font-semibold">
              ZenTen Vending
            </h3>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
              Owner-led smart vending and workplace pantry service across North
              Dallas and nearby North DFW communities.
            </p>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white/80">
              Services
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link
                  href="/smart-vending"
                  className={`rounded-sm text-sm text-white/60 transition-colors duration-200 hover:text-white ${focusClasses}`}
                >
                  Smart Vending
                </Link>
              </li>
              <li>
                <Link
                  href="/pantry-service"
                  className={`rounded-sm text-sm text-white/60 transition-colors duration-200 hover:text-white ${focusClasses}`}
                >
                  Pantry Service
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white/80">
              Company
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link
                  href="/about"
                  className={`rounded-sm text-sm text-white/60 transition-colors duration-200 hover:text-white ${focusClasses}`}
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className={`rounded-sm text-sm text-white/60 transition-colors duration-200 hover:text-white ${focusClasses}`}
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/client-services"
                  className={`rounded-sm text-sm text-white/60 transition-colors duration-200 hover:text-white ${focusClasses}`}
                >
                  Client Services
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white/80">
              Talk with us
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/60">
              <li>
                <a
                  href="tel:+12144949985"
                  className={`rounded-sm transition-colors duration-200 hover:text-white ${focusClasses}`}
                  aria-label="Call ZenTen Vending at 214-494-9985"
                >
                  Call 214-494-9985
                </a>
              </li>
              <li>
                <a
                  href="sms:+12144949985"
                  className={`rounded-sm transition-colors duration-200 hover:text-white ${focusClasses}`}
                  aria-label="Text ZenTen Vending at 214-494-9985"
                >
                  Text 214-494-9985
                </a>
              </li>
              <li>
                <a
                  href="mailto:Admin@ZenTenVending.com"
                  className={`rounded-sm transition-colors duration-200 hover:text-white ${focusClasses}`}
                >
                  Admin@ZenTenVending.com
                </a>
              </li>
              <li>North Dallas, Texas</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-sm text-white/40">
          &copy; {new Date().getFullYear()} ZenTen Vending. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
