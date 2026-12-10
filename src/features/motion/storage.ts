const KEY = "hot-reload-eggs";
const VIEW_KEY = "view";
const HERO_SKIP_KEY = "hero-intro-skip";

export const ISSUES = [
  { id: "sta", host: "sta-friends-case-study" },
  { id: "proj", host: "projects" },
  { id: "dlg", host: "case-dialog-bug-host" },
  { id: "exp1", host: "experience" },
  { id: "exp2", host: "experience" },
  { id: "skills", host: "skills" },
  { id: "rel", host: "contact" },
] as const;

export type IssueId = (typeof ISSUES)[number]["id"];

export const TOASTS = {
  "first-fix": {
    title: "First fix",
    body: "Lint issue resolved.",
  },
  "no-issues": {
    title: "No issues found!",
    body: "flutter analyze · 0 issues",
  },
} as const;

export type ToastId = keyof typeof TOASTS;

export type EggSave = {
  issues: IssueId[];
  unlocked: ToastId[];
};

const ISSUE_IDS = new Set<string>(ISSUES.map((issue) => issue.id));
const TOAST_IDS = new Set<string>(Object.keys(TOASTS));

export const DEFAULT_SAVE: EggSave = {
  issues: [],
  unlocked: [],
};

function isIssueId(value: string): value is IssueId {
  return ISSUE_IDS.has(value);
}

function isToastId(value: string): value is ToastId {
  return TOAST_IDS.has(value);
}

function migrateAchievement(id: string): string {
  if (id === "first-squash") {
    return "first-fix";
  }
  if (id === "release-build") {
    return "no-issues";
  }
  return id;
}

export function readSave(): EggSave {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) {
      return { ...DEFAULT_SAVE };
    }
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") {
      return { ...DEFAULT_SAVE };
    }
    const data = parsed as Record<string, unknown>;
    const source = Array.isArray(data.issues)
      ? data.issues
      : Array.isArray(data.bugs)
        ? data.bugs
        : [];
    const issues = [
      ...new Set(
        source.filter(
          (id): id is IssueId => typeof id === "string" && isIssueId(id),
        ),
      ),
    ];
    const unlockedRaw = Array.isArray(data.unlocked) ? data.unlocked : [];
    const unlocked = [
      ...new Set(
        unlockedRaw
          .map((id) => (typeof id === "string" ? migrateAchievement(id) : ""))
          .filter((id): id is ToastId => isToastId(id)),
      ),
    ];
    return { issues, unlocked };
  } catch {
    return { ...DEFAULT_SAVE };
  }
}

export function writeSave(save: EggSave) {
  try {
    window.localStorage.setItem(
      KEY,
      JSON.stringify({
        issues: save.issues,
        unlocked: save.unlocked,
      }),
    );
  } catch {
    // Private mode or blocked storage — progress stays in memory.
  }
}

export type SiteView = "animated" | "quick";

export function readView(): SiteView | null {
  try {
    const value = window.localStorage.getItem(VIEW_KEY);
    if (value === "animated" || value === "quick") {
      return value;
    }
  } catch {
    return null;
  }
  return null;
}

export function writeView(view: SiteView) {
  try {
    window.localStorage.setItem(VIEW_KEY, view);
  } catch {
    // Ignore quota / private mode.
  }
}

export function readHeroIntroSkip(): boolean {
  try {
    return window.sessionStorage.getItem(HERO_SKIP_KEY) === "1";
  } catch {
    return false;
  }
}

export function writeHeroIntroSkip() {
  try {
    window.sessionStorage.setItem(HERO_SKIP_KEY, "1");
  } catch {
    // Ignore quota / private mode.
  }
}
