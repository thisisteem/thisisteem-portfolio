import {
  dispatchHotReload,
  dispatchReloadWave,
} from "@/features/motion/events";
import { prefersReducedMotion } from "@/features/motion/prefers";

const MIN_GAP_MS = 600;
const FADE_MS = 180;

let lastWaveAt = 0;

type ActiveWave = {
  host: HTMLElement;
  root: HTMLElement;
  core: HTMLElement;
  anim: Animation;
  onScroll: () => void;
  fadeTimer: number;
};

let active: ActiveWave | null = null;

export type WaveAxis = "x" | "y";

function layoutOverlay(host: HTMLElement, root: HTMLElement, axis: WaveAxis) {
  const rect = host.getBoundingClientRect();
  root.style.top = `${rect.top}px`;
  root.style.left = `${rect.left}px`;
  root.style.width = `${Math.max(1, rect.width)}px`;
  root.style.height = `${Math.max(1, rect.height)}px`;
  root.dataset.reloadAxis = axis;
}

function freezeAnimationPose(core: HTMLElement, anim: Animation) {
  if (typeof anim.commitStyles === "function") {
    try {
      anim.commitStyles();
      return;
    } catch {
      /* commitStyles can throw if the animation already ended; fall back below */
    }
  }
  const computed = getComputedStyle(core);
  core.style.transform = computed.transform;
  core.style.opacity = computed.opacity;
}

function finishWave(wave: ActiveWave, removeHostClass: boolean) {
  window.removeEventListener("scroll", wave.onScroll, true);
  freezeAnimationPose(wave.core, wave.anim);
  wave.anim.cancel();
  if (removeHostClass) {
    wave.host.classList.remove("is-reloading");
    delete wave.host.dataset.reloadAxis;
  }
  wave.root.classList.add("reload-wave-bar--out");
  window.clearTimeout(wave.fadeTimer);
  wave.fadeTimer = window.setTimeout(() => {
    wave.root.remove();
  }, FADE_MS);
  if (active === wave) {
    active = null;
  }
}

export function cancelReloadWave() {
  if (active) {
    finishWave(active, true);
  }
}

function runOverlayWave(
  host: HTMLElement,
  options: { duration?: number; axis?: WaveAxis },
) {
  cancelReloadWave();

  const axis = options.axis ?? "x";
  const duration = options.duration ?? 550;
  const reduced = prefersReducedMotion();
  if (reduced) {
    return Promise.resolve();
  }

  host.classList.add("is-reloading");
  host.dataset.reloadAxis = axis;

  const root = document.createElement("div");
  root.className = "reload-wave-bar no-print";
  root.setAttribute("aria-hidden", "true");
  const core = document.createElement("div");
  core.className = "reload-wave-bar__core";
  root.append(core);
  document.body.append(root);
  layoutOverlay(host, root, axis);

  const rect = host.getBoundingClientRect();
  const travel =
    axis === "x"
      ? Math.max(rect.width + 48, 48)
      : Math.max(rect.height + 48, 48);

  const keyframes =
    axis === "x"
      ? [
          { transform: "translate3d(-36px, 0, 0)", opacity: 0.85 },
          { transform: `translate3d(${travel}px, 0, 0)`, opacity: 1 },
        ]
      : [
          { transform: "translate3d(0, -36px, 0)", opacity: 0.85 },
          { transform: `translate3d(0, ${travel}px, 0)`, opacity: 1 },
        ];

  const anim = core.animate(keyframes, {
    duration,
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
    fill: "forwards",
  });

  const onScroll = () => layoutOverlay(host, root, axis);
  window.addEventListener("scroll", onScroll, { passive: true, capture: true });

  const wave: ActiveWave = {
    host,
    root,
    core,
    anim,
    onScroll,
    fadeTimer: 0,
  };
  active = wave;

  const done = () => {
    dispatchReloadWave();
    finishWave(wave, true);
  };

  anim.finished.then(done).catch(() => {
    done();
  });

  return anim.finished.then(() => undefined);
}

export function playReloadWave(
  target: HTMLElement | null,
  options: { duration?: number; axis?: WaveAxis; source?: string } = {},
) {
  if (!target || prefersReducedMotion()) {
    return Promise.resolve();
  }

  if (target.hasAttribute("data-hero")) {
    dispatchHotReload({ source: options.source ?? "wave" });
    const heroWaveMs = 400;
    return new Promise((resolve) => {
      window.setTimeout(() => {
        dispatchReloadWave();
        resolve(undefined);
      }, heroWaveMs);
    });
  }

  const now = performance.now();
  if (now - lastWaveAt < MIN_GAP_MS) {
    return Promise.resolve();
  }

  lastWaveAt = now;
  dispatchHotReload({ source: options.source ?? "wave" });

  return runOverlayWave(target, options);
}

export function sectionInView(): HTMLElement | null {
  const sections = [
    ...document.querySelectorAll<HTMLElement>("main > section"),
  ];
  let best: HTMLElement | null = null;
  let bestScore = -1;
  const mid = window.innerHeight * 0.42;
  for (const section of sections) {
    const rect = section.getBoundingClientRect();
    if (rect.bottom < 80 || rect.top > window.innerHeight - 40) {
      continue;
    }
    const score = 1 / (1 + Math.abs(rect.top - mid));
    if (score > bestScore) {
      bestScore = score;
      best = section;
    }
  }
  if (best) {
    return best;
  }

  let bestVisible = 0;
  for (const section of sections) {
    const rect = section.getBoundingClientRect();
    const visible =
      Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
    if (visible > bestVisible) {
      bestVisible = visible;
      best = section;
    }
  }
  return bestVisible > 0 ? best : null;
}

export function tokenizeHeading(heading: HTMLElement) {
  if (
    heading.dataset.tokenized !== undefined ||
    !heading.classList.contains("reload-heading")
  ) {
    return;
  }
  const text = heading.textContent?.trim() ?? "";
  if (!text) {
    return;
  }
  heading.dataset.tokenized = "";
  heading.replaceChildren();
  const words = text.split(/\s+/);
  words.forEach((word, index) => {
    const token = document.createElement("span");
    token.className = "reload-token";
    token.textContent = word;
    token.style.setProperty("--i", String(index));
    heading.append(token);
    if (index < words.length - 1) {
      heading.append(document.createTextNode(" "));
    }
  });
}

export function playHeadingReload(section: HTMLElement) {
  if (prefersReducedMotion() || section.dataset.hero !== undefined) {
    return;
  }
  const heading = section.querySelector<HTMLElement>("h2.reload-heading");
  if (!heading) {
    return;
  }
  tokenizeHeading(heading);
  heading.classList.remove("is-token-reload");
  void heading.offsetWidth;
  heading.classList.add("is-token-reload");
}