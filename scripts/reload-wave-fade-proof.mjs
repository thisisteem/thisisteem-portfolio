import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const BASE = process.env.PROOF_BASE_URL ?? "http://127.0.0.1:4173";
const OUT = "/opt/cursor/artifacts/audit-v04-fixes";

async function probeWaveEnd(width, browser) {
  const page = await browser.newPage();
  await page.setViewportSize({ width, height: width < 500 ? 900 : 900 });
  await page.addInitScript(() => {
    window.sessionStorage.setItem("hero-intro-skip", "1");
    window.localStorage.setItem(
      "hot-reload-eggs",
      JSON.stringify({ issues: [], unlocked: [] }),
    );
  });
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  await page.keyboard.press("Escape");
  const issue = page.locator('[data-lint-issue="skills"]');
  await issue.waitFor({ timeout: 8_000 });
  await issue.scrollIntoViewIfNeeded();
  await issue.click();

  const samples = [];
  let sawTravel = false;
  let leftEdgeSnap = false;

  for (let frame = 0; frame < 40; frame += 1) {
    await page.waitForTimeout(25);
    const sample = await page.evaluate(() => {
      const core = document.querySelector(".reload-wave-bar__core");
      const root = document.querySelector(".reload-wave-bar");
      if (!core || !root) {
        return null;
      }
      const rect = core.getBoundingClientRect();
      const rootRect = root.getBoundingClientRect();
      const matrix = new DOMMatrix(getComputedStyle(core).transform);
      return {
        coreLocalX: matrix.m41,
        coreScreenLeft: rect.left,
        rootLeft: rootRect.left,
        fading: root.classList.contains("reload-wave-bar--out"),
        rootOpacity: Number.parseFloat(getComputedStyle(root).opacity),
      };
    });
    if (sample) {
      samples.push(sample);
      if (sample.coreLocalX > 80 || sample.coreScreenLeft > sample.rootLeft + 80) {
        sawTravel = true;
      }
      if (
        sawTravel &&
        sample.fading &&
        sample.coreLocalX < 10 &&
        sample.coreScreenLeft <= sample.rootLeft + 6
      ) {
        leftEdgeSnap = true;
      }
      if (sample.fading) {
        await page.screenshot({
          path: path.join(OUT, `wave-fade-${width}-frame-${frame}.png`),
        });
      }
    }
  }

  await page.close();
  return { sawTravel, leftEdgeSnap, sampleCount: samples.length };
}

async function captureNoJs(width, browser) {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.setViewportSize({ width, height: width < 500 ? 900 : 900 });
  await page.goto(`${BASE}/`, { waitUntil: "load" });
  await page.locator("#experience").scrollIntoViewIfNeeded();
  const check = await page.evaluate(() => {
    const body = document.body.innerText;
    const summaries = [...document.querySelectorAll(".pipeline-summary")].map(
      (el) => (el.textContent ?? "").trim(),
    );
    return {
      hasQueued: /\bqueued\b/i.test(body),
      summaryCount: summaries.length,
      summariesReadable: summaries.every((text) => text.length > 12),
    };
  });
  await page.screenshot({
    path: path.join(OUT, `09-experience-nojs-${width}.png`),
    fullPage: false,
  });
  await context.close();
  return check;
}

async function main() {
  await mkdir(OUT, { recursive: true });
  const browser = await chromium.launch();
  const report = { wave: {}, nojs: {} };
  for (const width of [1440, 390]) {
    report.wave[width] = await probeWaveEnd(width, browser);
    report.nojs[width] = await captureNoJs(width, browser);
  }
  await writeFile(path.join(OUT, "fade-nojs-report.json"), JSON.stringify(report, null, 2));
  await browser.close();
}

main();