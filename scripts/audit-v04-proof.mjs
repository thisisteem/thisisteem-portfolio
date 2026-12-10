import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const BASE = process.env.PROOF_BASE_URL ?? "http://127.0.0.1:4173";
const OUT = "/opt/cursor/artifacts/audit-v04-fixes";

async function prep(page, opts = {}) {
  await page.addInitScript((flags) => {
    window.localStorage.setItem(
      "hot-reload-eggs",
      JSON.stringify({ issues: flags.issues ?? [], unlocked: [] }),
    );
    if (flags.skipHero) {
      window.sessionStorage.setItem("hero-intro-skip", "1");
    } else {
      window.sessionStorage.removeItem("hero-intro-skip");
    }
  }, opts);
}

async function shot(page, name, selector) {
  if (selector) {
    const el = page.locator(selector).first();
    await el.scrollIntoViewIfNeeded();
  }
  await page.screenshot({ path: path.join(OUT, name), fullPage: false });
}

async function capture(width, browser) {
  const page = await browser.newPage();
  await page.setViewportSize({ width, height: width < 500 ? 900 : 900 });
  const report = {};

  await prep(page, { skipHero: true });
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });

  await page.locator("#experience").scrollIntoViewIfNeeded();
  await page.waitForTimeout(1200);
  const pipeline = await page.evaluate(() => {
    const root = document.querySelector("[data-pipeline]");
    const last = root?.querySelector(".pipeline-stage:last-child");
    const after = last?.querySelector(".pipeline-line--after");
    const rects = after
      ? after.getBoundingClientRect()
      : { width: 0, height: 0 };
    return {
      passed: root?.getAttribute("data-passed"),
      header: root
        ?.querySelector("[data-pipeline-header]")
        ?.textContent?.trim(),
      lastAfterVisible: rects.width > 1 || rects.height > 1,
    };
  });
  report.pipeline = pipeline;
  await shot(page, `01-pipeline-${width}.png`, "#experience");

  await prep(page, { skipHero: true });
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  await page.evaluate(() => {
    const root = document.querySelector("[data-pipeline]");
    if (!root) return;
    root.setAttribute("data-pipeline-live", "");
    root.setAttribute("data-passed", "complete");
    root.querySelector("[data-pipeline-header]")?.replaceChildren(
      root.getAttribute("data-pipeline-complete-text") ?? "done",
    );
    root.querySelectorAll("[data-stage]").forEach((el) => {
      el.setAttribute("data-state", "passed");
    });
  });
  await shot(page, `02-pipeline-complete-${width}.png`, ".pipeline-passed");

  await prep(page, {});
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  await page.waitForTimeout(700);
  const heroDiff = await page.evaluate(() => ({
    phase: document.querySelector("[data-hero]")?.getAttribute("data-hero-phase"),
    codeOpacity: getComputedStyle(
      document.querySelector(".hero-code-card") ?? document.body,
    ).opacity,
    keyVisible: Boolean(
      document.querySelector(".hero-keycap kbd")?.offsetParent !== null ||
        Number.parseFloat(
          getComputedStyle(document.querySelector(".hero-code-card") ?? document.body)
            .opacity,
        ) > 0.5,
    ),
  }));
  report.heroDiff = heroDiff;
  await shot(page, `03-hero-diff-${width}.png`, "#hero");

  await page.waitForTimeout(1100);
  const heroIdle = await page.evaluate(() =>
    document.querySelector("[data-hero]")?.getAttribute("data-hero-phase"),
  );
  report.heroIdle = heroIdle;
  await shot(page, `04-hero-idle-${width}.png`, "#hero");

  await prep(page, { skipHero: true });
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  await page.locator("#sta-friends-case-study").scrollIntoViewIfNeeded();
  await page.evaluate(() => {
    const story = document.querySelector(".sta-story");
    if (story) {
      story.setAttribute("data-mode", "desktop");
      story.setAttribute("data-active", "1");
    }
  });
  await shot(page, `05-sta-platform-${width}.png`, ".sta-platform-row");

  await page.locator("#lightremit").scrollIntoViewIfNeeded();
  await shot(page, `06-lightremit-card-${width}.png`, "#lightremit");

  await page.locator("#contact").scrollIntoViewIfNeeded();
  await page.evaluate(() => {
    document.getElementById("contact")?.classList.add("is-building");
  });
  await page.waitForTimeout(600);
  await shot(page, `07-release-log-${width}.png`, ".release-log");

  if (width < 500) {
    await page.locator("header details summary").click();
    await page.waitForTimeout(200);
    await shot(page, `08-mobile-menu-issues-${width}.png`, "#issue-slot-mobile");
  }

  await page.close();
  return report;
}

async function main() {
  await mkdir(OUT, { recursive: true });
  const browser = await chromium.launch();
  const report = {};
  for (const width of [1440, 390]) {
    report[width] = await capture(width, browser);
  }
  await writeFile(path.join(OUT, "report.json"), JSON.stringify(report, null, 2));
  await browser.close();
}

main();