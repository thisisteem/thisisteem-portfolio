"use client";

import { usePathname, useRouter } from "next/navigation";
import { flushSync } from "react-dom";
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
  const router = useRouter();
  const current = viewFromPath(pathname);

  const onClick = (event: React.MouseEvent<HTMLAnchorElement>, next: SiteView) => {
    const el = event.currentTarget;
    const targetPath = next === "quick" ? "/resume" : "/";
    writeView(next);
    setWipeOrigin(el);
    if (targetPath === pathname) {
      return;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || typeof document.startViewTransition !== "function") {
      return;
    }
    event.preventDefault();
    document.startViewTransition(() => {
      flushSync(() => {
        router.push(targetPath);
      });
    });
  };

  return (
    <nav aria-label="Site mode" className="view-switch">
      {/* Client router.push inside startViewTransition; plain href when JS/reduced motion is off. */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a
        href="/"
        className={clsx(
          "view-switch-link tap",
          current === "animated" && "is-current",
        )}
        aria-current={current === "animated" ? "page" : undefined}
        onClick={(event) => onClick(event, "animated")}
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
        onClick={(event) => onClick(event, "quick")}
      >
        Quick view
      </a>
    </nav>
  );
}
