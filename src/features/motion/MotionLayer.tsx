"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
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
  clearMorphGhosts,
  morphPhoneToThumb,
} from "@/features/motion/morph-ghost";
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

const LETTER_ANIM_MS = 180;
const LETTER_STAGGER_MS = 7;

const DESKTOP: { phase: HeroPhase; at: number }[] = [
  { phase: "boot", at: 0 },
  { phase: "paint", at: 120 },
  { phase: "diff", at: 360 },
  { phase: "wave", at: 560 },
  { phase: "reloaded", at: 960 },
  { phase: "idle", at: 1680 },
];

const MOBILE: { phase: HeroPhase; at: number }[] = [
  { phase: "boot", at: 0 },
  { phase: "paint", at: 100 },
  { phase: "diff", at: 320 },
  { phase: "wave", at: 500 },
  { phase: "reloaded", at: 900 },
  { phase: "idle", at: 1680 },
];

function letterFinishMs(hero: HTMLElement) {
  const count = hero.querySelectorAll(".hero-letter").length;
  if (count === 0) {
    return LETTER_ANIM_MS;
  }
  return LETTER_ANIM_MS + Math.max(0, count - 1) * LETTER_STAGGER_MS;
}

function clearHeroDoneLog(hero: HTMLElement) {
  hero.removeAttribute("data-hero-log-done");
  const msNode = hero.querySelector("[data-reload-ms]");
  if (msNode) {
    msNode.textContent = "";
  }
}

function scheduleHeroDoneLog(hero: HTMLElement) {
  clearHeroDoneLog(hero);
  const wait = letterFinishMs(hero);
  const replayOrigin = hero.dataset.heroReplayAt
    ? Number(hero.dataset.heroReplayAt)
    : 0;
  window.setTimeout(() => {
    if (
      hero.dataset.heroPhase !== "reloaded" &&
      hero.dataset.heroPhase !== "idle"
    ) {
      return;
    }
    const msNode = hero.querySelector("[data-reload-ms]");
    const elapsed =
      replayOrigin > 0
        ? Math.max(1, Math.round(performance.now() - replayOrigin))
        : Math.max(1, Math.round(performance.now()));
    if (msNode) {
      msNode.textContent = `${elapsed}ms`;
    }
    hero.setAttribute("data-hero-log-done", "");
  }, wait);
}

function setHeroPhase(hero: HTMLElement, phase: HeroPhase) {
  hero.dataset.heroPhase = phase;
  if (phase === "reloaded") {
    scheduleHeroDoneLog(hero);
  } else if (phase !== "idle") {
    clearHeroDoneLog(hero);
  }
  if (phase === "idle") {
    hero.removeAttribute("data-hero-replay");
    hero.removeAttribute("data-hero-replay-at");
  }
}

function resetHeroLog(hero: HTMLElement) {
  clearHeroDoneLog(hero);
  hero.removeAttribute("data-hero-replay-at");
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

export function MotionLayer() {
  const introTimers = useRef<number[]>([]);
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
      const mq = window.matchMedia("(min-width: 1280px)");
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia("(min-width: 1280px)").matches,
    () => false,
  );
  const [runPillSlot, setRunPillSlot] = useState<HTMLElement | null>(null);
  const [strip, setStrip] = useState<JourneyStep | null>(null);
  const [reloaded, setReloaded] = useState(false);
  const [releaseDone, setReleaseDone] = useState(false);
  const [pipelineComplete, setPipelineComplete] = useState(false);
  const [debugOn, setDebugOn] = useState(false);
  const reloadHide = useRef(0);
  const introLive = allowed && !introDone;
  const lintReady = !allowed || introDone;
  const pillReloaded = reloaded || releaseDone;

  const finishIntro = useCallback(() => {
    introTimers.current.forEach((id) => window.clearTimeout(id));
    introTimers.current = [];
    writeHeroIntroSkip();
    const hero = document.querySelector<HTMLElement>("[data-hero]");
    if (hero) {
      setHeroPhase(hero, "reloaded");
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
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const timeline = replay
      ? mobile
        ? [
            { phase: "paint" as const, at: 0 },
            { phase: "diff" as const, at: 380 },
            { phase: "wave" as const, at: 680 },
            { phase: "reloaded" as const, at: 980 },
            { phase: "idle" as const, at: 1200 },
          ]
        : [
            { phase: "paint" as const, at: 0 },
            { phase: "diff" as const, at: 360 },
            { phase: "wave" as const, at: 560 },
            { phase: "reloaded" as const, at: 900 },
            { phase: "idle" as const, at: 1200 },
          ]
      : mobile
        ? MOBILE
        : DESKTOP;
    const axis = mobile ? "y" : "x";
    hero.dataset.reloadAxis = axis;
    if (replay) {
      hero.dataset.heroReplay = "";
      resetHeroLog(hero);
      hero.dataset.heroReplayAt = String(performance.now());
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
          setHeroPhase(hero, step.phase);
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
      hero.setAttribute("data-intro-skip", "");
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
    const id = window.setTimeout(() => {
      setRunPillSlot(document.getElementById("run-pill-slot"));
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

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
    pipeline.dataset.pipelineLive = "";

    const rerunBtn = pipeline.querySelector<HTMLButtonElement>(
      "[data-pipeline-rerun]",
    );

    const markComplete = () => {
      setPipelineComplete(true);
      pipeline.dataset.headerState = "complete";
      if (rerunBtn && !prefersReducedMotion()) {
        rerunBtn.setAttribute("aria-disabled", "false");
      }
    };

    let passedCount = 0;
    let complete = false;
    let started = false;
    let runningTimer = 0;

    const logDurationFor = (stage: HTMLElement) => {
      const lines = stage.querySelectorAll(".pipeline-log-line").length || 1;
      return Math.round((lines * 90 + 420) * 2.25);
    };

    const setRerunEnabled = (enabled: boolean) => {
      if (!rerunBtn) {
        return;
      }
      const locked = !enabled || prefersReducedMotion();
      rerunBtn.setAttribute("aria-disabled", locked ? "true" : "false");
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
        markComplete();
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
          markComplete();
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
          markComplete();
          return;
        }
        advanceStage();
      }, logDurationFor(stage));
    };

    const beginPipeline = (replay = false) => {
      if (!replay && (started || complete)) {
        return;
      }
      started = true;
      if (prefersReducedMotion()) {
        stages.forEach((stage) => {
          stage.dataset.state = "passed";
        });
        pipeline.dataset.passed = "complete";
        markComplete();
        setRerunEnabled(false);
        return;
      }
      complete = false;
      passedCount = 0;
      setPipelineComplete(false);
      setRerunEnabled(false);
      pipeline.dataset.passed = "0";
      pipeline.dataset.headerState = "running";
      stages.forEach((stage) => {
        stage.dataset.state = "queued";
      });
      advanceStage();
    };

    const onRerun = () => {
      if (
        rerunBtn?.getAttribute("aria-disabled") === "true" &&
        !prefersReducedMotion()
      ) {
        return;
      }
      if (prefersReducedMotion()) {
        beginPipeline(true);
        return;
      }
      window.clearTimeout(runningTimer);
      beginPipeline(true);
    };

    const sectionIo = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) {
          return;
        }
        beginPipeline();
        sectionIo.disconnect();
      },
      { threshold: 0.12, rootMargin: "0px 0px -25% 0px" },
    );

    sectionIo.observe(section);
    rerunBtn?.addEventListener("click", onRerun);
    return () => {
      window.clearTimeout(runningTimer);
      sectionIo.disconnect();
      rerunBtn?.removeEventListener("click", onRerun);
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
            setReleaseDone(true);
            setReloaded(true);
            window.clearTimeout(reloadHide.current);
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
    const onNavigate = () => clearMorphGhosts();
    window.addEventListener("hashchange", onNavigate);
    window.addEventListener("popstate", onNavigate);
    return () => {
      window.removeEventListener("hashchange", onNavigate);
      window.removeEventListener("popstate", onNavigate);
    };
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

      {strip && showRunPill && runPillSlot
        ? createPortal(
            <div
              className="run-pill run-pill--docked no-print"
              title={`${pipelineComplete ? "All checks passed" : pillReloaded ? "Reloaded" : strip.label} · ${strip.step}/${strip.total}`}
              aria-label={pipelineComplete ? "All checks passed" : undefined}
            >
              <span
                className="run-pill-dot"
                data-reloaded={pillReloaded ? "" : undefined}
                aria-hidden="true"
              />
              <span className="run-pill-status">
                {pipelineComplete
                  ? "✓ passed"
                  : pillReloaded
                    ? "✓ reloaded"
                    : "● running"}
              </span>
            </div>,
            runPillSlot,
          )
        : null}

      <LintHunt ready={lintReady} />
    </>
  );
}
