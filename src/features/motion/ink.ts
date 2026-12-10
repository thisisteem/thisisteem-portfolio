const TARGET = "a, button, .project-card, .ink-host";

function spawnRipple(event: PointerEvent) {
  if (event.pointerType === "mouse" && event.button !== 0) {
    return;
  }
  const target = event.target;
  if (!(target instanceof Element)) {
    return;
  }
  const host = target.closest<HTMLElement>(TARGET);
  if (
    !host ||
    host.closest("[data-no-ink]") ||
    host.classList.contains("hero-skip") ||
    host.classList.contains("lint-issue")
  ) {
    return;
  }
  const position = getComputedStyle(host).position;
  if (
    position === "absolute" ||
    position === "fixed" ||
    position === "sticky"
  ) {
    return;
  }
  const rect = host.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height) * 1.15;
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  const ripple = document.createElement("span");
  ripple.className = "ink-ripple";
  ripple.setAttribute("aria-hidden", "true");
  ripple.style.width = `${size}px`;
  ripple.style.height = `${size}px`;
  ripple.style.left = `${x}px`;
  ripple.style.top = `${y}px`;
  host.classList.add("ink-host");
  host.append(ripple);
  ripple.addEventListener("animationend", () => ripple.remove(), {
    once: true,
  });
}

export function bindInkRipple(root: ParentNode = document) {
  const onDown = (event: Event) => {
    if (event instanceof PointerEvent) {
      spawnRipple(event);
    }
  };
  root.addEventListener("pointerdown", onDown);
  return () => root.removeEventListener("pointerdown", onDown);
}
