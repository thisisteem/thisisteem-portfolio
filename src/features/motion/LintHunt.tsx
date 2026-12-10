"use client";

import { Bug, Check } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { burstConfetti } from "@/features/motion/confetti";
import { dispatchAnalyzerPass } from "@/features/motion/events";
import { playReloadWave } from "@/features/motion/reload-wave";
import {
  ISSUES,
  TOASTS,
  readSave,
  writeSave,
  type EggSave,
  type IssueId,
  type ToastId,
} from "@/features/motion/storage";

const TOAST_MS = 3600;

type Toast = { key: number; id: ToastId };

export function LintHunt({ ready }: { ready: boolean }) {
  const [save, setSave] = useState<EggSave>(readSave);
  const saveRef = useRef(save);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const toastKey = useRef(0);

  const commit = useCallback((next: EggSave) => {
    saveRef.current = next;
    writeSave(next);
    setSave(next);
  }, []);

  const dismissToast = useCallback((key: number) => {
    setToasts((current) => current.filter((toast) => toast.key !== key));
  }, []);

  const unlock = useCallback(
    (id: ToastId) => {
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
      if (id === "no-issues") {
        burstConfetti();
        dispatchAnalyzerPass();
      }
      window.setTimeout(() => dismissToast(key), TOAST_MS);
    },
    [commit, dismissToast],
  );

  const fix = useCallback(
    (id: IssueId, host: HTMLElement) => {
      if (saveRef.current.issues.includes(id)) {
        return;
      }
      void playReloadWave(host, { duration: 320, source: "lint" });
      const issues = [...saveRef.current.issues, id];
      commit({ ...saveRef.current, issues });
      if (issues.length === 1) {
        unlock("first-fix");
      }
      if (issues.length === ISSUES.length) {
        unlock("no-issues");
      }
    },
    [commit, unlock],
  );

  const remaining = Math.max(0, ISSUES.length - save.issues.length);

  function issueCountLabel(count: number) {
    if (count === 0) {
      return "No issues found!";
    }
    if (count === 1) {
      return "1 issue";
    }
    return `${count} issues`;
  }
  const desktopSlot =
    typeof document !== "undefined"
      ? document.getElementById("issue-slot")
      : null;
  const mobileSlot =
    typeof document !== "undefined"
      ? document.getElementById("issue-slot-mobile")
      : null;

  if (!ready) {
    return null;
  }

  return (
    <>
      {ready
        ? (
            <>
              {desktopSlot
                ? createPortal(
                    <span
                      className="issue-count hidden min-[480px]:inline"
                      data-remaining={String(remaining)}
                      aria-live="polite"
                    >
                      {issueCountLabel(remaining)}
                    </span>,
                    desktopSlot,
                  )
                : null}
              {mobileSlot
                ? createPortal(
                    <span
                      className="issue-count md:hidden"
                      data-remaining={String(remaining)}
                      aria-live="polite"
                    >
                      {issueCountLabel(remaining)}
                    </span>,
                    mobileSlot,
                  )
                : null}
            </>
          )
        : null}
      {ISSUES.map((issue, index) => {
        const host = document.getElementById(issue.host);
        if (!host) {
          return null;
        }
        const found = save.issues.includes(issue.id);
        const n = index + 1;
        return createPortal(
          <button
            key={issue.id}
            type="button"
            data-lint-issue={issue.id}
            data-found={found ? "" : undefined}
            className={`lint-issue lint-issue--${issue.id} tap`}
            data-no-ink=""
            onClick={() => fix(issue.id, host)}
          >
            <span
              className={`lint-bug-marker${found ? " lint-bug-marker--found" : ""}`}
              aria-hidden="true"
            >
              {found ? (
                <Check strokeWidth={2.5} className="lint-bug-icon" />
              ) : (
                <Bug strokeWidth={2.25} className="lint-bug-icon" />
              )}
            </span>
            <span className="sr-only">
              {found
                ? `Fixed lint issue ${n} of ${ISSUES.length}`
                : `Lint issue ${n} of ${ISSUES.length}`}
            </span>
          </button>,
          host,
        );
      })}

      {toasts.length > 0 ? (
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
                  {TOASTS[toast.id].title}
                </span>
                <span className="egg-toast-body">{TOASTS[toast.id].body}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </>
  );
}
