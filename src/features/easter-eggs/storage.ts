const KEY = "hot-reload-eggs";

export const BUGS = [
  { id: "sta", host: "sta-friends-case-study" },
  { id: "proj", host: "projects" },
  { id: "dlg", host: "case-dialog-bug-host" },
  { id: "exp1", host: "experience" },
  { id: "exp2", host: "experience" },
  { id: "skills", host: "skills" },
  { id: "rel", host: "contact" },
] as const;

export type BugId = (typeof BUGS)[number]["id"];

export const ACHIEVEMENTS = {
  "first-squash": {
    title: "First squash",
    body: "You found a hidden bug.",
  },
  "release-build": {
    title: "Release build",
    body: "All 7 bugs squashed.",
  },
  "shell-access": {
    title: "Shell access",
    body: "Opened the hot reload terminal.",
  },
  "flutter-doctor": {
    title: "flutter doctor",
    body: "Checked the toolchain.",
  },
  "pixel-art": {
    title: "Pixel art",
    body: "Konami code accepted.",
  },
  "debug-paint": {
    title: "Debug paint",
    body: "Inspector overlays on.",
  },
  "case-study": {
    title: "Case study",
    body: "Finished the STA Friends chapters.",
  },
} as const;

export type AchievementId = keyof typeof ACHIEVEMENTS;

export type EggSave = {
  extras: boolean;
  bugs: BugId[];
  unlocked: AchievementId[];
};

const BUG_IDS = new Set<string>(BUGS.map((bug) => bug.id));
const ACH_IDS = new Set<string>(Object.keys(ACHIEVEMENTS));

export const DEFAULT_SAVE: EggSave = {
  extras: true,
  bugs: [],
  unlocked: [],
};

function isBugId(value: string): value is BugId {
  return BUG_IDS.has(value);
}

function isAchievementId(value: string): value is AchievementId {
  return ACH_IDS.has(value);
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
    const bugs = Array.isArray(data.bugs)
      ? data.bugs.filter(
          (id): id is BugId => typeof id === "string" && isBugId(id),
        )
      : [];
    const unlocked = Array.isArray(data.unlocked)
      ? data.unlocked.filter(
          (id): id is AchievementId =>
            typeof id === "string" && isAchievementId(id),
        )
      : [];
    return {
      extras: data.extras !== false,
      bugs: [...new Set(bugs)],
      unlocked: [...new Set(unlocked)],
    };
  } catch {
    return { ...DEFAULT_SAVE };
  }
}

export function writeSave(save: EggSave) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(save));
  } catch {
    // Private mode or blocked storage — progress stays in memory.
  }
}
