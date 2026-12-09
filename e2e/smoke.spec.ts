import { expect, test, type Page } from "@playwright/test";
import { getProjectSlugs } from "../src/lib/content";
import {
  collectPageErrors,
  expectNoAxeViolations,
  expectNoHorizontalOverflow,
} from "./a11y";

const slugs = getProjectSlugs();

async function openWithErrors(page: Page, path: string) {
  const errors = collectPageErrors(page);
  const response = await page.goto(path, { waitUntil: "load" });
  expect(response, `GET ${path}`).not.toBeNull();
  expect(response?.ok(), `${path} status ${response?.status()}`).toBeTruthy();
  return errors;
}

test.describe("page loads", () => {
  test("home, resume, and project pages load without console errors", async ({
    page,
  }) => {
    const homeErrors = await openWithErrors(page, "/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    expect(homeErrors, homeErrors.join("\n")).toEqual([]);

    const resumeErrors = await openWithErrors(page, "/resume");
    await expect(
      page.getByRole("heading", { name: "Chakphet Phachanawan" }),
    ).toBeVisible();
    expect(resumeErrors, resumeErrors.join("\n")).toEqual([]);

    const projectErrors = await openWithErrors(page, "/projects/sta-friends");
    await expect(
      page.getByRole("heading", { name: "STA Friends" }),
    ).toBeVisible();
    expect(projectErrors, projectErrors.join("\n")).toEqual([]);
  });
});

test.describe("layout", () => {
  test("no horizontal overflow at 360px", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto("/", { waitUntil: "load" });
    await expectNoHorizontalOverflow(page);

    await page.goto("/resume", { waitUntil: "load" });
    await expectNoHorizontalOverflow(page);

    await page.goto("/projects/sta-friends", { waitUntil: "load" });
    await expectNoHorizontalOverflow(page);
  });
});

test.describe("case study dialog", () => {
  test("deep link opens the STA Friends dialog", async ({ page }) => {
    await page.goto("/#sta-friends", { waitUntil: "load" });
    const dialog = page.locator("dialog.case-dialog");
    await expect(dialog).toHaveJSProperty("open", true);
    await expect(
      dialog.getByRole("heading", { name: "STA Friends" }),
    ).toBeVisible();
  });
});

test.describe("axe", () => {
  test.use({
    colorScheme: "dark",
    reducedMotion: "reduce",
  });

  test("home has zero violations", async ({ page }) => {
    await page.goto("/", { waitUntil: "load" });
    await expectNoAxeViolations(page);
  });

  test("resume has zero violations", async ({ page }) => {
    await page.goto("/resume", { waitUntil: "load" });
    await expectNoAxeViolations(page);
  });

  for (const slug of slugs) {
    test(`/projects/${slug} has zero violations`, async ({ page }) => {
      await page.goto(`/projects/${slug}`, { waitUntil: "load" });
      await expectNoAxeViolations(page);
    });
  }

  test("case-study dialog has zero violations", async ({ page }) => {
    await page.goto("/#sta-friends", { waitUntil: "load" });
    await expect(page.locator("dialog.case-dialog")).toHaveJSProperty(
      "open",
      true,
    );
    await expectNoAxeViolations(page);
  });

  test("eggs opted in with terminal open has zero violations", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      window.localStorage.setItem(
        "hot-reload-eggs",
        JSON.stringify({ extras: true, bugs: [], unlocked: [] }),
      );
    });
    await page.goto("/", { waitUntil: "load" });
    await page.locator("[data-bug]").first().waitFor({ timeout: 8_000 });
    await page.keyboard.press("`");
    await expect(
      page.getByRole("dialog", { name: "hot reload shell" }),
    ).toBeVisible();
    await expectNoAxeViolations(page);
  });
});
