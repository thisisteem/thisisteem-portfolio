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

  test("no horizontal overflow at 390px", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/", { waitUntil: "load" });
    await expectNoHorizontalOverflow(page);
  });

  test("header brand aligns with main container content at 1440", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "load" });

    const contentInsetLeft = (selector: string) =>
      page.locator(selector).first().evaluate((el) => {
        const rect = el.getBoundingClientRect();
        return rect.left + parseFloat(getComputedStyle(el).paddingLeft);
      });

    const brandLeft = await page
      .locator(".site-brand")
      .evaluate((el) => el.getBoundingClientRect().left);
    const headerMainLeft = await contentInsetLeft("header .mx-auto");
    const pageMainLeft = await contentInsetLeft("main .mx-auto");

    expect(Math.abs(brandLeft - headerMainLeft)).toBeLessThanOrEqual(1);
    expect(Math.abs(brandLeft - pageMainLeft)).toBeLessThanOrEqual(1);
  });

  test("resume first text aligns with header brand at 1440", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/resume", { waitUntil: "load" });

    const brandLeft = await page
      .locator(".site-brand")
      .evaluate((el) => el.getBoundingClientRect().left);
    const firstTextLeft = await page
      .locator(".page-top-surface")
      .first()
      .evaluate((surface) => {
        const target =
          surface.querySelector("p, h1") ?? surface.firstElementChild;
        if (!target) {
          throw new Error("page-top surface has no text");
        }
        return target.getBoundingClientRect().left;
      });

    expect(Math.abs(brandLeft - firstTextLeft)).toBeLessThanOrEqual(1);
  });

  test("no horizontal overflow at 1024px on home", async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 768 });
    await page.goto("/", { waitUntil: "load" });
    await expectNoHorizontalOverflow(page);
  });
});

test.describe("visual layers", () => {
  test("background layer is decorative and non-interactive", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "load" });
    const bg = page.locator(".site-bg");
    await expect(bg).toHaveCount(1);
    await expect(bg).toHaveAttribute("aria-hidden", "true");
    await expect(bg).toHaveCSS("pointer-events", "none");
    await expect(bg).toHaveCSS("position", "fixed");
    await expect(page.locator(".site-bg-glow")).toHaveCount(3);
    await expect(page.locator(".section-surface").first()).toBeVisible();
  });
});

test.describe("background motion", () => {
  test("desktop pointer brightens nearby grid dots and leans glows", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "load" });
    const bg = page.locator(".site-bg");
    const drift = await page
      .locator(".site-bg-glow--a")
      .evaluate((el) => getComputedStyle(el).animationName);
    expect(drift).toContain("bg-drift-a");
    await page.mouse.move(220, 160);
    await expect(bg).toHaveAttribute("data-bg-lit", "");
    await expect
      .poll(async () => bg.evaluate((el) => el.style.getPropertyValue("--mx")))
      .toMatch(/px$/);
    const lean = await page
      .locator('[data-bg-lean="a"]')
      .evaluate((el) => el.style.transform);
    expect(lean).toContain("translate3d");
    const match = lean.match(
      /translate3d\(\s*(-?[\d.]+)px,\s*(-?[\d.]+)px/,
    );
    expect(match).not.toBeNull();
    expect(Math.abs(Number(match?.[1]))).toBeLessThanOrEqual(40);
    expect(Math.abs(Number(match?.[2]))).toBeLessThanOrEqual(40);
    await expect(page.locator(".cursor-root")).toHaveCount(0);
  });

  test("reduced motion keeps the background still", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "load" });
    const glowAnim = await page
      .locator(".site-bg-glow--a")
      .evaluate((el) => getComputedStyle(el).animationName);
    expect(glowAnim === "none" || glowAnim === "").toBeTruthy();
    await page.mouse.move(240, 180);
    await expect(page.locator(".site-bg")).not.toHaveAttribute("data-bg-lit");
    const mx = await page
      .locator(".site-bg")
      .evaluate((el) => el.style.getPropertyValue("--mx"));
    expect(mx).toBe("");
  });

  test("touch devices skip pointer highlight", async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      isMobile: true,
    });
    const page = await context.newPage();
    await page.goto("/", { waitUntil: "load" });
    const litDisplay = await page
      .locator(".site-bg-grid-lit")
      .evaluate((el) => getComputedStyle(el).display);
    expect(litDisplay).toBe("none");
    await page.touchscreen.tap(120, 200);
    await expect(page.locator(".site-bg")).not.toHaveAttribute("data-bg-lit");
    await context.close();
  });

  test("hidden tab pauses ambient drift", async ({ page }) => {
    await page.goto("/", { waitUntil: "load" });
    await page.evaluate(() => {
      Object.defineProperty(document, "hidden", {
        configurable: true,
        get: () => true,
      });
      document.dispatchEvent(new Event("visibilitychange"));
    });
    await expect(page.locator("html")).toHaveAttribute("data-bg-paused", "");
    const playState = await page
      .locator(".site-bg-glow--a")
      .evaluate((el) => getComputedStyle(el).animationPlayState);
    expect(playState).toBe("paused");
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

test.describe("site mode", () => {
  test("header segmented control links home and resume", async ({ page }) => {
    await page.goto("/", { waitUntil: "load" });
    const mode = page.getByRole("navigation", { name: "Site mode" });
    await expect(mode.getByRole("link", { name: "Animated" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    await expect(
      mode.getByRole("link", { name: "Quick view" }),
    ).toHaveAttribute("href", "/resume");

    await page.goto("/resume", { waitUntil: "load" });
    const resumeMode = page.getByRole("navigation", { name: "Site mode" });
    await expect(
      resumeMode.getByRole("link", { name: "Quick view" }),
    ).toHaveAttribute("aria-current", "page");
  });
});

test.describe("motion toys", () => {
  test("hero name is not duplicated after skip", async ({ page }) => {
    await page.goto("/", { waitUntil: "load" });
    const skip = page.getByRole("button", { name: "Skip intro" });
    if (await skip.isVisible()) {
      await skip.click();
    }
    await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName(
      "Chakphet Phachanawan",
    );
    const photo = page.locator("#hero img");
    await expect(photo).toBeVisible();
    const box = await photo.boundingBox();
    expect(box?.width ?? 0).toBeGreaterThan(80);
  });

  test("lint issue click reduces the header count", async ({ page }) => {
    await page.addInitScript(() => {
      window.localStorage.setItem(
        "hot-reload-eggs",
        JSON.stringify({ issues: [], unlocked: [] }),
      );
    });
    await page.goto("/", { waitUntil: "load" });
    await page.keyboard.press("Escape");
    const issue = page.locator("[data-lint-issue]").first();
    await issue.waitFor({ timeout: 8_000 });
    await issue.click();
    const issueCount = page.locator(".issue-count").first();
    await expect(issueCount).toHaveAttribute("data-remaining", "2");
    await expect(issueCount).toHaveText("2 issues");
  });

  test("lint counter uses singular at one remaining", async ({ page }) => {
    await page.addInitScript(() => {
      window.localStorage.setItem(
        "hot-reload-eggs",
        JSON.stringify({ issues: ["sta", "exp1"], unlocked: [] }),
      );
    });
    await page.goto("/", { waitUntil: "load" });
    await page.keyboard.press("Escape");
    const issueCount = page.locator(".issue-count").first();
    await expect(issueCount).toHaveText("1 issue");
    await expect(issueCount).toHaveAttribute("data-remaining", "1");
  });
});

test.describe("removed extras", () => {
  test("terminal, cursor ring, extras, and old bugs are gone", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "load" });
    await expect(page.locator(".cursor-root")).toHaveCount(0);
    await expect(page.locator("[data-bug]")).toHaveCount(0);
    await expect(page.locator(".mascot-slot")).toHaveCount(0);
    await page.keyboard.press("Backquote");
    await expect(
      page.getByRole("dialog", { name: "hot reload shell" }),
    ).toHaveCount(0);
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

  test("lint issues visible after intro skip has zero violations", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      window.localStorage.setItem(
        "hot-reload-eggs",
        JSON.stringify({ issues: [], unlocked: [] }),
      );
    });
    await page.goto("/", { waitUntil: "load" });
    await page.keyboard.press("Escape");
    await page.locator("[data-lint-issue]").first().waitFor({ timeout: 8_000 });
    await expectNoAxeViolations(page);
  });
});
