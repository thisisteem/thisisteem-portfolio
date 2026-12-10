"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { burstConfetti } from "@/features/motion/confetti";
import {
  DEBUG_PAINT_EVENT,
  RELOAD_WAVE_EVENT,
  REPLAY_HERO_EVENT,
  RELEASE_BURST_EVENT,
  dispatchDebugPaint,
  dispatchReleaseBurst,
  dispatchReplayHero,
} from "@/features/motion/events";
import { bindInkRipple } from "@/features/motion/ink";
import { motionKeysBlocked } from "@/features/motion/keys";
import { LintHunt } from "@/features/motion/LintHunt";
import {
  prefersReducedMotion,
  subscribeReducedMotion,
  syncReducedMotionAttr,
} from "@/features/motion/prefers";
import {
  playHeadingReload,
  playReloadWave,
  sectionInView,
} from "@/features/motion/reload-wave";
import {
  readHeroIntroSkip,
  writeHeroIntroSkip,
} from "@/features/motion/storage";

const STA_SECTION_ID = "sta-friends-case-study";
const SEAM_MS = 900;

const JOURNEY = [
  { id: "hero", label: "Running hero…", step: 1, total: 6 },
  {
    id: "sta-friends-case-study",
    label: "Running STA Friends…",
    step: 2,
    total: 6,
  },
  { id: "projects", label: "Running projects…", step: 3, total: 6 },
  { id: "experience", label: "Running experience…", step: 4, total: 6 },
  { id: "skills", label: "Running skills…", step: 5, total: 6 },
  { id: "contact", label: "Release v2027.1", step: 6, total: 6 },
] as const;

type JourneyStep = (typeof JOURNEY)[number];
type HeroPhase = "boot" | "paint" | "diff" | "wave" | "reloaded" | "idle";

const DESKTOP: { phase: HeroPhase; at: number }[] = [
  { phase: "boot", at: 0 },
  { phase: "paint", at: 300 },
  { phase: "diff", at: 900 },
  { phase: "wave", at: 1300 },
  { phase: "reloaded", at: 1900 },
  { phase: "idle", at: 2400 },
];

const MOBILE: { phase: HeroPhase; at: number }[] = [
  { phase: "boot", at: 0 },
  { phase: "paint", at: 250 },
  { phase: "diff", at: 750 },
  { phase: "wave", at: 1100 },
  { phase: "reloaded", at: 1600 },
  { phase: "idle", at: 2000 },
];

function setHeroPhase(hero: HTMLElement, phase: HeroPhase, ms?: number) {
  hero.dataset.heroPhase = phase;
  const msNode = hero.querySelector("[data-reload-ms]");
  if (phase === "reloaded" && ms !== undefined) {
    if (msNode) {
      msNode.textContent = `${Math.max(1, Math.round(ms))}ms`;
    }
  } else if (msNode && phase !== "reloaded") {
    msNode.textContent = "";
  }
  if (phase === "idle") {
    hero.removeAttribute("data-hero-replay");
  }
}

function resetHeroLog(hero: HTMLElement) {
  hero.querySelectorAll<HTMLElement>(".hero-log-line").forEach((line) => {
    line.style.width = "";
    line.style.animation = "none";
    void line.offsetWidth;
    line.style.animation = "";
  });
}

function introAllowed() {
  return !prefersReducedMotion() && window.location.hash === "";
}

function subscribeIntro(onChange: () => void) {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  motion.addEventListener("change", onChange);
  window.addEventListener("hashchange", onChange);
  return () => {
    motion.removeEventListener("change", onChange);
    window.removeEventListener("hashchange", onChange);
  };
}

function morphPhoneToThumb() {
  const phone = document.querySelector<HTMLElement>(".sta-phone-screen");
  const thumb = document.querySelector<HTMLElement>("[data-morph-thumb]");
  if (!phone || !thumb || prefersReducedMotion()) {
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

function sizeCards() {
  document.querySelectorAll<HTMLElement>(".project-card").forEach((card) => {
    const rect = card.getBoundingClientRect();
    card.dataset.sizeLabel = `${Math.round(rect.width)}×${Math.round(rect.height)}`;
  });
}

export function MotionLayer() {
  const introTimers = useRef<number[]>([]);
  const startedAt = useRef(0);
  const allowed = useSyncExternalStore(
    subscribeIntro,
    introAllowed,
    () => false,
  );
  const [introDone, setIntroDone] = useState(() => {
    if (typeof document === "undefined") {
      return true;
    }
    if (document.documentElement.hasAttribute("data-reduced-motion")) {
      return true;
    }
    if (readHeroIntroSkip()) {
      return true;
    }
    const phase = document
      .querySelector<HTMLElement>("[data-hero]")
      ?.getAttribute("data-hero-phase");
    return phase === "idle" || phase === "reloaded";
  });
  const showRunPill = useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia("(min-width: 768px)");
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia("(min-width: 768px)").matches,
    () => true,
  );
  const [strip, setStrip] = useState<JourneyStep | null>(null);
  const [reloaded, setReloaded] = useState(false);
  const [debugOn, setDebugOn] = useState(false);
  const reloadHide = useRef(0);
  const introLive = allowed && !introDone;
  const lintReady = !allowed || introDone;

  const finishIntro = useCallback(() => {
    introTimers.current.forEach((id) => window.clearTimeout(id));
    introTimers.current = [];
    writeHeroIntroSkip();
    const hero = document.querySelector<HTMLElement>("[data-hero]");
    if (hero) {
      const elapsed = performance.now() - startedAt.current;
      setHeroPhase(hero, "reloaded", elapsed);
      hero.removeAttribute("data-hero-replay");
      window.setTimeout(() => setHeroPhase(hero, "idle"), 420);
    }
    setIntroDone(true);
  }, []);

  const runIntro = useCallback((options: { replay?: boolean } = {}) => {
    const replay = options.replay === true;
    const hero = document.querySelector<HTMLElement>("[data-hero]");
    if (!hero || prefersReducedMotion() || window.location.hash !== "") {
      if (hero) {
        setHeroPhase(hero, "idle");
      }
      window.setTimeout(() => setIntroDone(true), 0);
      return;
    }

    introTimers.current.forEach((id) => window.clearTimeout(id));
    introTimers.current = [];
    window.setTimeout(() => setIntroDone(false), 0);
    startedAt.current = performance.now();
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const timeline = replay
      ? mobile
        ? [
            { phase: "paint" as const, at: 0 },
            { phase: "diff" as const, at: 500 },
            { phase: "wave" as const, at: 850 },
            { phase: "reloaded" as const, at: 1350 },
            { phase: "idle" as const, at: 1750 },
          ]
        : [
            { phase: "paint" as const, at: 0 },
            { phase: "diff" as const, at: 600 },
            { phase: "wave" as const, at: 1000 },
            { phase: "reloaded" as const, at: 1600 },
            { phase: "idle" as const, at: 2000 },
          ]
      : mobile
        ? MOBILE
        : DESKTOP;
    const axis = mobile ? "y" : "x";
    hero.dataset.reloadAxis = axis;
    if (replay) {
      hero.dataset.heroReplay = "";
      resetHeroLog(hero);
      setHeroPhase(hero, "paint");
    } else {
      hero.removeAttribute("data-hero-replay");
      if (hero.dataset.heroPhase !== "boot") {
        resetHeroLog(hero);
        setHeroPhase(hero, "boot");
      }
    }

    for (const step of timeline) {
      introTimers.current.push(
        window.setTimeout(() => {
          const elapsed = performance.now() - startedAt.current;
          setHeroPhase(hero, step.phase, elapsed);
          if (step.phase === "wave") {
            void playReloadWave(hero, { axis, source: "hero" });
          }
          if (step.phase === "reloaded" || step.phase === "idle") {
            setIntroDone(true);
            writeHeroIntroSkip();
          }
        }, step.at),
      );
    }
  }, []);

  useEffect(() => {
    syncReducedMotionAttr();
    return subscribeReducedMotion(syncReducedMotionAttr);
  }, []);

  useEffect(() => {
    if (!allowed) {
      const hero = document.querySelector<HTMLElement>("[data-hero]");
      if (hero) {
        setHeroPhase(hero, "idle");
      }
      return;
    }
    const hero = document.querySelector<HTMLElement>("[data-hero]");
    if (hero && readHeroIntroSkip()) {
      setHeroPhase(hero, "idle");
      window.setTimeout(() => setIntroDone(true), 0);
      return;
    }
    runIntro();

    const skip = () => finishIntro();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        skip();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("wheel", skip, { passive: true, once: true });
    window.addEventListener("scroll", skip, { passive: true, once: true });
    window.addEventListener("touchmove", skip, { passive: true, once: true });

    return () => {
      introTimers.current.forEach((id) => window.clearTimeout(id));
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("wheel", skip);
      window.removeEventListener("scroll", skip);
      window.removeEventListener("touchmove", skip);
    };
  }, [allowed, finishIntro, runIntro]);

  useEffect(() => {
    const onReplay = () => {
      if (prefersReducedMotion()) {
        return;
      }
      const section = sectionInView();
      const hero = document.querySelector<HTMLElement>("[data-hero]");
      if (section?.dataset.hero !== undefined || section?.id === "hero") {
        runIntro({ replay: true });
        return;
      }
      if (section) {
        playHeadingReload(section);
        void playReloadWave(section, {
          axis: window.matchMedia("(max-width: 767px)").matches ? "y" : "x",
          source: "manual",
        });
      } else if (hero) {
        runIntro({ replay: true });
      }
    };
    window.addEventListener(REPLAY_HERO_EVENT, onReplay);
    return () => window.removeEventListener(REPLAY_HERO_EVENT, onReplay);
  }, [runIntro]);

  useEffect(() => {
    const sections = [
      ...document.querySelectorAll<HTMLElement>("main > section"),
    ];
    if (sections.length === 0) {
      return;
    }

    const reduced = prefersReducedMotion();
    const played = new Set<string>();

    const markEntered = (section: HTMLElement, wave: boolean) => {
      section.classList.add("is-in");
      playHeadingReload(section);
      if (!wave || reduced || section.dataset.hero !== undefined) {
        return;
      }
      void playReloadWave(section, { source: "enter" });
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
            document.documentElement.classList.add("seam-hero-sta");
            window.setTimeout(
              () => document.documentElement.classList.remove("seam-hero-sta"),
              SEAM_MS,
            );
          }
          if (section.id === "projects") {
            if (!played.has("sta-proj")) {
              played.add("sta-proj");
              morphPhoneToThumb();
            }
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

    return () => enterIo.disconnect();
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
        }
      },
      {
        threshold: [0, 0.15, 0.35, 0.5, 0.75, 1],
        rootMargin: "-20% 0px -45% 0px",
      },
    );
    nodes.forEach((node) => journeyIo.observe(node));
    return () => journeyIo.disconnect();
  }, []);

  useEffect(() => {
    if (!showRunPill || !strip) {
      return;
    }
    const pill = document.querySelector<HTMLElement>(".run-pill");
    if (!pill) {
      return;
    }
  const blockSelector =
      "main .project-card, main .skills-group, main .pipeline-stage, main .sta-phone-wrap, main .btn, main a.tap, main button.tap";
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = pill.getBoundingClientRect();
      if (rect.width < 1 || rect.height < 1) {
        pill.removeAttribute("data-occluded");
        return;
      }
      const points = [
        [rect.left + rect.width * 0.5, rect.top + rect.height * 0.5],
        [rect.left + 4, rect.bottom - 4],
        [rect.right - 4, rect.bottom - 4],
      ] as const;
      let occluded = false;
      for (const [x, y] of points) {
        const stack = document.elementsFromPoint(x, y);
        for (const el of stack) {
          if (el === pill || pill.contains(el)) {
            break;
          }
          if (
            el instanceof HTMLElement &&
            (el.matches(blockSelector) || el.closest(blockSelector))
          ) {
            occluded = true;
            break;
          }
        }
        if (occluded) {
          break;
        }
      }
      if (occluded) {
        pill.setAttribute("data-occluded", "");
      } else {
        pill.removeAttribute("data-occluded");
      }
    };
    const schedule = () => {
      if (frame) {
        return;
      }
      frame = window.requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.cancelAnimationFrame(frame);
      pill.removeAttribute("data-occluded");
    };
  }, [showRunPill, strip]);

  useEffect(() => {
    const pipeline = document.querySelector<HTMLElement>("[data-pipeline]");
    const section = document.getElementById("experience");
    if (!pipeline || !section) {
      return;
    }
    const stages = [...pipeline.querySelectorAll<HTMLElement>("[data-stage]")];
    if (stages.length === 0) {
      return;
    }
    if (prefersReducedMotion()) {
      stages.forEach((stage) => {
        stage.dataset.state = "passed";
      });
      pipeline.dataset.passed = "complete";
      return;
    }

    let passedCount = 0;
    let complete = false;
    let started = false;
    let runningTimer = 0;

    const logDurationFor = (stage: HTMLElement) => {
      const lines = stage.querySelectorAll(".pipeline-log-line").length || 1;
      return lines * 90 + 420;
    };

    const applyStates = () => {
      stages.forEach((stage, i) => {
        if (i < passedCount) {
          stage.dataset.state = "passed";
        } else if (i === passedCount) {
          stage.dataset.state = "running";
        } else {
          stage.dataset.state = "queued";
        }
      });
      if (passedCount >= stages.length) {
        complete = true;
        pipeline.dataset.passed = "complete";
      } else {
        pipeline.dataset.passed = String(passedCount);
      }
    };

    const advanceStage = () => {
      window.clearTimeout(runningTimer);
      if (complete || passedCount >= stages.length) {
        if (passedCount >= stages.length) {
          complete = true;
          pipeline.dataset.passed = "complete";
          stages.forEach((stage) => {
            stage.dataset.state = "passed";
          });
        }
        return;
      }
      applyStates();
      const stage = stages[passedCount];
      runningTimer = window.setTimeout(() => {
        passedCount += 1;
        if (passedCount >= stages.length) {
          complete = true;
          stages.forEach((s) => {
            s.dataset.state = "passed";
          });
          pipeline.dataset.passed = "complete";
          return;
        }
        advanceStage();
      }, logDurationFor(stage));
    };

    const sectionIo = new IntersectionObserver(
      (entries) => {
        if (complete || started) {
          return;
        }
        if (!entries.some((entry) => entry.isIntersecting)) {
          return;
        }
        started = true;
        passedCount = 0;
        advanceStage();
        sectionIo.disconnect();
      },
      { threshold: 0.12, rootMargin: "0px 0px -25% 0px" },
    );

    sectionIo.observe(section);
    return () => {
      window.clearTimeout(runningTimer);
      sectionIo.disconnect();
    };
  }, []);

  useEffect(() => {
    const contact = document.getElementById("contact");
    if (!contact) {
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            contact.classList.add("is-building");
            dispatchReleaseBurst();
            io.disconnect();
          }
        }
      },
      { threshold: 0.28 },
    );
    io.observe(contact);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onWave = () => {
      setReloaded(true);
      window.clearTimeout(reloadHide.current);
      reloadHide.current = window.setTimeout(() => setReloaded(false), 900);
    };
    window.addEventListener(RELOAD_WAVE_EVENT, onWave);
    return () => {
      window.removeEventListener(RELOAD_WAVE_EVENT, onWave);
      window.clearTimeout(reloadHide.current);
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (motionKeysBlocked(event) || event.repeat) {
        return;
      }
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      if (key === "d") {
        event.preventDefault();
        dispatchDebugPaint(
          !document.documentElement.hasAttribute("data-debug-paint"),
        );
      }
      if (key === "r") {
        event.preventDefault();
        dispatchReplayHero();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const onToggle = (event: Event) => {
      const detail = (event as CustomEvent<{ on?: boolean }>).detail;
      if (typeof detail?.on === "boolean") {
        setDebugOn(detail.on);
      } else {
        setDebugOn((on) => !on);
      }
    };
    window.addEventListener(DEBUG_PAINT_EVENT, onToggle);
    return () => window.removeEventListener(DEBUG_PAINT_EVENT, onToggle);
  }, []);

  useEffect(() => {
    let cancelled = false;
    if (!debugOn) {
      void import("@/features/inspector/debug-paint").then((mod) => {
        if (!cancelled) {
          mod.setDebugPaint(false);
        }
      });
      return () => {
        cancelled = true;
      };
    }
    void import("@/features/inspector/debug-paint").then((mod) => {
      if (!cancelled) {
        mod.setDebugPaint(true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [debugOn]);

  useEffect(() => {
    const onRelease = () => burstConfetti();
    window.addEventListener(RELEASE_BURST_EVENT, onRelease);
    return () => window.removeEventListener(RELEASE_BURST_EVENT, onRelease);
  }, []);

  useEffect(() => bindInkRipple(), []);

  useEffect(() => {
    sizeCards();
    const onEnter = (event: PointerEvent) => {
      const card = (event.target as Element | null)?.closest?.(".project-card");
      if (card instanceof HTMLElement) {
        const rect = card.getBoundingClientRect();
        card.dataset.sizeLabel = `${Math.round(rect.width)}×${Math.round(rect.height)}`;
      }
    };
    document.addEventListener("pointerover", onEnter);
    return () => document.removeEventListener("pointerover", onEnter);
  }, []);

  return (
    <>
      {introLive ? (
        <button
          type="button"
          className="hero-skip tap"
          data-no-ink=""
          onClick={finishIntro}
        >
          Skip intro
        </button>
      ) : null}

      {strip && showRunPill ? (
        <div className="run-pill no-print" aria-hidden="true">
          <span
            className="run-pill-dot"
            data-reloaded={reloaded ? "" : undefined}
          />
          <span className="run-pill-label">
            {reloaded ? "Reloaded" : strip.label}
          </span>
          <span className="run-pill-track">
            <span
              className="run-pill-bar"
              style={{ width: `${(strip.step / strip.total) * 100}%` }}
            />
          </span>
          <span className="run-pill-count">
            {strip.step}/{strip.total}
          </span>
        </div>
      ) : null}

      <LintHunt ready={lintReady} />
    </>
  );
}
