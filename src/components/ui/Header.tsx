import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { HudControls } from "@/features/view/HudControls";
import { ViewSwitch } from "@/features/view/ViewSwitch";
import { NAV_ITEMS } from "@/lib/site";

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
    </ul>
  );
}

export function Header({ name }: { name: string }) {
  return (
    <header className="site-header no-print relative z-30 border-b border-line bg-navy">
      <Container>
        <div className="header-bar relative flex min-h-14 flex-wrap items-center gap-x-2 gap-y-1 py-1 md:h-14 md:flex-nowrap md:gap-3 md:py-0 min-[1280px]:flex-nowrap min-[1280px]:gap-2">
          <Link
            href="/"
            className="site-brand tap inline-flex min-w-0 items-center truncate font-display text-sm font-semibold text-ink hover:text-accent md:text-base"
          >
            {name}
          </Link>
          <ViewSwitch />
          <nav aria-label="Primary" className="header-nav hidden md:block">
            <NavLinks />
          </nav>
          <span id="run-pill-slot" className="run-pill-slot shrink-0" />
          <span id="issue-slot" className="hidden min-[480px]:inline-flex shrink-0" />
          <span
            id="hud-slot"
            className="ml-auto inline-flex shrink-0 items-center gap-1"
          >
            <HudControls />
          </span>
          <details className="group relative shrink-0 md:hidden">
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
