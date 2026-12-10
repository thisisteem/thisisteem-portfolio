"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ProjectLink, StaFriendsStoryStep } from "@/content/types";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { StaPhoneFrame } from "@/features/sta-friends/StaPhoneFrame";
import { StaPlatformContext } from "@/features/sta-friends/platform-context";
import {
  STA_PLATFORM_LABEL,
  STA_PLATFORMS,
  type StaPlatform,
} from "@/features/sta-friends/platforms";

const REDUCE_MQ = "(prefers-reduced-motion: reduce)";

export function StaFriendsStory({
  steps,
  storeLinks,
}: {
  steps: StaFriendsStoryStep[];
  storeLinks: ProjectLink[];
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(0);
  const manualLockRef = useRef(false);
  const lastScrollYRef = useRef(0);
  const [platform, setPlatform] = useState<StaPlatform>("ios");
  const [active, setActive] = useState(0);
  const [loadRest, setLoadRest] = useState(false);
  const count = steps.length;

  const matchingStore = useMemo(() => {
    const wanted = platform === "ios" ? "App Store" : "Google Play";
    return storeLinks.find((link) => link.label === wanted) ?? storeLinks[0];
  }, [platform, storeLinks]);

  const goTo = useCallback(
    (index: number, fromManual = false) => {
      const next = Math.max(0, Math.min(count - 1, index));
      const changed = next !== activeRef.current;
      activeRef.current = next;
      setActive(next);
      if (fromManual) {
        manualLockRef.current = true;
        lastScrollYRef.current = window.scrollY;
      }
      if (fromManual || next > 0) {
        setLoadRest(true);
      }
      if (changed && next === count - 1) {
        window.dispatchEvent(new Event("sta-case-complete"));
      }
    },
    [count],
  );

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
        setLoadRest(true);
        io.disconnect();
      },
      { rootMargin: "240px" },
    );
    io.observe(root);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const section = document.getElementById("sta-friends-case-study");
    if (!root || count === 0) {
      return;
    }

    const reduceMq = window.matchMedia(REDUCE_MQ);
    const syncReduced = () => {
      root.toggleAttribute("data-reduced-motion", reduceMq.matches);
    };

    const indexFromScroll = () => {
      if (!section) {
        return activeRef.current;
      }
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.58;
      const end = vh * 0.22 - rect.height;
      const span = start - end;
      if (span <= 1) {
        return 0;
      }
      const progress = (start - rect.top) / span;
      const clamped = Math.max(0, Math.min(1, progress));
      return Math.round(clamped * (count - 1));
    };

    let ticking = false;
    const onScroll = () => {
      if (reduceMq.matches || ticking) {
        return;
      }
      ticking = true;
      window.requestAnimationFrame(() => {
        ticking = false;
        const y = window.scrollY;
        if (
          manualLockRef.current &&
          Math.abs(y - lastScrollYRef.current) > 56
        ) {
          manualLockRef.current = false;
        }
        lastScrollYRef.current = y;
        if (manualLockRef.current) {
          return;
        }
        const next = indexFromScroll();
        if (next !== activeRef.current) {
          goTo(next);
        }
      });
    };

    syncReduced();
    lastScrollYRef.current = window.scrollY;
    if (!reduceMq.matches) {
      goTo(indexFromScroll());
      window.addEventListener("scroll", onScroll, { passive: true });
    }
    reduceMq.addEventListener("change", syncReduced);

    return () => {
      window.removeEventListener("scroll", onScroll);
      reduceMq.removeEventListener("change", syncReduced);
    };
  }, [count, goTo]);

  const onPlatformKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") {
      return;
    }
    event.preventDefault();
    const current = STA_PLATFORMS.indexOf(
      platform as (typeof STA_PLATFORMS)[number],
    );
    const delta = event.key === "ArrowRight" ? 1 : -1;
    const next =
      STA_PLATFORMS[
        (current + delta + STA_PLATFORMS.length) % STA_PLATFORMS.length
      ];
    if (next) {
      setPlatform(next);
    }
  };

  const onScreenKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") {
      return;
    }
    event.preventDefault();
    goTo(active + (event.key === "ArrowRight" ? 1 : -1), true);
  };

  const visibleSteps = loadRest ? steps : steps.slice(0, 1);

  return (
    <StaPlatformContext.Provider value={platform}>
      <div
        ref={rootRef}
        className="sta-story"
        role="region"
        aria-label="STA Friends store promo preview"
        data-active={String(active)}
        data-platform={platform}
      >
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
              onKeyDown={onPlatformKeyDown}
            >
              {STA_PLATFORM_LABEL[item]}
            </button>
          ))}
        </div>
        <div className="sta-phone-wrap">
          <StaPhoneFrame stacked tilt platform={platform}>
            {visibleSteps.map((step, index) => (
              <span
                key={step.image.src}
                data-sta-screen=""
                className={
                  index === active
                    ? "sta-phone-img-wrap is-active"
                    : "sta-phone-img-wrap"
                }
                aria-hidden={index === active ? undefined : true}
              >
                <Image
                  src={step.image.src}
                  alt={step.image.alt}
                  width={step.image.width}
                  height={step.image.height}
                  sizes="(min-width: 1024px) 252px, min(220px, 62vw)"
                  className="sta-phone-img"
                  loading={index === 0 ? "eager" : "lazy"}
                  decoding="async"
                />
              </span>
            ))}
          </StaPhoneFrame>
          <button
            type="button"
            className="sta-screen-hit tap"
            tabIndex={-1}
            aria-label="Show next store promo"
            disabled={active === count - 1}
            onClick={() => goTo(active + 1, true)}
            onKeyDown={onScreenKeyDown}
          />
        </div>
        {matchingStore ? (
          <div
            className="sta-device-store"
            data-sta-store={matchingStore.label}
          >
            <ButtonLink href={matchingStore.href} variant="secondary" external>
              {matchingStore.label}
            </ButtonLink>
          </div>
        ) : null}
        <p className="sta-step-caption" aria-live="polite">
          <span className="sta-step-caption-index" data-sta-caption-index="">
            {active + 1} / {count}
          </span>
          <span data-sta-caption="">{steps[active]?.title}</span>
        </p>
        <p className="sta-promo-label">Store promo</p>
        <nav
          className="sta-story-controls"
          aria-label="STA Friends store promo screens"
        >
          <button
            type="button"
            className="sta-story-btn tap"
            data-sta-dir="-1"
            aria-label="Previous screen"
            disabled={active === 0}
            onClick={() => goTo(active - 1, true)}
            onKeyDown={onScreenKeyDown}
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <div className="sta-story-dots">
            {steps.map((step, index) => (
              <button
                key={step.id}
                type="button"
                className="sta-story-dot tap"
                data-sta-goto={String(index)}
                aria-label={`Show screen ${index + 1}: ${step.title}`}
                aria-current={index === active ? "true" : undefined}
                onClick={() => goTo(index, true)}
                onKeyDown={onScreenKeyDown}
              />
            ))}
          </div>
          <button
            type="button"
            className="sta-story-btn tap"
            data-sta-dir="1"
            aria-label="Next screen"
            disabled={active === count - 1}
            onClick={() => goTo(active + 1, true)}
            onKeyDown={onScreenKeyDown}
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </nav>
      </div>
    </StaPlatformContext.Provider>
  );
}
