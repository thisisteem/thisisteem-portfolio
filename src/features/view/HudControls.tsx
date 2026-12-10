"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ScanLine, Zap } from "lucide-react";
import {
  DEBUG_PAINT_EVENT,
  dispatchDebugPaint,
  dispatchReplayHero,
} from "@/features/motion/events";

export function HudControls() {
  const pathname = usePathname() ?? "/";
  const [debugOn, setDebugOn] = useState(false);

  useEffect(() => {
    const onToggle = (event: Event) => {
      const detail = (event as CustomEvent<{ on?: boolean }>).detail;
      if (typeof detail?.on === "boolean") {
        setDebugOn(detail.on);
      }
    };
    window.addEventListener(DEBUG_PAINT_EVENT, onToggle);
    return () => window.removeEventListener(DEBUG_PAINT_EVENT, onToggle);
  }, []);

  if (pathname !== "/") {
    return null;
  }

  return (
    <>
      <button
        type="button"
        className="hud-btn tap"
        aria-pressed={debugOn}
        aria-label={debugOn ? "Turn debug paint off" : "Turn debug paint on"}
        onClick={() => {
          const next = !debugOn;
          setDebugOn(next);
          dispatchDebugPaint(next);
        }}
      >
        <ScanLine className="size-4" aria-hidden="true" />
        <span className="hud-btn-label">D</span>
      </button>
      <button
        type="button"
        className="hud-btn tap"
        aria-label="Hot reload"
        onClick={() => dispatchReplayHero()}
      >
        <Zap className="size-4" aria-hidden="true" />
        <span className="hud-btn-label">R</span>
      </button>
    </>
  );
}
