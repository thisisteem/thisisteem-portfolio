"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ComponentType,
} from "react";
import { Mascot } from "@/features/motion/Mascot";

const SNAP_AT_MS = 150;
const FLASH_AT_MS = 1000;
const DONE_AT_MS = 1280;
const SECTION_FLASH_MS = 240;
const SEAM_MS = 900;
const STA_SECTION_ID = "sta-friends-case-study";

const HUD = [
  "state: layout boxes (debug paint)",
  "state: boxes snapped",
  "state: hot reload",
  "state: rendered",
] as const;

const JOURNEY = [
  { id: "hero", label: "Running hero… 1/6", step: 1, pose: "point" as const },
  {
    id: "sta-friends-case-study",
    label: "Running STA Friends… 2/6",
    step: 2,
    pose: "point" as const,
  },
  {
    id: "projects",
    label: "Running projects… 3/6",
    step: 3,
    pose: "carry" as const,
  },
  {
    id: "experience",
    label: "Running experience… 4/6",
    step: 4,
    pose: "walk" as const,
  },
  {
    id: "skills",
    label: "Running skills… 5/6",
    step: 5,
    pose: "lift" as const,
  },
  {
    id: "contact",
    label: "Release v2027.1 ✓ 6/6",
    step: 6,
    pose: "flag" as const,
  },
] as const;

type JourneyStep = (typeof JOURNEY)[number];

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function extrasOff() {
  return document.documentElement.hasAttribute("data-extras-off");
}

function setHeroPhase(hero: HTMLElement, phase: "0" | "1" | "2" | "3") {
  hero.dataset.heroPhase = phase;
  const hud = hero.querySelector(".hero-hud");
  if (hud) {
    hud.textContent = HUD[Number(phase)];
  }
}

function subscribeMotionPref(onChange: () => void) {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  motion.addEventListener("change", onChange);
  window.addEventListener("hashchange", onChange);
  return () => {
    motion.removeEventListener("change", onChange);
    window.removeEventListener("hashchange", onChange);
  };
}

function introIsAllowed() {
  return !prefersReducedMotion() && window.location.hash === "";
}

function playOnce(flag: Set<string>, id: string, run: () => void) {
  if (flag.has(id) || prefersReducedMotion() || extrasOff()) {
    return;
  }
  flag.add(id);
  run();
}

export function MotionLayer() {
  const introTimers = useRef<number[]>([]);
  const introAllowed = useSyncExternalStore(
    subscribeMotionPref,
    introIsAllowed,
    () => false,
  );
  const [introDone, setIntroDone] = useState(false);
  const [strip, setStrip] = useState<JourneyStep | null>(null);
  const [stripPinned, setStripPinned] = useState(false);
  const [pose, setPose] = useState<JourneyStep["pose"]>("point");
  const [Cursor, setCursor] = useState<ComponentType | null>(null);
  const introLive = introAllowed && !introDone;

  const finishIntro = useCallback(() => {
    introTimers.current.forEach((id) => window.clearTimeout(id));
    introTimers.current = [];
    const hero = document.querySelector<HTMLElement>("[data-hero]");
    if (hero) {
      setHeroPhase(hero, "3");
    }
    setIntroDone(true);
  }, []);

  useEffect(() => {
    const hero = document.querySelector<HTMLElement>("[data-hero]");
    if (!hero || !introAllowed) {
      if (hero) {
        setHeroPhase(hero, "3");
      }
      return;
    }

    setHeroPhase(hero, "0");
    introTimers.current = [
      window.setTimeout(() => setHeroPhase(hero, "1"), SNAP_AT_MS),
      window.setTimeout(() => setHeroPhase(hero, "2"), FLASH_AT_MS),
      window.setTimeout(finishIntro, DONE_AT_MS),
    ];

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        finishIntro();
      }
    };

    window.addEventListener("keydown", onKey);
    window.addEventListener("wheel", finishIntro, {
      passive: true,
      once: true,
    });
    window.addEventListener("touchmove", finishIntro, {
      passive: true,
      once: true,
    });

    return () => {
      introTimers.current.forEach((id) => window.clearTimeout(id));
      introTimers.current = [];
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("wheel", finishIntro);
      window.removeEventListener("touchmove", finishIntro);
    };
  }, [finishIntro, introAllowed]);

  useEffect(() => {
    const sections = [
      ...document.querySelectorAll<HTMLElement>("main > section"),
    ];
    if (sections.length === 0) {
      return;
    }

    const reduced = prefersReducedMotion();
    const flashTimers = new Map<HTMLElement, number>();
    const played = new Set<string>();

    const markEntered = (section: HTMLElement, flash: boolean) => {
      section.classList.add("is-in");
      if (
        !flash ||
        reduced ||
        extrasOff() ||
        section.dataset.hero !== undefined
      ) {
        return;
      }
      section.classList.add("is-flash");
      const timer = window.setTimeout(() => {
        section.classList.remove("is-flash");
        flashTimers.delete(section);
      }, SECTION_FLASH_MS);
      flashTimers.set(section, timer);
    };

    if (reduced) {
      sections.forEach((section) => markEntered(section, false));
      return;
    }

    const enterIo = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            continue;
          }
          const section = entry.target as HTMLElement;
          markEntered(section, true);
          if (section.id === STA_SECTION_ID) {
            playOnce(played, "hero-sta", () => {
              document.documentElement.classList.add("seam-hero-sta");
              window.setTimeout(
                () =>
                  document.documentElement.classList.remove("seam-hero-sta"),
                SEAM_MS,
              );
            });
          }
          if (section.id === "projects") {
            playOnce(played, "sta-proj", () => morphPhoneToThumb());
          }
          if (section.id === "experience") {
            playOnce(played, "proj-exp", () => {
              document.documentElement.classList.add("seam-proj-exp");
              window.setTimeout(
                () =>
                  document.documentElement.classList.remove("seam-proj-exp"),
                SEAM_MS,
              );
            });
          }
          if (section.id === "skills") {
            playOnce(played, "exp-skills", () => {
              document.documentElement.classList.add("seam-exp-skills");
              window.setTimeout(
                () =>
                  document.documentElement.classList.remove("seam-exp-skills"),
                SEAM_MS,
              );
            });
          }
          if (section.id === "contact") {
            playOnce(played, "skills-rel", () => {
              document.documentElement.classList.add("seam-skills-rel");
              window.setTimeout(
                () =>
                  document.documentElement.classList.remove("seam-skills-rel"),
                SEAM_MS,
              );
            });
          }
          enterIo.unobserve(section);
        }
      },
      { threshold: 0.16, rootMargin: "0px 0px -10% 0px" },
    );

    for (const section of sections) {
      const rect = section.getBoundingClientRect();
      const alreadyIn = rect.top < window.innerHeight * 0.9 && rect.bottom > 64;
      if (alreadyIn || section.dataset.hero !== undefined) {
        markEntered(section, false);
        continue;
      }
      if (section.id !== STA_SECTION_ID) {
        section.classList.add("is-pending");
      }
      enterIo.observe(section);
    }

    return () => {
      enterIo.disconnect();
      flashTimers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  useEffect(() => {
    const nodes = JOURNEY.map((step) =>
      document.getElementById(step.id),
    ).filter((node): node is HTMLElement => node !== null);
    if (nodes.length === 0) {
      return;
    }

    const ratios = new Map<string, number>();
    const journeyIo = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRatio : 0,
          );
        }
        let best: JourneyStep | null = null;
        let bestRatio = 0;
        for (const step of JOURNEY) {
          const ratio = ratios.get(step.id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            best = step;
          }
        }
        if (best) {
          setStrip(best);
          setPose(best.pose);
        }
      },
      {
        threshold: [0, 0.15, 0.35, 0.5, 0.75, 1],
        rootMargin: "-20% 0px -45% 0px",
      },
    );
    nodes.forEach((node) => journeyIo.observe(node));

    const pinStrip = () => setStripPinned(true);
    window.addEventListener("scroll", pinStrip, { passive: true, once: true });
    window.addEventListener("wheel", pinStrip, { passive: true, once: true });
    window.addEventListener("touchmove", pinStrip, {
      passive: true,
      once: true,
    });

    return () => {
      journeyIo.disconnect();
      window.removeEventListener("scroll", pinStrip);
      window.removeEventListener("wheel", pinStrip);
      window.removeEventListener("touchmove", pinStrip);
    };
  }, []);

  useEffect(() => {
    const pipeline = document.querySelector<HTMLElement>("[data-pipeline]");
    if (!pipeline) {
      return;
    }
    const stages = [...pipeline.querySelectorAll<HTMLElement>("[data-stage]")];
    if (stages.length === 0 || prefersReducedMotion()) {
      return;
    }

    const ratios = new Map<Element, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(
            entry.target,
            entry.isIntersecting ? entry.intersectionRatio : 0,
          );
        }
        let current = 0;
        let best = -1;
        const visible = stages.filter(
          (stage) => (ratios.get(stage) ?? 0) > 0.12,
        ).length;
        if (visible >= Math.max(2, stages.length - 1)) {
          current = stages.length - 1;
        } else {
          stages.forEach((stage, i) => {
            const ratio = ratios.get(stage) ?? 0;
            if (ratio > best) {
              best = ratio;
              current = i;
            }
          });
        }
        stages.forEach((stage, i) => {
          const state =
            i < current ? "passed" : i === current ? "running" : "queued";
          stage.dataset.state = state;
        });
        pipeline.dataset.passed = String(current);
      },
      { threshold: [0, 0.35, 0.6, 1], rootMargin: "-30% 0px -40% 0px" },
    );
    stages.forEach((stage) => io.observe(stage));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!fine.matches || prefersReducedMotion()) {
      return;
    }

    let cancelled = false;
    const load = () => {
      void import("@/features/cursor/CursorRing").then((mod) => {
        if (!cancelled) {
          setCursor(() => mod.CursorRing);
        }
      });
    };

    let idleId = 0;
    let timeoutId = 0;
    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(load, { timeout: 1200 });
    } else {
      timeoutId = window.setTimeout(load, 1);
    }

    return () => {
      cancelled = true;
      if (idleId && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId) {
        window.clearTimeout(timeoutId);
      }
    };
  }, []);

  const showJourney = stripPinned && strip !== null;

  return (
    <>
      {introLive ? (
        <button type="button" className="hero-skip tap" onClick={finishIntro}>
          Skip intro
        </button>
      ) : null}
      <span className="seam-bolt" aria-hidden="true" />
      {showJourney ? (
        <div className="mascot-slot no-print" aria-hidden="true">
          <Mascot pose={pose} />
        </div>
      ) : null}
      {stripPinned && strip ? (
        <div className="status-strip no-print" aria-hidden="true">
          <span>{strip.label}</span>
          <span className="status-strip-track">
            <span
              className="status-strip-bar"
              style={{ width: `${(strip.step / 6) * 100}%` }}
            />
          </span>
        </div>
      ) : null}
      {Cursor ? <Cursor /> : null}
    </>
  );
}

function morphPhoneToThumb() {
  const phone = document.querySelector<HTMLElement>(".sta-phone-screen");
  const thumb = document.querySelector<HTMLElement>("[data-morph-thumb]");
  if (!phone || !thumb) {
    return;
  }
  const from = phone.getBoundingClientRect();
  const to = thumb.getBoundingClientRect();
  if (from.width < 8 || to.width < 8) {
    return;
  }
  const ghost = document.createElement("div");
  ghost.className = "morph-ghost";
  ghost.setAttribute("aria-hidden", "true");
  ghost.style.left = `${from.left}px`;
  ghost.style.top = `${from.top}px`;
  ghost.style.width = `${from.width}px`;
  ghost.style.height = `${from.height}px`;
  const img = phone.querySelector("img");
  if (img) {
    const clone = img.cloneNode(true) as HTMLImageElement;
    clone.removeAttribute("sizes");
    ghost.append(clone);
  }
  document.body.append(ghost);
  const dx = to.left - from.left;
  const dy = to.top - from.top;
  const sx = to.width / from.width;
  const sy = to.height / from.height;
  window.requestAnimationFrame(() => {
    ghost.style.transform = `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`;
    ghost.style.opacity = "0.2";
  });
  window.setTimeout(() => ghost.remove(), SEAM_MS);
}
