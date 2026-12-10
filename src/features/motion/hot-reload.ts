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
let menuListener = false;

function syncToastWithHeaderMenu() {
  if (!toast) {
    return;
  }
  const menu = document.querySelector("details.header-menu");
  const menuOpen =
    menu instanceof HTMLDetailsElement ? menu.open : menu?.hasAttribute("open");
  toast.classList.toggle("hot-reload-toast--menu-open", Boolean(menuOpen));
}

function ensureHeaderMenuListener() {
  if (menuListener) {
    return;
  }
  const menu = document.querySelector("details.header-menu");
  if (!menu) {
    return;
  }
  menuListener = true;
  menu.addEventListener("toggle", syncToastWithHeaderMenu);
}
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
  ensureHeaderMenuListener();
  syncToastWithHeaderMenu();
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
