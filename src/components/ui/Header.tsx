import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { HudControls } from "@/features/view/HudControls";
import { ViewSwitch } from "@/features/view/ViewSwitch";
import { HeaderNavLinks } from "@/components/ui/HeaderNavLinks";

export function Header({ name }: { name: string }) {
  return (
    <header className="site-header no-print relative z-50 border-b border-line bg-navy">
      <Container>
        <div className="header-bar relative flex min-h-14 flex-wrap items-center gap-x-2 gap-y-1 py-1 min-[1280px]:flex-nowrap min-[1280px]:gap-2 md:h-14 md:flex-nowrap md:gap-3 md:py-0">
          <Link
            href="/"
            className="site-brand tap inline-flex min-w-0 items-center truncate font-display text-sm font-semibold text-ink hover:text-accent md:text-base"
          >
            {name}
          </Link>
          <ViewSwitch />
          <nav aria-label="Primary" className="header-nav hidden md:block">
            <HeaderNavLinks />
          </nav>
          <span id="run-pill-slot" className="run-pill-slot shrink-0" />
          <span
            id="issue-slot"
            className="hidden shrink-0 min-[480px]:inline-flex"
          />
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
              className="elev-3 absolute top-full right-0 z-40 mt-2 w-56 border border-line bg-navy-raised p-2"
            >
              <p
                id="issue-slot-mobile"
                className="issue-count-mobile mb-2 border-b border-line px-2 pb-2 font-mono text-xs text-muted empty:hidden md:hidden"
              />
              <HeaderNavLinks />
            </nav>
          </details>
        </div>
      </Container>
    </header>
  );
}
