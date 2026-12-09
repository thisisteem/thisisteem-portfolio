"use client";

import { useEffect, useRef, useState } from "react";

type RingMode = "default" | "view" | "phone" | "hidden";

const FINE_MQ = "(hover: hover) and (pointer: fine)";
const REDUCE_MQ = "(prefers-reduced-motion: reduce)";
const HIDE_SELECTOR =
  'input, textarea, select, [contenteditable="true"], [contenteditable=""]';

function modeFromTarget(node: EventTarget | null): RingMode {
  if (!(node instanceof Element)) {
    return "default";
  }
  if (node.closest(HIDE_SELECTOR)) {
    return "hidden";
  }
  if (node.closest("[data-case-study]")) {
    return "view";
  }
  if (node.closest(".sta-phone")) {
    return "phone";
  }
  return "default";
}

export function CursorRing() {
  const ringRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<RingMode>("default");
  const [ripples, setRipples] = useState<
    { id: number; x: number; y: number }[]
  >([]);

  useEffect(() => {
    const fine = window.matchMedia(FINE_MQ);
    const reduce = window.matchMedia(REDUCE_MQ);
    const ring = ringRef.current;
    if (!ring || !fine.matches || reduce.matches) {
      return;
    }

    let visible = false;
    let current: RingMode = "default";
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") {
        return;
      }
      if (!visible) {
        visible = true;
        ring.classList.add("is-on");
      }
      ring.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
      const next = modeFromTarget(event.target);
      if (next !== current) {
        current = next;
        setMode(next);
      }
    };

    const click = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || event.button !== 0) {
        return;
      }
      if (modeFromTarget(event.target) === "hidden") {
        return;
      }
      const id = event.timeStamp;
      setRipples((current) => [
        ...current.slice(-4),
        { id, x: event.clientX, y: event.clientY },
      ]);
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", click);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", click);
    };
  }, []);

  return (
    <div className="cursor-root no-print" aria-hidden="true">
      <div
        ref={ringRef}
        className="cursor-ring"
        data-mode={mode}
        hidden={mode === "hidden"}
      >
        {mode === "view" ? "View" : null}
        {mode === "phone" ? "← →" : null}
      </div>
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="cursor-ripple"
          style={{ left: ripple.x, top: ripple.y }}
          onAnimationEnd={() =>
            setRipples((current) =>
              current.filter((item) => item.id !== ripple.id),
            )
          }
        />
      ))}
    </div>
  );
}
