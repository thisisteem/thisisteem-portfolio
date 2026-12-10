"use client";

import {
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type ReactNode,
} from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ProjectImage } from "@/content/types";
import { StaPhoneFrame } from "@/features/sta-friends/StaPhoneFrame";
import { StaPlatformContext } from "@/features/sta-friends/platform-context";
import {
  STA_PLATFORM_LABEL,
  STA_PLATFORMS,
  type StaPlatform,
} from "@/features/sta-friends/platforms";

const DESKTOP_MQ = "(min-width: 1024px)";
const REDUCE_MQ = "(prefers-reduced-motion: reduce)";

const BOOT_SCRIPT = `(function(el){if(!el)return;el.setAttribute("data-mode",matchMedia("${DESKTOP_MQ}").matches?"desktop":"carousel");if(matchMedia("${REDUCE_MQ}").matches)el.setAttribute("data-reduced-motion","");})(document.currentScript.parentElement);`;

type FrameProps = {
  platform: StaPlatform;
  stacked?: boolean;
  children: ReactNode;
};

export function StaFriendsStory({
  images,
  stepTitles,
  downloadsLabel,
  children,
}: {
  images: ProjectImage[];
  stepTitles: string[];
  downloadsLabel?: string;
  children: ReactNode;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [platform, setPlatform] = useState<StaPlatform>("ios");
  const [hotSwap, setHotSwap] = useState(false);
  const [Frame, setFrame] = useState<ComponentType<FrameProps> | null>(null);
  const [countLabel, setCountLabel] = useState("100K+ downloads");

  useEffect(() => {
    const root = rootRef.current;
    if (!root) {
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) {
          return;
        }
        void import("./PlatformFrame").then((mod) => {
          setFrame(() => mod.PlatformFrame);
        });
        io.disconnect();
      },
      { rootMargin: "200px" },
    );
    io.observe(root);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) {
      return;
    }
    if (window.matchMedia(REDUCE_MQ).matches) {
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) {
          return;
        }
        io.disconnect();
        setCountLabel("0 downloads");
        const started = performance.now();
        const duration = 900;
        const tick = (now: number) => {
          const t = Math.min(1, (now - started) / duration);
          const eased = 1 - (1 - t) * (1 - t);
          const value = Math.round(eased * 100);
          setCountLabel(t >= 1 ? "100K+ downloads" : `${value}K+ downloads`);
          if (t < 1) {
            window.requestAnimationFrame(tick);
          }
        };
        window.requestAnimationFrame(tick);
      },
      { threshold: 0.35 },
    );
    io.observe(root);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) {
      return;
    }

    const steps = [...root.querySelectorAll<HTMLElement>("[data-sta-step]")];
    const screens = [
      ...root.querySelectorAll<HTMLElement>("[data-sta-screen]"),
    ];
    const dots = [...root.querySelectorAll<HTMLElement>("[data-sta-goto]")];
    const prevBtn = root.querySelector<HTMLButtonElement>(
      "[data-sta-dir='-1']",
    );
    const nextBtn = root.querySelector<HTMLButtonElement>("[data-sta-dir='1']");
    const scroller = root.querySelector<HTMLElement>(".sta-steps");
    if (!scroller || steps.length === 0) {
      return;
    }

    const desktopMq = window.matchMedia(DESKTOP_MQ);
    const reduceMq = window.matchMedia(REDUCE_MQ);
    const ratios = new Map<Element, number>();
    let active = 0;
    let ignoreIo = false;
    let ignoreTimer = 0;
    let io: IntersectionObserver | null = null;

    const reduced = () =>
      reduceMq.matches || root.hasAttribute("data-reduced-motion");

    const syncMode = () => {
      root.setAttribute(
        "data-mode",
        desktopMq.matches ? "desktop" : "carousel",
      );
      if (reduceMq.matches) {
        root.setAttribute("data-reduced-motion", "");
      } else {
        root.removeAttribute("data-reduced-motion");
      }
    };

    const setActive = (index: number, scroll = false) => {
      const next = Math.max(0, Math.min(steps.length - 1, index));
      const changed = next !== active;
      active = next;
      root.dataset.active = String(next);

      steps.forEach((step, i) => {
        step.classList.toggle("is-current", i === next);
      });

      screens.forEach((screen, i) => {
        screen.classList.toggle("is-active", i === next);
        if (i === next) {
          screen.removeAttribute("aria-hidden");
        } else {
          screen.setAttribute("aria-hidden", "true");
        }
      });

      if (changed && !reduced()) {
        setHotSwap(true);
        window.setTimeout(() => setHotSwap(false), 520);
        const screen = root.querySelector<HTMLElement>(".sta-phone-screen");
        screen?.classList.add("is-reloading");
        window.setTimeout(() => screen?.classList.remove("is-reloading"), 480);
      }

      if (next === steps.length - 1) {
        window.dispatchEvent(new Event("sta-case-complete"));
      }

      dots.forEach((dot, i) => {
        if (i === next) {
          dot.setAttribute("aria-current", "true");
        } else {
          dot.removeAttribute("aria-current");
        }
      });

      if (prevBtn) {
        prevBtn.disabled = next === 0;
      }
      if (nextBtn) {
        nextBtn.disabled = next === steps.length - 1;
      }

      if (scroll) {
        ignoreIo = true;
        window.clearTimeout(ignoreTimer);
        steps[next]?.scrollIntoView({
          behavior: reduced() ? "auto" : "smooth",
          block: desktopMq.matches ? "center" : "nearest",
          inline: desktopMq.matches ? "nearest" : "start",
        });
        ignoreTimer = window.setTimeout(
          () => {
            ignoreIo = false;
          },
          reduced() ? 50 : 450,
        );
      }
    };

    const bindIo = () => {
      io?.disconnect();
      ratios.clear();
      io = new IntersectionObserver(
        (entries) => {
          if (ignoreIo) {
            return;
          }
          for (const entry of entries) {
            ratios.set(
              entry.target,
              entry.isIntersecting ? entry.intersectionRatio : 0,
            );
          }
          let bestIndex = active;
          let bestRatio = -1;
          steps.forEach((step, i) => {
            const ratio = ratios.get(step) ?? 0;
            if (ratio > bestRatio) {
              bestRatio = ratio;
              bestIndex = i;
            }
          });
          if (bestRatio > 0 && bestIndex !== active) {
            setActive(bestIndex);
          }
        },
        desktopMq.matches
          ? {
              root: null,
              threshold: [0, 0.25, 0.5, 0.75, 1],
              rootMargin: "-35% 0px -45% 0px",
            }
          : {
              root: scroller,
              threshold: [0.45, 0.6, 0.75],
              rootMargin: "0px",
            },
      );
      steps.forEach((step) => io?.observe(step));
    };

    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }
      const dirBtn = target.closest<HTMLElement>("[data-sta-dir]");
      if (dirBtn?.dataset.staDir) {
        setActive(active + Number(dirBtn.dataset.staDir), true);
        return;
      }
      const goto = target.closest<HTMLElement>("[data-sta-goto]");
      if (goto?.dataset.staGoto) {
        setActive(Number(goto.dataset.staGoto), true);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") {
        return;
      }
      if (!root.contains(document.activeElement)) {
        return;
      }
      event.preventDefault();
      setActive(active + (event.key === "ArrowRight" ? 1 : -1), true);
    };

    const onModeChange = () => {
      syncMode();
      bindIo();
    };

    syncMode();
    setActive(0);
    bindIo();
    root.addEventListener("click", onClick);
    root.addEventListener("keydown", onKeyDown);
    desktopMq.addEventListener("change", onModeChange);
    reduceMq.addEventListener("change", onModeChange);

    return () => {
      io?.disconnect();
      window.clearTimeout(ignoreTimer);
      root.removeEventListener("click", onClick);
      root.removeEventListener("keydown", onKeyDown);
      desktopMq.removeEventListener("change", onModeChange);
      reduceMq.removeEventListener("change", onModeChange);
    };
  }, [images.length]);

  const screen = (
    <>
      {images.map((image, index) => (
        <span
          key={image.src}
          data-sta-screen=""
          className={
            index === 0 ? "sta-phone-img-wrap is-active" : "sta-phone-img-wrap"
          }
          aria-hidden={index === 0 ? undefined : true}
        >
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(min-width: 1024px) 252px, min(220px, 62vw)"
            className="sta-phone-img"
          />
        </span>
      ))}
    </>
  );

  return (
    <StaPlatformContext.Provider value={platform}>
      <div
        ref={rootRef}
        className="sta-story"
        data-active="0"
        data-platform={platform}
        suppressHydrationWarning
      >
        <script dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />
        <div className="sta-rail">
          <div className="sta-sticky">
            <div
              className="sta-platforms"
              role="group"
              aria-label="Platform preview"
            >
              {STA_PLATFORMS.map((item) => (
                <button
                  key={item}
                  type="button"
                  className="sta-platform-btn tap"
                  aria-pressed={platform === item}
                  onClick={() => setPlatform(item)}
                >
                  {STA_PLATFORM_LABEL[item]}
                </button>
              ))}
            </div>
            <p className="sta-platform-kicker font-mono text-xs text-muted">
              Mobile and web app with single code base
            </p>
            <div className="sta-phone-wrap">
              {Frame ? (
                <div className="sta-phone-stage">
                  <div className="sta-phone-3d">
                    <Frame platform={platform} stacked>
                      {screen}
                    </Frame>
                  </div>
                </div>
              ) : (
                <StaPhoneFrame
                  stacked
                  tilt
                  downloads={Boolean(downloadsLabel)}
                  platform={platform}
                  downloadsValue={countLabel}
                >
                  {screen}
                </StaPhoneFrame>
              )}
              {Frame ? (
                <p className="sta-downloads sta-downloads--outside">
                  <span className="sta-downloads-num">{countLabel}</span>
                  <span className="sta-downloads-sub">on Google Play</span>
                </p>
              ) : null}
              {hotSwap ? (
                <span className="sta-reload-chip" aria-hidden="true">
                  ↻ hot reload
                </span>
              ) : null}
            </div>
            <p className="sta-promo-label">Store promo</p>
          </div>
          <nav
            className="sta-story-controls"
            aria-label="STA Friends story steps"
          >
            <button
              type="button"
              className="sta-story-btn tap"
              data-sta-dir="-1"
              aria-label="Previous step"
              disabled
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <div className="sta-story-dots">
              {stepTitles.map((title, index) => (
                <button
                  key={title}
                  type="button"
                  className="sta-story-dot tap"
                  data-sta-goto={String(index)}
                  aria-label={`Show step ${index + 1}: ${title}`}
                  aria-current={index === 0 ? "true" : undefined}
                />
              ))}
            </div>
            <button
              type="button"
              className="sta-story-btn tap"
              data-sta-dir="1"
              aria-label="Next step"
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </nav>
        </div>
        <ol className="sta-steps">{children}</ol>
      </div>
    </StaPlatformContext.Provider>
  );
}
