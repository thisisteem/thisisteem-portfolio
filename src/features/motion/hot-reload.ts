import {
  dispatchHotReload,
  dispatchReloadWave,
} from "@/features/motion/events";
import { prefersReducedMotion } from "@/features/motion/prefers";

const SETTLE_MS = 520;
const TOAST_HOLD_MS = 880;
const TOAST_FADE_MS = 160;

let running = false;
let host: HTMLElement | null = null;
let toast: HTMLElement | null = null;
let settleTimer = 0;
let holdTimer = 0;
let fadeTimer = 0;

function clearTimers() {
  window.clearTimeout(settleTimer);
  window.clearTimeout(holdTimer);
  window.clearTimeout(fadeTimer);
  settleTimer = 0;
  holdTimer = 0;
  fadeTimer = 0;
}

function releaseHost() {
  if (!host) {
    return;
  }
  host.classList.remove("is-hot-reloading");
  delete host.dataset.hotReload;
  host = null;
}

function removeToast() {
  window.clearTimeout(holdTimer);
  window.clearTimeout(fadeTimer);
  holdTimer = 0;
  fadeTimer = 0;
  toast?.remove();
  toast = null;
}

function layoutToast() {
  if (!toast) {
    return;
  }
  const hud = document.getElementById("hud-slot");
  const header =
    document.querySelector<HTMLElement>(".site-header") ??
    document.querySelector("header");
  const brand = document.querySelector<HTMLElement>(".site-brand");
  const width = toast.offsetWidth || 140;
  const height = toast.offsetHeight || 28;
  const hudRect = hud?.getBoundingClientRect();
  const headerRect = header?.getBoundingClientRect();
  const brandRect = brand?.getBoundingClientRect();
  const candidateLeft = (hudRect?.left ?? 8) - width - 8;
  const overlapsBrand = Boolean(
    brandRect && candidateLeft < brandRect.right + 8,
  );
  const dockBelow = overlapsBrand;

  if (dockBelow && headerRect) {
    const rightPad = hudRect
      ? Math.max(8, window.innerWidth - hudRect.right)
      : 12;
    toast.style.top = `${headerRect.bottom + 8}px`;
    toast.style.left = "auto";
    toast.style.right = `${rightPad}px`;
    return;
  }

  if (!hudRect) {
    return;
  }
  toast.style.top = `${hudRect.top + Math.max(0, (hudRect.height - height) / 2)}px`;
  toast.style.left = `${Math.max(8, candidateLeft)}px`;
  toast.style.right = "auto";
}

function showToast(message: string) {
  if (!toast) {
    toast = document.createElement("p");
    toast.className = "hot-reload-toast no-print";
    toast.dataset.hotReload = "toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    toast.setAttribute("aria-atomic", "true");
    document.body.append(toast);
  }
  toast.textContent = message;
  toast.classList.remove("hot-reload-toast--out");
  layoutToast();
  window.requestAnimationFrame(layoutToast);
}

function scheduleToastOut() {
  window.clearTimeout(holdTimer);
  window.clearTimeout(fadeTimer);
  holdTimer = window.setTimeout(() => {
    toast?.classList.add("hot-reload-toast--out");
    fadeTimer = window.setTimeout(() => {
      removeToast();
    }, TOAST_FADE_MS);
  }, TOAST_HOLD_MS);
}

export function cancelHotReload() {
  clearTimers();
  releaseHost();
  removeToast();
  running = false;
}

export function playHotReload(
  target: HTMLElement | null,
  options: { source?: string } = {},
): Promise<void> {
  if (!target || running) {
    return Promise.resolve();
  }

  running = true;
  host = target;
  const started = performance.now();
  const reduced = prefersReducedMotion();

  dispatchHotReload({ source: options.source ?? "manual" });
  target.dataset.hotReload = "host";
  if (!reduced) {
    target.classList.add("is-hot-reloading");
  }

  showToast("Hot reload");

  const settle = reduced ? 0 : SETTLE_MS;

  return new Promise((resolve) => {
    settleTimer = window.setTimeout(() => {
      const ms = Math.max(1, Math.round(performance.now() - started));
      if (!reduced) {
        showToast(`Reloaded in ${ms}ms`);
      }
      releaseHost();
      dispatchReloadWave();
      running = false;
      scheduleToastOut();
      resolve();
    }, settle);
  });
}
