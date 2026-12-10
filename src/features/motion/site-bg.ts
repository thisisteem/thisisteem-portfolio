const FINE = "(hover: hover) and (pointer: fine)";
const REDUCE = "(prefers-reduced-motion: reduce)";
const LERP = 0.065;
const MAX = 36;
const IDLE2 = 0.04;

function leanFactor(id: string | undefined) {
  if (id === "b") {
    return 0.7;
  }
  if (id === "c") {
    return 0.85;
  }
  return 1;
}

export function bindSiteBackground(
  root: HTMLElement | null = document.querySelector(".site-bg"),
) {
  if (!root) {
    return () => {};
  }
  const host = root;

  const html = document.documentElement;
  const reduceMq = window.matchMedia(REDUCE);
  const fineMq = window.matchMedia(FINE);
  const printMq = window.matchMedia("print");
  const leans = [...host.querySelectorAll<HTMLElement>("[data-bg-lean]")];

  let tx = 0;
  let ty = 0;
  let cx = 0;
  let cy = 0;
  let seeded = false;
  let raf = 0;
  let lit = false;
  let offscreen = false;

  const io = new IntersectionObserver(
    (entries) => {
      offscreen = entries.every((entry) => !entry.isIntersecting);
      syncPause();
    },
    { threshold: 0 },
  );
  io.observe(host);

  function shouldPause() {
    return document.hidden || printMq.matches || reduceMq.matches || offscreen;
  }

  function allowPointer() {
    return fineMq.matches && !shouldPause();
  }

  function halt(reset: boolean) {
    if (raf !== 0) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
    if (!reset) {
      return;
    }
    lit = false;
    seeded = false;
    cx = 0;
    cy = 0;
    host.removeAttribute("data-bg-lit");
    host.style.removeProperty("--mx");
    host.style.removeProperty("--my");
    for (const el of leans) {
      el.style.transform = "";
      el.style.willChange = "";
    }
  }

  function syncPause() {
    const pause = shouldPause();
    html.toggleAttribute("data-bg-paused", pause);
    if (pause) {
      halt(true);
    }
  }

  function tick() {
    if (!allowPointer()) {
      raf = 0;
      return;
    }
    if (!seeded) {
      cx = tx;
      cy = ty;
      seeded = true;
    }
    cx += (tx - cx) * LERP;
    cy += (ty - cy) * LERP;
    host.style.setProperty("--mx", `${tx}px`);
    host.style.setProperty("--my", `${ty}px`);
    const vw = window.innerWidth || 1;
    const vh = window.innerHeight || 1;
    const nx = (cx / vw - 0.5) * 2;
    const ny = (cy / vh - 0.5) * 2;
    for (const el of leans) {
      const k = leanFactor(el.dataset.bgLean);
      const x = Math.max(-MAX, Math.min(MAX, nx * MAX * k));
      const y = Math.max(-MAX, Math.min(MAX, ny * MAX * k));
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
    }
    const dx = tx - cx;
    const dy = ty - cy;
    if (dx * dx + dy * dy < IDLE2) {
      raf = 0;
      for (const el of leans) {
        el.style.willChange = "";
      }
      return;
    }
    raf = requestAnimationFrame(tick);
  }

  function kick() {
    if (raf !== 0 || !allowPointer()) {
      return;
    }
    for (const el of leans) {
      el.style.willChange = "transform";
    }
    raf = requestAnimationFrame(tick);
  }

  function onMove(event: PointerEvent) {
    if (event.pointerType === "touch" || !allowPointer()) {
      return;
    }
    tx = event.clientX;
    ty = event.clientY;
    if (!lit) {
      host.setAttribute("data-bg-lit", "");
      lit = true;
    }
    kick();
  }

  function onLeave() {
    if (!lit) {
      return;
    }
    lit = false;
    host.removeAttribute("data-bg-lit");
    tx = (window.innerWidth || 0) * 0.5;
    ty = (window.innerHeight || 0) * 0.5;
    kick();
  }

  function onFineChange() {
    if (!fineMq.matches) {
      halt(true);
    }
  }

  window.addEventListener("pointermove", onMove, { passive: true });
  document.documentElement.addEventListener("mouseleave", onLeave);
  document.addEventListener("visibilitychange", syncPause);
  reduceMq.addEventListener("change", syncPause);
  fineMq.addEventListener("change", onFineChange);
  printMq.addEventListener("change", syncPause);
  syncPause();

  return () => {
    halt(true);
    io.disconnect();
    window.removeEventListener("pointermove", onMove);
    document.documentElement.removeEventListener("mouseleave", onLeave);
    document.removeEventListener("visibilitychange", syncPause);
    reduceMq.removeEventListener("change", syncPause);
    fineMq.removeEventListener("change", onFineChange);
    printMq.removeEventListener("change", syncPause);
    html.removeAttribute("data-bg-paused");
  };
}
