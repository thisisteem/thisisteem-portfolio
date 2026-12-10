import { prefersReducedMotion } from "@/features/motion/prefers";

const GHOST_MS = 900;

let ghostTimer = 0;

export function clearMorphGhosts() {
  window.clearTimeout(ghostTimer);
  document.querySelectorAll(".morph-ghost").forEach((node) => node.remove());
}

export function morphPhoneToThumb() {
  if (prefersReducedMotion()) {
    return;
  }
  clearMorphGhosts();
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
  const remove = () => {
    ghost.remove();
  };
  ghost.addEventListener("transitionend", remove, { once: true });
  ghostTimer = window.setTimeout(remove, GHOST_MS + 80);
  window.requestAnimationFrame(() => {
    ghost.style.transform = `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`;
    ghost.style.opacity = "0.2";
  });
}