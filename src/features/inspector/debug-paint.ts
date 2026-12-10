import { prefersReducedMotion } from "@/features/motion/prefers";

const SELECTOR = "[data-widget]";
const SCAN_MS = 500;
const COLLAPSE_MS = 250;

type Tooltip = {
  root: HTMLElement;
  path: HTMLElement;
  size: HTMLElement;
};

let scanFrame = 0;
let collapseTimer = 0;
let tooltip: Tooltip | null = null;
let bound = false;
let pinned: HTMLElement | null = null;

function ensureTooltip(): Tooltip {
  if (tooltip) {
    return tooltip;
  }
  const root = document.createElement("div");
  root.className = "debug-tooltip";
  root.hidden = true;
  root.setAttribute("role", "tooltip");
  const path = document.createElement("p");
  path.className = "debug-tooltip-path";
  const size = document.createElement("p");
  size.className = "debug-tooltip-size";
  root.append(path, size);
  document.body.append(root);
  tooltip = { root, path, size };
  return tooltip;
}

function hideTooltip() {
  if (tooltip) {
    tooltip.root.hidden = true;
  }
  pinned = null;
}

function showTooltip(box: HTMLElement) {
  const tip = ensureTooltip();
  const rect = box.getBoundingClientRect();
  const path =
    box.dataset.widgetPath ?? box.dataset.widget ?? box.tagName.toLowerCase();
  tip.path.textContent = path;
  tip.size.textContent = `${Math.round(rect.width)} × ${Math.round(rect.height)}`;
  const top = Math.max(8, rect.top - 8);
  const left = Math.min(window.innerWidth - 16, Math.max(8, rect.left));
  tip.root.style.transform = `translate(${left}px, ${top}px) translateY(-100%)`;
  tip.root.hidden = false;
}

function labelFor(box: HTMLElement) {
  let label = box.querySelector<HTMLElement>(":scope > .debug-label");
  if (!label) {
    label = document.createElement("span");
    label.className = "debug-label";
    label.setAttribute("aria-hidden", "true");
    box.append(label);
  }
  const rect = box.getBoundingClientRect();
  const name = box.dataset.widget ?? "Box";
  label.textContent = `${name} ${Math.round(rect.width)}×${Math.round(rect.height)}`;
}

function inspectBox(box: HTMLElement) {
  box.classList.add("is-inspected");
  if (box.dataset.widgetKind === "layout") {
    box.classList.add("is-layout-box");
  }
  labelFor(box);
}

function scanBoxes() {
  const boxes = [...document.querySelectorAll<HTMLElement>(SELECTOR)];
  const reduced = prefersReducedMotion();
  if (reduced) {
    boxes.forEach(inspectBox);
    return;
  }

  const started = performance.now();
  const height = window.innerHeight;

  const tick = (now: number) => {
    const t = Math.min(1, (now - started) / SCAN_MS);
    const y = t * height;
    for (const box of boxes) {
      if (box.classList.contains("is-inspected")) {
        continue;
      }
      const rect = box.getBoundingClientRect();
      if (rect.top <= y && rect.bottom >= 0) {
        inspectBox(box);
      }
    }
    if (t < 1) {
      scanFrame = window.requestAnimationFrame(tick);
    } else {
      boxes.forEach(inspectBox);
    }
  };

  scanFrame = window.requestAnimationFrame(tick);
}

function onHover(event: Event) {
  if (pinned) {
    return;
  }
  const target = event.target;
  if (!(target instanceof Element)) {
    return;
  }
  const box = target.closest<HTMLElement>(SELECTOR);
  if (box && document.documentElement.hasAttribute("data-debug-paint")) {
    showTooltip(box);
  }
}

function onLeave(event: PointerEvent) {
  if (pinned) {
    return;
  }
  const next = event.relatedTarget;
  if (next instanceof Element && next.closest(SELECTOR)) {
    return;
  }
  hideTooltip();
}

function onTap(event: Event) {
  const target = event.target;
  if (!(target instanceof Element)) {
    return;
  }
  const box = target.closest<HTMLElement>(SELECTOR);
  if (!box || !document.documentElement.hasAttribute("data-debug-paint")) {
    return;
  }
  if (event instanceof PointerEvent && event.pointerType === "mouse") {
    return;
  }
  pinned = box;
  showTooltip(box);
}

function onKey(event: KeyboardEvent) {
  if (event.key === "Escape") {
    hideTooltip();
  }
}

function bind() {
  if (bound) {
    return;
  }
  bound = true;
  document.addEventListener("pointerover", onHover);
  document.addEventListener("pointerout", onLeave);
  document.addEventListener("pointerup", onTap);
  document.addEventListener("keydown", onKey);
}

function unbind() {
  if (!bound) {
    return;
  }
  bound = false;
  document.removeEventListener("pointerover", onHover);
  document.removeEventListener("pointerout", onLeave);
  document.removeEventListener("pointerup", onTap);
  document.removeEventListener("keydown", onKey);
}

export function enableDebugPaint() {
  window.cancelAnimationFrame(scanFrame);
  window.clearTimeout(collapseTimer);
  document.documentElement.setAttribute("data-debug-paint", "");
  document.querySelectorAll(".is-collapsing").forEach((el) => {
    el.classList.remove("is-collapsing");
  });

  const existing = document.querySelector(".debug-scan");
  existing?.remove();

  if (!prefersReducedMotion()) {
    const scan = document.createElement("div");
    scan.className = "debug-scan";
    scan.setAttribute("aria-hidden", "true");
    document.body.append(scan);
    scan.addEventListener(
      "animationend",
      () => {
        scan.remove();
      },
      { once: true },
    );
  }

  scanBoxes();
  bind();
}

export function disableDebugPaint() {
  window.cancelAnimationFrame(scanFrame);
  hideTooltip();
  unbind();
  document.querySelector(".debug-scan")?.remove();

  const boxes = [...document.querySelectorAll<HTMLElement>(".is-inspected")];
  boxes.forEach((box) => box.classList.add("is-collapsing"));

  const finish = () => {
    boxes.forEach((box) => {
      box.classList.remove("is-inspected", "is-layout-box", "is-collapsing");
      box.querySelector(":scope > .debug-label")?.remove();
    });
    document.documentElement.removeAttribute("data-debug-paint");
  };

  if (prefersReducedMotion()) {
    finish();
    return;
  }

  window.clearTimeout(collapseTimer);
  collapseTimer = window.setTimeout(finish, COLLAPSE_MS);
}

export function setDebugPaint(on: boolean) {
  if (on) {
    enableDebugPaint();
  } else {
    disableDebugPaint();
  }
}
