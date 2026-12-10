import Link from "next/link";
import type { ReactNode } from "react";
import { clsx } from "clsx";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  download?: boolean;
  external?: boolean;
  "data-case-study"?: string;
  "data-widget"?: string;
};

function isInternalPath(href: string, download?: boolean) {
  return (
    !download &&
    href.startsWith("/") &&
    !href.startsWith("/#") &&
    !href.endsWith(".pdf")
  );
}

export function ButtonLink({
  href,
  children,
  variant = "secondary",
  className,
  download,
  external,
  "data-case-study": caseStudy,
  "data-widget": dataWidget,
}: ButtonLinkProps) {
  const classes = clsx(
    "tap inline-flex cursor-pointer items-center justify-center gap-2 px-4 text-sm font-medium",
    variant === "primary" && "bg-accent text-on-accent hover:bg-accent-deep",
    variant === "secondary" &&
      "border border-accent text-accent hover:bg-navy-raised",
    variant === "ghost" &&
      "border border-line text-ink hover:border-accent hover:text-accent",
    className,
  );

  if (isInternalPath(href, download)) {
    return (
      <Link
        href={href}
        className={classes}
        data-case-study={caseStudy}
        data-widget={dataWidget}
      >
        {children}
      </Link>
    );
  }

  return (
    <a
      href={href}
      download={download || undefined}
      data-case-study={caseStudy}
      data-widget={dataWidget}
      className={classes}
      {...(external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : undefined)}
    >
      {children}
    </a>
  );
}
