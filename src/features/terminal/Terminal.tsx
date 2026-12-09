"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import type { EggFacts } from "@/content/types";
import {
  runCommand,
  type CommandResult,
  type CommandState,
} from "@/features/terminal/commands";

const FOCUSABLE =
  'button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

function focusables(root: HTMLElement): HTMLElement[] {
  return [...root.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
    (element) =>
      !element.hasAttribute("disabled") && element.getClientRects().length > 0,
  );
}

export type TerminalProps = {
  facts: EggFacts;
  state: CommandState;
  onOpen: () => void;
  onClose: () => void;
  onResult: (result: CommandResult) => void;
};

export function Terminal({
  facts,
  state,
  onOpen,
  onClose,
  onResult,
}: TerminalProps) {
  const titleId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLPreElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const [log, setLog] = useState(
    "hot reload shell — type help. Escape closes.\n",
  );
  const [value, setValue] = useState("");

  useEffect(() => {
    previousFocus.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    inputRef.current?.focus();
    onOpen();
    return () => {
      previousFocus.current?.focus();
    };
  }, [onOpen]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) {
      return;
    }

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") {
        return;
      }
      const items = focusables(root);
      if (items.length === 0) {
        event.preventDefault();
        root.focus();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (!root.contains(active)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
        return;
      }
      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey, true);
    return () => document.removeEventListener("keydown", onKey, true);
  }, [onClose]);

  useEffect(() => {
    logRef.current?.scrollTo(0, logRef.current.scrollHeight);
  }, [log]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const command = value.trim();
    setValue("");
    if (!command) {
      return;
    }
    const result = runCommand(command, facts, state);
    onResult(result);
    if (result.close) {
      return;
    }
    if (result.output === "__CLEAR__") {
      setLog("");
      return;
    }
    const printed = result.output
      ? `$ ${command}\n${result.output}\n`
      : `$ ${command}\n`;
    setLog((current) => `${current}${printed}`);
  };

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      tabIndex={-1}
      className="egg-term no-print"
    >
      <div className="egg-term-bar">
        <h2 id={titleId} className="egg-term-title">
          hot reload shell
        </h2>
        <button type="button" className="tap egg-term-close" onClick={onClose}>
          Close
        </button>
      </div>
      <pre ref={logRef} className="egg-term-log">
        {log}
      </pre>
      <form className="egg-term-form" onSubmit={submit}>
        <label className="sr-only" htmlFor="egg-term-input">
          Command
        </label>
        <span aria-hidden="true" className="egg-term-prompt">
          $
        </span>
        <input
          id="egg-term-input"
          ref={inputRef}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          aria-label="Terminal command"
          className="egg-term-input"
        />
      </form>
    </div>
  );
}
