import Link from "next/link";

type CTAButtonsProps = {
  center?: boolean;
  className?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  tone?: "light" | "dark";
  variant?: "light" | "dark";
};

function isExternal(href: string) {
  return href.startsWith("http://") || href.startsWith("https://");
}

export function CTAButtons({
  center = true,
  className = "",
  primaryHref = "/contact",
  primaryLabel = "Check Your Location",
  secondaryHref =
    "https://calendly.com/bryan-zentenvending/15-minute-meeting",
  secondaryLabel = "Book a 15-Minute Call",
  tone = "light",
  variant,
}: CTAButtonsProps) {
  const resolvedTone = variant ?? tone;
  const primaryClasses = `inline-flex min-h-12 items-center justify-center rounded-lg bg-accent px-7 py-3 text-base font-bold text-white shadow-sm transition-colors duration-200 hover:bg-accent-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light focus-visible:ring-offset-2 ${
    resolvedTone === "dark"
      ? "focus-visible:ring-offset-navy"
      : "focus-visible:ring-offset-white"
  }`;
  const secondaryClasses = `inline-flex min-h-12 items-center justify-center rounded-lg border px-7 py-3 text-base font-bold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light focus-visible:ring-offset-2 ${
    resolvedTone === "dark"
      ? "border-white/30 text-white hover:bg-white/10 focus-visible:ring-offset-navy"
      : "border-navy/25 text-navy hover:border-navy hover:bg-navy hover:text-white focus-visible:ring-offset-white"
  }`;

  const primary = isExternal(primaryHref) ? (
    <a
      href={primaryHref}
      target="_blank"
      rel="noopener noreferrer"
      className={primaryClasses}
    >
      {primaryLabel}
    </a>
  ) : (
    <Link href={primaryHref} className={primaryClasses}>
      {primaryLabel}
    </Link>
  );

  const secondary = isExternal(secondaryHref) ? (
    <a
      href={secondaryHref}
      target="_blank"
      rel="noopener noreferrer"
      className={secondaryClasses}
    >
      {secondaryLabel}
    </a>
  ) : (
    <Link href={secondaryHref} className={secondaryClasses}>
      {secondaryLabel}
    </Link>
  );

  return (
    <div
      className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap ${
        center ? "justify-center" : ""
      } ${className}`}
    >
      {primary}
      {secondary}
    </div>
  );
}
