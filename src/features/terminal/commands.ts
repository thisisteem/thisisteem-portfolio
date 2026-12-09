import type { EggFacts } from "@/content/types";
import {
  ACHIEVEMENTS,
  type AchievementId,
} from "@/features/easter-eggs/storage";

export type CommandState = {
  extras: boolean;
  debugPaint: boolean;
  pixel: boolean;
  bugsFound: number;
  bugTotal: number;
  unlocked: AchievementId[];
};

export type CommandResult = {
  output: string;
  close?: boolean;
  extras?: boolean;
  debugPaint?: boolean;
  pixel?: boolean;
  doctor?: boolean;
};

function lines(...rows: string[]) {
  return rows.join("\n");
}

function flutterDoctor(facts: EggFacts) {
  const current =
    facts.experience.find((role) => role.status === "running") ??
    facts.experience[0];
  const sta = facts.projects.find((project) => project.title === "STA Friends");
  const edu = facts.education;

  return lines(
    "Doctor summary (to see all details, run flutter doctor -v):",
    "[✓] Flutter toolchain",
    `    • ${facts.pitch}`,
    sta ? lines("[✓] STA Friends", `    • ${sta.outcome ?? sta.summary}`) : "",
    current
      ? lines(
          "[✓] Current role",
          `    • ${current.org} — ${current.role}${current.period ? `, ${current.period}` : ""}`,
          `    • ${current.summary}`,
        )
      : "",
    "[✓] Education",
    `    • ${edu.school}, ${edu.degree}`,
    `    • ${edu.honors} · GPA ${edu.gpa}`,
    "[✓] Availability",
    `    • ${facts.availability}`,
    `    • ${facts.location}`,
    "[!] Connected device",
    "    • Recruiter browser (this page)",
    "",
    "• No issues found! (except the hidden bugs)",
  ).replace(/\n\n+/g, "\n");
}

function parseToggle(rest: string, current: boolean): boolean {
  const token = rest.trim().toLowerCase();
  if (token === "on" || token === "true" || token === "1") {
    return true;
  }
  if (token === "off" || token === "false" || token === "0") {
    return false;
  }
  return !current;
}

export function runCommand(
  input: string,
  facts: EggFacts,
  state: CommandState,
): CommandResult {
  const trimmed = input.trim();
  if (!trimmed) {
    return { output: "" };
  }

  const [rawHead, ...restParts] = trimmed.split(/\s+/);
  const head = rawHead.toLowerCase();
  const rest = restParts.join(" ");
  const alias =
    head === "flutter" && rest.toLowerCase().startsWith("doctor")
      ? "flutter doctor"
      : head === "debug" && rest.toLowerCase().startsWith("paint")
        ? "debug paint"
        : head === "hot" && rest.toLowerCase().startsWith("reload")
          ? "hotreload"
          : head;

  switch (alias) {
    case "help":
    case "?":
      return {
        output: lines(
          "Commands (facts from this site only):",
          "  help              this list",
          "  whoami            name, role, pitch",
          "  projects          selected projects",
          "  experience        roles",
          "  skills            stack groups",
          "  education         school",
          "  contact           email and public profiles",
          "  cv                CV download path",
          "  flutter doctor    toolchain summary",
          "  bugs              squash progress",
          "  achievements      unlocked extras",
          "  debug paint       toggle inspector outlines",
          "  pixel             toggle pixel-art mode",
          "  extras on|off     hide or restore extras",
          "  clear             clear the screen",
          "  exit              close the terminal",
          "",
          "Press ~ to toggle. Escape closes.",
        ),
      };
    case "whoami":
      return {
        output: lines(
          facts.name,
          facts.role,
          facts.pitch,
          facts.location,
          facts.availability,
        ),
      };
    case "projects":
    case "ls":
      return {
        output: facts.projects
          .map((project) => {
            const bits = [
              `${project.title} — ${project.role}`,
              `  ${project.summary}`,
            ];
            if (project.outcome) {
              bits.push(`  ${project.outcome}`);
            }
            bits.push(`  ${project.keyStack.join(", ")}`);
            return bits.join("\n");
          })
          .join("\n\n"),
      };
    case "experience":
      return {
        output: facts.experience
          .map((role) => {
            const title = role.period
              ? `${role.org} — ${role.role} (${role.period})`
              : `${role.org} — ${role.role}`;
            const nda = role.nda ? "\n  NDA — text only" : "";
            return `${title}${nda}\n  ${role.summary}`;
          })
          .join("\n\n"),
      };
    case "skills":
      return {
        output: facts.skills
          .map((group) => `${group.category}\n  ${group.items.join(", ")}`)
          .join("\n\n"),
      };
    case "education":
      return {
        output: lines(
          facts.education.school,
          facts.education.degree,
          `${facts.education.honors} · GPA ${facts.education.gpa}`,
        ),
      };
    case "contact":
      return {
        output: lines(
          `email     ${facts.email}`,
          `LinkedIn  ${facts.linkedin}`,
          `GitHub    ${facts.github}`,
          `CV        ${facts.cvHref}`,
        ),
      };
    case "cv":
      return {
        output: `${facts.cvLabel}: ${facts.cvHref}`,
      };
    case "flutter doctor":
    case "doctor":
      return { output: flutterDoctor(facts), doctor: true };
    case "bugs":
      return {
        output:
          state.bugsFound === state.bugTotal
            ? `Release build. All ${state.bugTotal} bugs squashed.`
            : `Squashed ${state.bugsFound}/${state.bugTotal}. Tiny widget boxes hide in the section gutters.`,
      };
    case "achievements":
      return {
        output: state.unlocked.length
          ? state.unlocked
              .map(
                (id) =>
                  `✓ ${ACHIEVEMENTS[id].title} — ${ACHIEVEMENTS[id].body}`,
              )
              .join("\n")
          : "None yet. Squash bugs, open this shell, or try the Konami code.",
      };
    case "debug paint":
    case "debugpaint":
    case "inspect": {
      const next = parseToggle(
        rest.replace(/^paint\s*/i, ""),
        state.debugPaint,
      );
      return {
        output: next ? "Debug paint on. Cursor shows w×h." : "Debug paint off.",
        debugPaint: next,
      };
    }
    case "pixel":
    case "pixelart": {
      const next = parseToggle(rest, state.pixel);
      return {
        output: next ? "Pixel-art mode on." : "Pixel-art mode off.",
        pixel: next,
      };
    }
    case "extras": {
      const next = parseToggle(rest, state.extras);
      return {
        output: next
          ? "Extras on. Bugs, terminal, and achievements are back."
          : "Extras off. The page is back to recruiter mode.",
        extras: next,
        close: !next,
      };
    }
    case "clear":
    case "cls":
      return { output: "__CLEAR__" };
    case "exit":
    case "quit":
    case "close":
      return { output: "", close: true };
    case "hot":
    case "reload":
    case "hotreload":
      return { output: "Reloading… still " + facts.givenName + "." };
    case "rm":
    case "sudo":
      return { output: "nope." };
    default:
      if (head === "flutter") {
        return { output: "Try `flutter doctor`." };
      }
      return { output: `command not found: ${rawHead}. Try help.` };
  }
}
