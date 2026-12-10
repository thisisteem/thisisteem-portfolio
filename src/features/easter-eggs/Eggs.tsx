"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ComponentType,
} from "react";
import { createPortal } from "react-dom";
import type { EggFacts } from "@/content/types";
import type { TerminalProps } from "@/features/terminal/Terminal";
import type { CommandResult } from "@/features/terminal/commands";
import {
  ACHIEVEMENTS,
  BUGS,
  readSave,
  writeSave,
  type AchievementId,
  type BugId,
  type EggSave,
} from "@/features/easter-eggs/storage";
import { eggGlobalKeysBlocked } from "@/features/easter-eggs/shortcuts";

const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

const TOAST_MS = 3200;

type Toast = { key: number; id: AchievementId };

export function Eggs({
  facts,
  startTerminal,
}: {
  facts: EggFacts;
  startTerminal: boolean;
}) {
  const [save, setSave] = useState<EggSave>(readSave);
  const saveRef = useRef(save);
  const [termOpen, setTermOpen] = useState(startTerminal);
  const [debugPaint, setDebugPaint] = useState(false);
  const [pixel, setPixel] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [burst, setBurst] = useState(false);
  const [Term, setTerm] = useState<ComponentType<TerminalProps> | null>(null);
  const toastKey = useRef(0);
  const konami = useRef<string[]>([]);

  const commit = useCallback((next: EggSave) => {
    saveRef.current = next;
    writeSave(next);
    setSave(next);
  }, []);

  const dismissToast = useCallback((key: number) => {
    setToasts((current) => current.filter((toast) => toast.key !== key));
  }, []);

  const unlock = useCallback(
    (id: AchievementId) => {
      if (saveRef.current.unlocked.includes(id)) {
        return;
      }
      commit({
        ...saveRef.current,
        unlocked: [...saveRef.current.unlocked, id],
      });
      toastKey.current += 1;
      const key = toastKey.current;
      setToasts((current) => [...current, { key, id }]);
      if (id === "release-build") {
        setBurst(true);
        window.setTimeout(() => setBurst(false), 2800);
      }
      window.setTimeout(() => {
        dismissToast(key);
      }, TOAST_MS);
    },
    [commit, dismissToast],
  );

  const squash = useCallback(
    (id: BugId) => {
      if (!saveRef.current.extras || saveRef.current.bugs.includes(id)) {
        return;
      }
      const bugs = [...saveRef.current.bugs, id];
      commit({ ...saveRef.current, bugs });
      if (bugs.length === 1) {
        unlock("first-squash");
      }
      if (bugs.length === BUGS.length) {
        unlock("release-build");
      }
    },
    [commit, unlock],
  );

  const setExtras = useCallback(
    (value: boolean) => {
      commit({ ...saveRef.current, extras: value });
      if (!value) {
        setTermOpen(false);
        setDebugPaint(false);
        setPixel(false);
      }
    },
    [commit],
  );

  const toggleDebugPaint = useCallback(
    (value: boolean) => {
      if (!saveRef.current.extras) {
        return;
      }
      setDebugPaint(value);
      if (value) {
        unlock("debug-paint");
      }
    },
    [unlock],
  );

  const togglePixel = useCallback(
    (value: boolean) => {
      if (!saveRef.current.extras) {
        return;
      }
      setPixel(value);
      if (value) {
        unlock("pixel-art");
      }
    },
    [unlock],
  );

  useEffect(() => {
    document.documentElement.toggleAttribute(
      "data-debug-paint",
      save.extras && debugPaint,
    );
    document.documentElement.toggleAttribute(
      "data-pixel",
      save.extras && pixel,
    );
    document.documentElement.toggleAttribute("data-extras-off", !save.extras);
    return () => {
      document.documentElement.removeAttribute("data-debug-paint");
      document.documentElement.removeAttribute("data-pixel");
      document.documentElement.removeAttribute("data-extras-off");
    };
  }, [save.extras, debugPaint, pixel]);

  useEffect(() => {
    const slot = document.getElementById("egg-slot");
    if (!slot) {
      return;
    }
    slot.hidden = false;
  }, [save]);

  useEffect(() => {
    const onCase = () => unlock("case-study");
    window.addEventListener("sta-case-complete", onCase);
    return () => window.removeEventListener("sta-case-complete", onCase);
  }, [unlock]);

  useEffect(() => {
    if (!termOpen) {
      return;
    }
    let cancelled = false;
    void import("@/features/terminal/Terminal").then((mod) => {
      if (!cancelled) {
        setTerm(() => mod.Terminal);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [termOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (eggGlobalKeysBlocked(event)) {
        return;
      }
      if (event.key === "`" || event.key === "~") {
        if (event.repeat) {
          return;
        }
        if (!saveRef.current.extras) {
          return;
        }
        event.preventDefault();
        setTermOpen((open) => !open);
        return;
      }
      if (!saveRef.current.extras) {
        return;
      }
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      const next = [...konami.current, key];
      const expected = KONAMI.slice(0, next.length);
      if (next.every((item, index) => item === expected[index])) {
        konami.current = next;
        if (next.length === KONAMI.length) {
          konami.current = [];
          togglePixel(!document.documentElement.hasAttribute("data-pixel"));
        }
      } else {
        konami.current = KONAMI[0] === key ? [key] : [];
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [togglePixel]);

  const onTermOpen = useCallback(() => {
    unlock("shell-access");
  }, [unlock]);

  const onTermResult = useCallback(
    (result: CommandResult) => {
      if (result.extras !== undefined) {
        setExtras(result.extras);
      }
      if (result.debugPaint !== undefined) {
        toggleDebugPaint(result.debugPaint);
      }
      if (result.pixel !== undefined) {
        togglePixel(result.pixel);
      }
      if (result.doctor) {
        unlock("flutter-doctor");
      }
      if (result.close) {
        setTermOpen(false);
      }
    },
    [setExtras, toggleDebugPaint, togglePixel, unlock],
  );

  const slot = document.getElementById("egg-slot");

  return (
    <>
      {save.extras
        ? BUGS.map((bug, index) => {
            const host = document.getElementById(bug.host);
            if (!host) {
              return null;
            }
            const found = save.bugs.includes(bug.id);
            const n = index + 1;
            return createPortal(
              <button
                key={bug.id}
                type="button"
                data-bug={bug.id}
                data-found={found ? "" : undefined}
                className={`egg-bug egg-bug--${bug.id} tap`}
                data-inspect="Bug"
                onClick={() => squash(bug.id)}
              >
                <span className="egg-bug-mark" aria-hidden="true" />
                <span className="sr-only">
                  {found ? `Found bug ${n} of 7` : `Hidden bug ${n} of 7`}
                </span>
              </button>,
              host,
            );
          })
        : null}

      {slot
        ? createPortal(
            save.extras ? (
              <details className="egg-hud-menu">
                <summary
                  className="tap egg-hud-summary"
                  aria-live="polite"
                  aria-label={
                    save.bugs.length > 0
                      ? `Bugs fixed, ${save.bugs.length} of ${BUGS.length}`
                      : "Debug paint and extras"
                  }
                >
                  {save.bugs.length > 0
                    ? `Bugs fixed ${save.bugs.length}/${BUGS.length}`
                    : "Debug paint"}
                </summary>
                <div className="egg-hud-panel">
                  <button
                    type="button"
                    className="tap egg-hud-item"
                    aria-pressed={debugPaint}
                    onClick={() => toggleDebugPaint(!debugPaint)}
                  >
                    Debug paint {debugPaint ? "on" : "off"}
                  </button>
                  <button
                    type="button"
                    className="tap egg-hud-item"
                    onClick={() => setTermOpen(true)}
                  >
                    Terminal
                  </button>
                  <button
                    type="button"
                    className="tap egg-hud-item"
                    aria-pressed={pixel}
                    onClick={() => togglePixel(!pixel)}
                  >
                    Pixel {pixel ? "on" : "off"}
                  </button>
                  <button
                    type="button"
                    className="tap egg-hud-item"
                    onClick={() => setExtras(false)}
                  >
                    Extras off
                  </button>
                </div>
              </details>
            ) : (
              <button
                type="button"
                className="tap egg-hud-summary"
                onClick={() => setExtras(true)}
              >
                Extras
              </button>
            ),
            slot,
          )
        : null}

      {save.extras && toasts.length > 0 ? (
        <ul
          className="egg-toasts no-print"
          aria-live="polite"
          aria-relevant="additions"
        >
          {toasts.map((toast) => (
            <li key={toast.key}>
              <button
                type="button"
                className="egg-toast tap"
                onClick={() => dismissToast(toast.key)}
              >
                <span className="egg-toast-title">
                  {ACHIEVEMENTS[toast.id].title}
                </span>
                <span className="egg-toast-body">
                  {ACHIEVEMENTS[toast.id].body}
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}

      {save.extras && burst ? (
        <div className="egg-confetti no-print" aria-hidden="true">
          {Array.from({ length: 24 }, (_, i) => (
            <span key={i} className="egg-confetti-dot" />
          ))}
        </div>
      ) : null}

      {save.extras && termOpen && Term ? (
        <Term
          facts={facts}
          state={{
            extras: save.extras,
            debugPaint,
            pixel,
            bugsFound: save.bugs.length,
            bugTotal: BUGS.length,
            unlocked: save.unlocked,
          }}
          onOpen={onTermOpen}
          onClose={() => setTermOpen(false)}
          onResult={onTermResult}
        />
      ) : null}
    </>
  );
}
