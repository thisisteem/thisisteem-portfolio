const TYPING_SELECTOR =
  'input, textarea, select, [contenteditable], [contenteditable="true"]';

export function isTypingTarget(target: EventTarget | null) {
  return (
    target instanceof HTMLElement && Boolean(target.closest(TYPING_SELECTOR))
  );
}

export function hasChordModifier(event: KeyboardEvent) {
  return event.ctrlKey || event.metaKey || event.altKey;
}

export function isCaseStudyDialogOpen() {
  const dialog = document.querySelector<HTMLDialogElement>(".case-dialog");
  return Boolean(dialog?.open);
}

export function eggGlobalKeysBlocked(event: KeyboardEvent) {
  return (
    hasChordModifier(event) ||
    isTypingTarget(event.target) ||
    isCaseStudyDialogOpen()
  );
}
