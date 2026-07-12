"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/smart-vending", label: "Smart Vending" },
  { href: "/pantry-service", label: "Pantry Service" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const mobileNavigationId = "mobile-navigation";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeMobileMenu = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy/95 shadow-sm backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-6">
          <Link
            href="/"
            onClick={closeMobileMenu}
            className="shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light focus-visible:ring-offset-4 focus-visible:ring-offset-navy"
            aria-label="ZenTen Vending home"
          >
            <Image
              src="/logo.png"
              alt="ZenTen Vending"
              width={187}
              height={100}
              className="h-12 w-auto sm:h-14"
              style={{ width: "auto" }}
            />
          </Link>

          <nav
            className="hidden items-center gap-6 xl:flex"
            aria-label="Primary navigation"
          >
            {navLinks.map((link) => {
              const active = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-sm border-b-2 px-0.5 py-2 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light focus-visible:ring-offset-4 focus-visible:ring-offset-navy ${
                    active
                      ? "border-accent-light text-white"
                      : "border-transparent text-white/75 hover:border-white/30 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-5 xl:flex">
            <a
              href="tel:+12144949985"
              className="rounded-sm text-sm font-semibold text-white/75 transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light focus-visible:ring-offset-4 focus-visible:ring-offset-navy"
              aria-label="Call ZenTen Vending at 214-494-9985"
            >
              214-494-9985
            </a>
            <Link
              href="/client-services"
              aria-current={pathname === "/client-services" ? "page" : undefined}
              className="rounded-sm text-sm font-semibold text-white/75 transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light focus-visible:ring-offset-4 focus-visible:ring-offset-navy"
            >
              Client Services
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center justify-center rounded-lg bg-accent px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors duration-200 hover:bg-accent-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
            >
              Check Your Location
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/15 text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light focus-visible:ring-offset-2 focus-visible:ring-offset-navy xl:hidden"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls={mobileNavigationId}
          >
            <span aria-hidden="true" className="relative block h-5 w-5">
              <span
                className={`absolute left-0 top-1/2 block h-0.5 w-5 bg-current transition-transform duration-200 ${
                  mobileOpen ? "-translate-y-1/2 rotate-45" : "-translate-y-2"
                }`}
              />
              <span
                className={`absolute left-0 top-1/2 block h-0.5 w-5 -translate-y-1/2 bg-current transition-opacity duration-200 ${
                  mobileOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 top-1/2 block h-0.5 w-5 bg-current transition-transform duration-200 ${
                  mobileOpen ? "-translate-y-1/2 -rotate-45" : "translate-y-1.5"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id={mobileNavigationId}
          className="border-t border-white/10 bg-navy shadow-xl xl:hidden"
        >
          <nav
            className="mx-auto max-w-7xl space-y-1 px-4 py-5 sm:px-6 lg:px-8"
            aria-label="Mobile navigation"
          >
            {navLinks.map((link) => {
              const active = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMobileMenu}
                  aria-current={active ? "page" : undefined}
                  className={`block rounded-lg px-3 py-3 text-base font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light ${
                    active
                      ? "bg-white/10 text-white"
                      : "text-white/75 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            <div className="mt-4 border-t border-white/10 pt-5">
              <Link
                href="/client-services"
                onClick={closeMobileMenu}
                className="mb-4 flex min-h-11 items-center justify-between rounded-lg border border-white/15 px-4 py-2.5 text-sm font-semibold text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light"
              >
                <span>Current client?</span>
                <span>Client Services <span aria-hidden="true">→</span></span>
              </Link>
              <Link
                href="/contact"
                onClick={closeMobileMenu}
                className="inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-accent px-5 py-3 text-base font-bold text-white shadow-sm transition-colors duration-200 hover:bg-accent-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Check Your Location
              </Link>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <a
                  href="tel:+12144949985"
                  onClick={closeMobileMenu}
                  className="inline-flex min-h-11 items-center justify-center rounded-lg border border-white/20 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light"
                  aria-label="Call ZenTen Vending at 214-494-9985"
                >
                  Call
                </a>
                <a
                  href="sms:+12144949985"
                  onClick={closeMobileMenu}
                  className="inline-flex min-h-11 items-center justify-center rounded-lg border border-white/20 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light"
                  aria-label="Text ZenTen Vending at 214-494-9985"
                >
                  Text
                </a>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
