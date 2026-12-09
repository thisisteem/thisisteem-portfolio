import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { NAV_ITEMS, QUICK_VIEW } from "@/lib/site";

function NavLinks() {
  return (
    <ul className="flex flex-col gap-1 md:flex-row md:items-center md:gap-0">
      {NAV_ITEMS.map((item) => (
        <li key={item.href}>
          <a
            href={item.href}
            className="tap inline-flex w-full cursor-pointer items-center px-3 text-sm text-muted hover:text-accent md:w-auto"
          >
            {item.label}
          </a>
        </li>
      ))}
      <li>
        <Link
          href={QUICK_VIEW.href}
          className="tap inline-flex w-full cursor-pointer items-center border border-line px-3 text-sm text-ink hover:border-accent hover:text-accent md:ml-2 md:w-auto"
        >
          {QUICK_VIEW.label}
        </Link>
      </li>
    </ul>
  );
}

export function Header({ name }: { name: string }) {
  return (
    <header className="no-print relative z-30 border-b border-line bg-navy">
      <Container>
        <div className="relative flex h-14 items-center gap-4">
          <Link
            href="/"
            className="tap inline-flex max-w-[70%] items-center font-display text-sm font-semibold text-ink hover:text-accent md:text-base"
          >
            {name}
          </Link>
          <span id="egg-slot" hidden />
          <nav aria-label="Primary" className="ml-auto hidden md:block">
            <NavLinks />
          </nav>
          <details className="group relative ml-auto md:hidden">
            <summary className="tap inline-flex cursor-pointer items-center justify-center border border-line px-3 text-ink hover:border-accent hover:text-accent">
              <Menu className="size-5 group-open:hidden" aria-hidden="true" />
              <X
                className="hidden size-5 group-open:inline"
                aria-hidden="true"
              />
              <span className="sr-only">Menu</span>
            </summary>
            <nav
              aria-label="Primary"
              className="absolute top-full right-0 z-40 mt-2 w-56 border border-line bg-navy-mid p-2"
            >
              <NavLinks />
            </nav>
          </details>
        </div>
      </Container>
    </header>
  );
}
