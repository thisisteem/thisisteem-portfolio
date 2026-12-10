"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import type { Project } from "@/content/types";
import { CaseStudyBody } from "@/components/projects/CaseStudyBody";
import { clearMorphGhosts } from "@/features/motion/morph-ghost";

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

function focusables(root: HTMLElement): HTMLElement[] {
  return [...root.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
    (element) =>
      !element.hasAttribute("disabled") && element.getClientRects().length > 0,
  );
}

export function CaseStudyDialog({ projects }: { projects: Project[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const skipHashRef = useRef(false);
  const slugs = useRef(new Set(projects.map((project) => project.slug)));
  const [slug, setSlug] = useState<string | null>(null);
  const project = projects.find((item) => item.slug === slug);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }
    if (slug && !dialog.open) {
      dialog.showModal();
    }
    if (!slug && dialog.open) {
      skipHashRef.current = true;
      dialog.close();
    }
  }, [slug]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    const hashSlug = (): string | null => {
      const hash = window.location.hash.replace(/^#/, "");
      return slugs.current.has(hash) ? hash : null;
    };

    const clearHash = () => {
      if (!hashSlug()) {
        return;
      }
      window.history.replaceState(
        null,
        "",
        `${window.location.pathname}${window.location.search}`,
      );
    };

    const applyHash = () => {
      setSlug(hashSlug());
    };

    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }
      const link = target.closest<HTMLAnchorElement>("a[data-case-study]");
      if (!link?.dataset.caseStudy) {
        return;
      }
      const next = link.dataset.caseStudy;
      if (!slugs.current.has(next)) {
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const thumb = link
        .closest("article")
        ?.querySelector<HTMLElement>(".project-shot img, img");
      const open = () => {
        if (window.location.hash !== `#${next}`) {
          window.history.pushState({ caseStudy: next }, "", `#${next}`);
        }
        setSlug(next);
      };
      if (
        !reduced &&
        typeof document.startViewTransition === "function" &&
        thumb
      ) {
        thumb.style.viewTransitionName = "case-hero";
        document.startViewTransition(() => {
          flushSync(open);
          const hero = dialog.querySelector<HTMLElement>(".case-dialog img");
          if (hero) {
            hero.style.viewTransitionName = "case-hero";
          }
          thumb.style.viewTransitionName = "";
        });
        return;
      }
      open();
    };

    const onClose = () => {
      clearMorphGhosts();
      document
        .querySelectorAll<HTMLElement>(".case-hero, .project-shot img")
        .forEach((node) => {
          node.style.viewTransitionName = "";
        });
      if (skipHashRef.current) {
        skipHashRef.current = false;
        return;
      }
      clearHash();
      setSlug(null);
    };

    const onDialogClick = (event: MouseEvent) => {
      if (event.target === dialog) {
        dialog.close();
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (!dialog.open || event.key !== "Tab") {
        return;
      }
      const items = focusables(dialog);
      if (items.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (!dialog.contains(active)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
        return;
      }
      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    applyHash();
    document.addEventListener("click", onClick, true);
    document.addEventListener("keydown", onKeyDown, true);
    window.addEventListener("popstate", applyHash);
    dialog.addEventListener("close", onClose);
    dialog.addEventListener("click", onDialogClick);

    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("keydown", onKeyDown, true);
      window.removeEventListener("popstate", applyHash);
      dialog.removeEventListener("close", onClose);
      dialog.removeEventListener("click", onDialogClick);
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-label="Case study"
      aria-labelledby={project ? "case-study-title" : undefined}
      aria-modal="true"
      tabIndex={-1}
      className="case-dialog elev-3 no-print"
    >
      <div className="p-4 md:p-6">
        <div className="flex justify-end">
          <button
            type="button"
            className="tap inline-flex cursor-pointer items-center border border-line px-3 text-sm text-ink hover:border-accent hover:text-accent"
            onClick={() => dialogRef.current?.close()}
          >
            Close
          </button>
        </div>
        {project ? (
          <div className="relative mt-4">
            <CaseStudyBody project={project} headingId="case-study-title" />
          </div>
        ) : null}
      </div>
    </dialog>
  );
}
