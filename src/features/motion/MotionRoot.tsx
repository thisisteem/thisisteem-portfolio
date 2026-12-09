"use client";

import { useEffect, useState, type ComponentType } from "react";

export function MotionRoot() {
  const [MotionLayer, setMotionLayer] = useState<ComponentType | null>(null);

  useEffect(() => {
    let cancelled = false;
    const load = () => {
      void import("./MotionLayer").then((mod) => {
        if (!cancelled) {
          setMotionLayer(() => mod.MotionLayer);
        }
      });
    };

    let idleId = 0;
    let timeoutId = 0;
    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(load, { timeout: 400 });
    } else {
      timeoutId = window.setTimeout(load, 1);
    }

    return () => {
      cancelled = true;
      if (idleId && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId) {
        window.clearTimeout(timeoutId);
      }
    };
  }, []);

  if (!MotionLayer) {
    return null;
  }

  return <MotionLayer />;
}
