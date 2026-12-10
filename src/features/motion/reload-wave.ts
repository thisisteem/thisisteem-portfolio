import {
  dispatchHotReload,
  dispatchReloadWave,
} from "@/features/motion/events";
import { prefersReducedMotion } from "@/features/motion/prefers";

const MIN_GAP_MS = 600;
let lastWaveAt = 0;
let waveTimer = 0;

export type WaveAxis = "x" | "y";

export function playReloadWave(
  target: HTMLElement | null,
  options: { duration?: number; axis?: WaveAxis; source?: string } = {},
) {
  if (!target || prefersReducedMotion()) {
    return Promise.resolve();
  }

  if (target.hasAttribute("data-hero")) {
    dispatchReloadWave();
    dispatchHotReload({ source: options.source ?? "wave" });
    return Promise.resolve();
  }

  const now = performance.now();
  if (now - lastWaveAt < MIN_GAP_MS) {
    return Promise.resolve();
  }

  lastWaveAt = now;
  const duration = options.duration ?? 550;
  const axis = options.axis ?? "x";

  window.clearTimeout(waveTimer);
  target.classList.add("is-reloading");
  target.dataset.reloadAxis = axis;
  dispatchReloadWave();
  dispatchHotReload({ source: options.source ?? "wave" });

  return new Promise<void>((resolve) => {
    waveTimer = window.setTimeout(() => {
      target.classList.remove("is-reloading");
      delete target.dataset.reloadAxis;
      resolve();
    }, duration);
  });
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
  return best ?? sections[0] ?? null;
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
