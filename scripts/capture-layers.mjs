import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const BASE = process.env.PROOF_BASE_URL ?? "http://127.0.0.1:4173";
const OUT = process.env.PROOF_OUT ?? "/opt/cursor/artifacts/layers-before";

async function prep(page) {
  await page.addInitScript(() => {
    window.sessionStorage.setItem("hero-intro-skip", "1");
    window.localStorage.setItem(
      "hot-reload-eggs",
      JSON.stringify({ issues: [], unlocked: [] }),
    );
  });
}

async function capture(width, browser) {
  const page = await browser.newPage({
    colorScheme: "dark",
    reducedMotion: "reduce",
  });
  await page.setViewportSize({
    width,
    height: width < 500 ? 844 : 900,
  });
  await prep(page);
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  await page.waitForTimeout(400);

  await page.locator("#hero").scrollIntoViewIfNeeded();
  await page.screenshot({
    path: path.join(OUT, `hero-${width}.png`),
    fullPage: false,
  });

  await page.locator("#projects").scrollIntoViewIfNeeded();
  await page.waitForTimeout(200);
  await page.screenshot({
    path: path.join(OUT, `projects-${width}.png`),
    fullPage: false,
  });

  await page.locator("#experience").scrollIntoViewIfNeeded();
  await page.waitForTimeout(200);
  await page.screenshot({
    path: path.join(OUT, `experience-${width}.png`),
    fullPage: false,
  });

  await page.screenshot({
    path: path.join(OUT, `full-${width}.png`),
    fullPage: true,
  });

  await page.close();
}

async function main() {
  await mkdir(OUT, { recursive: true });
  const browser = await chromium.launch();
  for (const width of [1440, 390]) {
    await capture(width, browser);
  }
  await browser.close();
}

main();
