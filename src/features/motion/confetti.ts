import { prefersReducedMotion } from "@/features/motion/prefers";

const COLORS = ["#3ec8ff", "#4eb8e8", "#c9b44a", "#e8eef8", "#243049"];
const COUNT = 60;
const LIFE_MS = 1200;

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vr: number;
  color: string;
};

let didBurst = false;

export function burstConfetti() {
  if (didBurst || prefersReducedMotion()) {
    return;
  }
  didBurst = true;
  const existing = document.querySelector(".widget-confetti");
  existing?.remove();

  const canvas = document.createElement("canvas");
  canvas.className = "widget-confetti no-print";
  canvas.setAttribute("aria-hidden", "true");
  document.body.append(canvas);

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    canvas.remove();
    return;
  }

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resize();

  const originX = canvas.width / 2;
  const originY = canvas.height * 0.38;
  const particles: Particle[] = Array.from({ length: COUNT }, (_, i) => {
    const angle = (Math.PI * 2 * i) / COUNT + Math.random() * 0.4;
    const speed = 2.4 + Math.random() * 4.2;
    return {
      x: originX,
      y: originY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 3.2,
      size: 5 + Math.random() * 7,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.28,
      color: COLORS[i % COLORS.length] ?? COLORS[0],
    };
  });

  const started = performance.now();
  let frame = 0;

  const tick = (now: number) => {
    const t = now - started;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const fade = Math.max(0, 1 - t / LIFE_MS);
    for (const p of particles) {
      p.vy += 0.12;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = fade;
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
      ctx.restore();
    }
    if (t < LIFE_MS) {
      frame = window.requestAnimationFrame(tick);
    } else {
      canvas.remove();
    }
  };

  frame = window.requestAnimationFrame(tick);
  window.setTimeout(() => {
    window.cancelAnimationFrame(frame);
    canvas.remove();
  }, LIFE_MS + 80);
}
