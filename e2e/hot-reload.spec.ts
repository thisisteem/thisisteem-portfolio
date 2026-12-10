import { expect, test, type Page } from "@playwright/test";

async function waitForMotionReady(page: Page) {
  await page.getByRole("button", { name: "Hot reload" }).waitFor();
  await page.waitForFunction(() => {
    const hero = document.querySelector("[data-hero]");
    const phase = hero?.getAttribute("data-hero-phase");
    return (
      phase === "idle" ||
      phase === "reloaded" ||
      Boolean(document.querySelector(".hero-skip"))
    );
  });
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => {
    const hero = document.querySelector("[data-hero]");
    return hero?.getAttribute("data-hero-phase") === "idle";
  });
}

function rgbAlpha(color: string) {
  const match = color.match(
    /rgba?\(\s*[\d.]+\s*,\s*[\d.]+\s*,\s*[\d.]+(?:\s*,\s*([\d.]+))?\s*\)/,
  );
  if (!match) {
    return color === "transparent" ? 0 : 1;
  }
  return match[1] === undefined ? 1 : Number(match[1]);
}

async function collectOcclusion(page: Page) {
  return page.evaluate(() => {
    const hero = document.querySelector<HTMLElement>("[data-hero]");
    const hits: string[] = [];
    const phase = hero?.getAttribute("data-hero-phase") ?? "";
    if (hero?.hasAttribute("data-hero-replay")) {
      hits.push("hero replay overlay active");
    }
    if (["boot", "paint", "diff", "wave"].includes(phase)) {
      hits.push(`hero overlay phase ${phase}`);
    }
    if (document.querySelector(".reload-wave-bar")) {
      hits.push("reload-wave-bar present");
    }
    const wave = document.querySelector(".hero-wave");
    if (wave) {
      const opacity = Number(getComputedStyle(wave).opacity);
      if (opacity > 0.01) {
        hits.push("hero-wave visible");
      }
    }

    const name = hero?.querySelector("h1");
    if (name) {
      const color = getComputedStyle(name).color;
      const opacity = Number(getComputedStyle(name).opacity);
      if (opacity < 0.2) {
        hits.push("hero name opacity too low");
      }
      if (color === "transparent" || color === "rgba(0, 0, 0, 0)") {
        hits.push("hero name color transparent");
      }
    }

    const skeletonHosts = [
      ...(hero?.querySelectorAll(".hero-widget, .widget-name") ?? []),
    ];
    for (const el of skeletonHosts) {
      const after = getComputedStyle(el, "::after");
      const content = after.content;
      const hasBar =
        content !== "none" && content !== '""' && content !== "normal";
      const height = Number.parseFloat(after.height);
      const bg = after.backgroundColor;
      const bgVisible =
        bg !== "transparent" &&
        bg !== "rgba(0, 0, 0, 0)" &&
        !bg.endsWith(", 0)");
      if (hasBar && height > 4 && bgVisible) {
        hits.push(`skeleton ::after on ${el.className}`);
      }
    }

    const texts = [
      ...(hero?.querySelectorAll("h1, .hero-copy-col p, .hero-copy-col a") ??
        []),
    ];
    const overlays = [...document.querySelectorAll("[data-hot-reload]")].filter(
      (el) => {
        const kind = el.getAttribute("data-hot-reload");
        return kind !== "host" && kind !== "toast";
      },
    );

    const overlap = (a: DOMRect, b: DOMRect) =>
      a.left < b.right &&
      a.right > b.left &&
      a.top < b.bottom &&
      a.bottom > b.top;

    for (const overlay of overlays) {
      const style = getComputedStyle(overlay);
      if (style.opacity === "0" || style.visibility === "hidden") {
        continue;
      }
      const o = overlay.getBoundingClientRect();
      if (o.width < 1 || o.height < 1) {
        continue;
      }
      for (const text of texts) {
        if (!(text instanceof HTMLElement)) {
          continue;
        }
        if (getComputedStyle(text).visibility === "hidden") {
          continue;
        }
        const t = text.getBoundingClientRect();
        if (t.width < 1 || t.height < 1) {
          continue;
        }
        if (overlap(o, t)) {
          hits.push(
            `${overlay.getAttribute("data-hot-reload")} overlaps ${text.tagName}`,
          );
        }
      }
    }

    return hits;
  });
}

async function toastHeaderOverlaps(page: Page) {
  return page.evaluate(() => {
    const toast = document.querySelector("[data-hot-reload='toast']");
    const header = document.querySelector("header");
    const hits: string[] = [];
    if (!toast || !header) {
      return hits;
    }
    const toastRect = toast.getBoundingClientRect();
    const controls = header.querySelectorAll(
      "a, button, .issue-count, .run-pill, nav, .hud-btn, #run-pill-slot, #run-pill-slot *, #issue-slot, #issue-slot *, .view-switch-link, .header-menu summary",
    );
    const overlaps = (a: DOMRect, b: DOMRect) =>
      a.left < b.right &&
      a.right > b.left &&
      a.top < b.bottom &&
      a.bottom > b.top;
    for (const el of controls) {
      const rect = el.getBoundingClientRect();
      if (rect.width < 1 || rect.height < 1) {
        continue;
      }
      if (overlaps(toastRect, rect)) {
        const label =
          el instanceof HTMLElement
            ? el.className || el.id || el.tagName.toLowerCase()
            : "node";
        hits.push(label);
      }
    }
    return hits;
  });
}

async function tabToHotReload(page: Page, maxTabs = 40) {
  for (let i = 0; i < maxTabs; i++) {
    await page.keyboard.press("Tab");
    const onReload = await page.evaluate(
      () =>
        document.activeElement?.getAttribute("aria-label") === "Hot reload",
    );
    if (onReload) {
      return;
    }
  }
  throw new Error("Hot reload button not reached via Tab");
}

async function toastInViewport(page: Page) {
  return page.evaluate(() => {
    const toast = document.querySelector("[data-hot-reload='toast']");
    if (!toast) {
      return { ok: false, reason: "no toast" };
    }
    const rect = toast.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const inView =
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <= vh &&
      rect.right <= vw;
    return {
      ok: inView,
      rect: {
        top: rect.top,
        left: rect.left,
        bottom: rect.bottom,
        right: rect.right,
      },
      viewport: { width: vw, height: vh },
    };
  });
}

test.describe("hot reload R", () => {
  test("clicking R plays a short reload, does not cover text, then cleans up", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "load" });
    await waitForMotionReady(page);

    const reload = page.getByRole("button", { name: "Hot reload" });
    await reload.click();
    await expect(reload).toBeFocused();

    await expect(page.locator("[data-hot-reload='toast']")).toBeVisible();
    const during = await collectOcclusion(page);
    expect(during, during.join("\n")).toEqual([]);
    await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName(
      "Chakphet Phachanawan",
    );

    await reload.click();
    await expect(page.locator("[data-hot-reload='toast']")).toHaveCount(1);
    await expect(reload).toBeFocused();

    await expect
      .poll(async () => page.locator("[data-hot-reload='toast']").innerText())
      .toMatch(/Reloaded in \d+ms/);

    await expect
      .poll(async () => page.locator("[data-hot-reload]").count(), {
        timeout: 3_000,
      })
      .toBe(0);
    await expect(page.locator(".is-hot-reloading")).toHaveCount(0);
    await expect(page.locator(".reload-wave-bar")).toHaveCount(0);
    await expect(page.locator("[data-hero]")).toHaveAttribute(
      "data-hero-phase",
      "idle",
    );
    await expect(reload).toBeFocused();
  });

  test("R at 390 does not cover hero text", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/", { waitUntil: "load" });
    await waitForMotionReady(page);

    const reload = page.getByRole("button", { name: "Hot reload" });
    await reload.click();
    await expect(reload).toBeFocused();
    await expect(page.locator("[data-hot-reload='toast']")).toBeVisible();
    const during = await collectOcclusion(page);
    expect(during, during.join("\n")).toEqual([]);
    await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName(
      "Chakphet Phachanawan",
    );
    await expect
      .poll(async () => page.locator("[data-hot-reload]").count(), {
        timeout: 3_000,
      })
      .toBe(0);
  });

  test("reduced motion shows only the toast", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "load" });
    await waitForMotionReady(page);

    const reload = page.getByRole("button", { name: "Hot reload" });
    await reload.click();
    await expect(reload).toBeFocused();
    const toast = page.locator("[data-hot-reload='toast']");
    await expect(toast).toBeVisible();
    await expect(toast).toHaveText("Hot reload");
    await expect(page.locator(".is-hot-reloading")).toHaveCount(0);
    await expect(page.locator(".reload-wave-bar")).toHaveCount(0);
    const during = await collectOcclusion(page);
    expect(during, during.join("\n")).toEqual([]);

    await expect
      .poll(async () => page.locator("[data-hot-reload]").count(), {
        timeout: 3_000,
      })
      .toBe(0);
  });

  for (const width of [1440, 1280, 1024, 768, 480, 390] as const) {
    test(`toast does not overlap header controls at ${width}px`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/", { waitUntil: "load" });
      await waitForMotionReady(page);

      const reload = page.getByRole("button", { name: "Hot reload" });
      await reload.click();
      await expect(page.locator("[data-hot-reload='toast']")).toBeVisible();
      await expect
        .poll(async () => page.locator("[data-hot-reload='toast']").innerText())
        .toMatch(/Reloaded in \d+ms/);

      const overlaps = await toastHeaderOverlaps(page);
      expect(overlaps, overlaps.join("\n")).toEqual([]);

      const placement = await toastInViewport(page);
      expect(placement.ok, JSON.stringify(placement)).toBe(true);
    });
  }

  const keyboardScrollCases = [
    { width: 390, height: 844, section: "sta-friends-case-study" },
    { width: 390, height: 844, section: "experience" },
    { width: 1440, height: 900, section: "sta-friends-case-study" },
    { width: 1440, height: 900, section: "experience" },
  ] as const;

  for (const { width, height, section } of keyboardScrollCases) {
    for (const key of ["Enter", "Space"] as const) {
      for (let run = 1; run <= 5; run++) {
        test(`Tab to R then ${key} keeps scroll at ${width}x${height} on #${section} (run ${run}/5)`, async ({
          page,
        }) => {
          await page.setViewportSize({ width, height });
          await page.goto("/", { waitUntil: "load" });
          await waitForMotionReady(page);

          await page.locator(`#${section}`).scrollIntoViewIfNeeded();
          await page.waitForTimeout(300);
          const scrollY = await page.evaluate(() => window.scrollY);
          expect(scrollY).toBeGreaterThan(120);

          await tabToHotReload(page);
          // Wait out any deferred smooth scroll from earlier tab stops (skip link).
          await page.waitForTimeout(400);
          const scrollAfterTab = await page.evaluate(() => window.scrollY);
          expect(Math.abs(scrollAfterTab - scrollY)).toBeLessThanOrEqual(4);

          await page.keyboard.press(key);
          await page.waitForTimeout(1_000);

          const finalY = await page.evaluate(() => window.scrollY);
          expect(Math.abs(finalY - scrollY)).toBeLessThanOrEqual(4);
        });
      }
    }
  }

  test("toast is hidden while the mobile menu panel is open", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 740, height: 360 });
    await page.goto("/", { waitUntil: "load" });
    await waitForMotionReady(page);

    const menu = page.locator("details.header-menu");
    await menu.locator("summary").click();
    await expect(menu).toHaveAttribute("open", "");
    await expect(page.getByRole("link", { name: "Skills" })).toBeVisible();

    await page.keyboard.press("r");
    const toast = page.locator("[data-hot-reload='toast']");
    await expect(toast).toBeAttached({ timeout: 3_000 });
    await expect(toast).toHaveClass(/hot-reload-toast--menu-open/);
    await expect(menu).toHaveAttribute("open", "");

    const toastHidden = await toast.evaluate((node) => {
      const style = getComputedStyle(node);
      return style.visibility === "hidden" || Number(style.opacity) < 0.05;
    });
    expect(toastHidden).toBe(true);
  });

  test("toast stays on-screen when R is pressed mid-page via keyboard", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "load" });
    await waitForMotionReady(page);

    await page.locator("#experience").scrollIntoViewIfNeeded();
    const scrollY = await page.evaluate(() => window.scrollY);
    expect(scrollY).toBeGreaterThan(200);

    await page.keyboard.press("r");
    await expect(page.locator("[data-hot-reload='toast']")).toBeVisible();

    const placement = await toastInViewport(page);
    expect(placement.ok, JSON.stringify(placement)).toBe(true);

    await expect
      .poll(() => page.evaluate(() => window.scrollY))
      .toBe(scrollY);

    await expect
      .poll(async () => page.locator("[data-hot-reload='toast']").innerText())
      .toMatch(/Reloaded in \d+ms/);
  });

  test("print shows STA Friends heading text without token boxes", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "load" });
    await waitForMotionReady(page);

    const section = page.locator("#sta-friends-case-study");
    await section.scrollIntoViewIfNeeded();
    await expect(section.locator(".reload-token").first()).toBeVisible({
      timeout: 8_000,
    });

    await page.emulateMedia({ media: "print" });
    const heading = page.locator("#sta-friends-case-study-heading");
    await expect(heading).toContainText("STA Friends");

    const tokens = await heading.locator(".reload-token").evaluateAll((nodes) =>
      nodes.map((node) => {
        const style = getComputedStyle(node);
        return {
          text: node.textContent,
          color: style.color,
          background: style.backgroundColor,
          animation: style.animationName,
        };
      }),
    );

    expect(tokens.map((token) => token.text?.trim()).join(" ")).toBe(
      "STA Friends",
    );
    for (const token of tokens) {
      expect(token.animation === "none" || token.animation === "").toBeTruthy();
      expect(rgbAlpha(token.background)).toBeLessThan(0.08);
      expect(rgbAlpha(token.color)).toBeGreaterThan(0.8);
      expect(token.color).not.toBe("transparent");
    }
  });
});
