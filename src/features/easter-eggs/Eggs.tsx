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

function isTypingTarget(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    Boolean(target.closest("input, textarea, select, [contenteditable='true']"))
  );
}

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
  const [Term, setTerm] = useState<ComponentType<TerminalProps> | null>(null);
  const toastKey = useRef(0);
  const konami = useRef<string[]>([]);

  const commit = useCallback((next: EggSave) => {
    saveRef.current = next;
    writeSave(next);
    setSave(next);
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
      window.setTimeout(() => {
        setToasts((current) => current.filter((toast) => toast.key !== key));
      }, TOAST_MS);
    },
    [commit],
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
    return () => {
      document.documentElement.removeAttribute("data-debug-paint");
      document.documentElement.removeAttribute("data-pixel");
    };
  }, [save.extras, debugPaint, pixel]);

  useEffect(() => {
    const slot = document.getElementById("egg-slot");
    if (!slot) {
      return;
    }
    const show =
      !save.extras || save.bugs.length > 0 || save.unlocked.length > 0;
    slot.hidden = !show;
  }, [save]);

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
      if (event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }
      if (event.key === "`" || event.key === "~") {
        if (event.repeat) {
          return;
        }
        event.preventDefault();
        if (!saveRef.current.extras) {
          return;
        }
        setTermOpen((open) => !open);
        return;
      }
      if (!saveRef.current.extras || isTypingTarget(event.target)) {
        return;
      }
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      const next = [...konami.current, key];
      const expected = KONAMI.slice(0, next.length);
      if (next.every((item, index) => item === expected[index])) {
        if (konami.current.length > 0 && key.startsWith("Arrow")) {
          event.preventDefault();
        }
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

  const showHud =
    !save.extras || save.bugs.length > 0 || save.unlocked.length > 0;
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

      {showHud && slot
        ? createPortal(
            save.extras ? (
              <details className="egg-hud-menu">
                <summary className="tap egg-hud-summary" aria-live="polite">
                  bugs {save.bugs.length}/{BUGS.length}
                </summary>
                <div className="egg-hud-panel">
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
                    aria-pressed={debugPaint}
                    onClick={() => toggleDebugPaint(!debugPaint)}
                  >
                    Debug paint {debugPaint ? "on" : "off"}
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
            <li key={toast.key} className="egg-toast">
              <p className="egg-toast-title">{ACHIEVEMENTS[toast.id].title}</p>
              <p>{ACHIEVEMENTS[toast.id].body}</p>
            </li>
          ))}
        </ul>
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
