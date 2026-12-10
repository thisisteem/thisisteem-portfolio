export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function subscribeReducedMotion(onChange: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

export function syncReducedMotionAttr() {
  document.documentElement.toggleAttribute(
    "data-reduced-motion",
    prefersReducedMotion(),
  );
}
