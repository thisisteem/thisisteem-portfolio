"use client";

import { usePathname } from "next/navigation";
import { NAV_ITEMS, navItemHref } from "@/lib/site";

function scrollToHash(hash: string) {
  const id = hash.replace(/^#/, "");
  const target = document.getElementById(id);
  if (!target) {
    return false;
  }
  target.scrollIntoView({ behavior: "smooth", block: "start" });
  const next = `#${id}`;
  if (window.location.hash !== next) {
    window.history.pushState(null, "", next);
  }
  return true;
}

export function HeaderNavLinks() {
  const pathname = usePathname() ?? "/";

  return (
    <ul className="flex flex-col gap-1 md:flex-row md:items-center md:gap-0">
      {NAV_ITEMS.map((item) => {
        const href = navItemHref(item.hash, pathname);
        const onHome = pathname === "/" || pathname === "";
        return (
          <li key={item.hash}>
            <a
              href={href}
              className="tap inline-flex w-full cursor-pointer items-center px-3 text-sm text-muted hover:text-accent md:w-auto"
              onClick={(event) => {
                if (!onHome) {
                  return;
                }
                event.preventDefault();
                scrollToHash(`#${item.hash}`);
              }}
            >
              {item.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}