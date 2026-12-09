"use client";

import { useEffect, useState, type ComponentType } from "react";
import type { EggFacts } from "@/content/types";
import { eggGlobalKeysBlocked } from "@/features/easter-eggs/shortcuts";

type EggsProps = {
  facts: EggFacts;
  startTerminal: boolean;
};

export function EggLayer({ facts }: { facts: EggFacts }) {
  const [Eggs, setEggs] = useState<ComponentType<EggsProps> | null>(null);
  const [startTerminal, setStartTerminal] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const load = () => {
      void import("./Eggs").then((mod) => {
        if (!cancelled) {
          setEggs(() => mod.Eggs);
        }
      });
    };

    const onKey = (event: KeyboardEvent) => {
      if (
        !eggGlobalKeysBlocked(event) &&
        (event.key === "`" || event.key === "~")
      ) {
        setStartTerminal(true);
      }
      load();
    };

    window.addEventListener("keydown", onKey);
    let idleId = 0;
    let timeoutId = 0;
    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(load, { timeout: 1800 });
    } else {
      timeoutId = window.setTimeout(load, 1);
    }

    return () => {
      cancelled = true;
      window.removeEventListener("keydown", onKey);
      if (idleId && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId) {
        window.clearTimeout(timeoutId);
      }
    };
  }, []);

  if (!Eggs) {
    return null;
  }

  return <Eggs facts={facts} startTerminal={startTerminal} />;
}
