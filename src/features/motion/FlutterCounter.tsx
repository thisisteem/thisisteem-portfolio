"use client";

import clsx from "clsx";
import { useEffect, useRef, useState } from "react";
import { HOT_RELOAD_EVENT } from "@/features/motion/events";

export function FlutterCounter({ className }: { className?: string }) {
  const [count, setCount] = useState(0);
  const [preserved, setPreserved] = useState(false);
  const countRef = useRef(0);

  useEffect(() => {
    const onReload = () => {
      if (countRef.current > 0) {
        setPreserved(true);
      }
    };
    window.addEventListener(HOT_RELOAD_EVENT, onReload);
    return () => window.removeEventListener(HOT_RELOAD_EVENT, onReload);
  }, []);

  const increment = () => {
    const next = countRef.current + 1;
    countRef.current = next;
    setCount(next);
  };

  return (
    <div
      className={clsx("flutter-counter hero-widget", className)}
      data-widget="Counter"
      data-widget-path="Scaffold › Stack › Counter"
    >
      <div className="flutter-counter-copy">
        <p className="flutter-counter-label">
          You have pushed the button this many times
        </p>
        <p className="flutter-counter-n" aria-live="polite">
          {count}
        </p>
        {preserved ? (
          <p className="flutter-counter-tag">state preserved ✓</p>
        ) : null}
      </div>
      <button
        type="button"
        className="flutter-fab tap ink-host"
        aria-label="Increment counter"
        onClick={increment}
      >
        +
      </button>
    </div>
  );
}
