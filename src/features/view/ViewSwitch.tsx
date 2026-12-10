"use client";

import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import { writeView, type SiteView } from "@/features/motion/storage";

function viewFromPath(pathname: string): SiteView {
  return pathname === "/resume" ? "quick" : "animated";
}

function setWipeOrigin(el: HTMLElement) {
  const rect = el.getBoundingClientRect();
  const root = document.documentElement;
  root.style.setProperty("--vt-x", `${rect.left + rect.width / 2}px`);
  root.style.setProperty("--vt-y", `${rect.top + rect.height / 2}px`);
}

export function ViewSwitch() {
  const pathname = usePathname() ?? "/";
  const current = viewFromPath(pathname);

  const onClick = (el: HTMLAnchorElement, next: SiteView) => {
    writeView(next);
    setWipeOrigin(el);
  };

  return (
    <nav aria-label="Site mode" className="view-switch">
      {/* Native anchors so the browser runs a cross-document view transition. */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a
        href="/"
        className={clsx(
          "view-switch-link tap",
          current === "animated" && "is-current",
        )}
        aria-current={current === "animated" ? "page" : undefined}
        onClick={(event) => onClick(event.currentTarget, "animated")}
      >
        Animated
      </a>
      <a
        href="/resume"
        className={clsx(
          "view-switch-link tap",
          current === "quick" && "is-current",
        )}
        aria-current={current === "quick" ? "page" : undefined}
        onClick={(event) => onClick(event.currentTarget, "quick")}
      >
        Quick view
      </a>
    </nav>
  );
}
