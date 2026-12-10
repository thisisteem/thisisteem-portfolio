"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { LazyMotion, domAnimation, m } from "motion/react";
import { clsx } from "clsx";
import {
  prefersReducedMotion,
  subscribeReducedMotion,
} from "@/features/motion/prefers";
import {
  StaAndroidChrome,
  StaBrowserChrome,
  StaIosChrome,
} from "@/features/sta-friends/StaDeviceChrome";
import type { StaPlatform } from "@/features/sta-friends/platforms";

export type { StaPlatform };

export function PlatformFrame({
  platform,
  stacked = false,
  children,
}: {
  platform: StaPlatform;
  stacked?: boolean;
  children: ReactNode;
}) {
  const reduced = useSyncExternalStore(
    subscribeReducedMotion,
    prefersReducedMotion,
    () => false,
  );
  const spring = reduced
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 320, damping: 32, mass: 0.8 };

  return (
    <LazyMotion features={domAnimation} strict>
      <m.div
        layout
        transition={spring}
        className={clsx("sta-phone", `sta-phone--${platform}`)}
        data-inspect="Phone"
        data-widget="Device"
        data-widget-path="Scaffold › Stack › Device"
      >
        <m.div layout transition={spring} className="sta-phone-bezel">
          {platform === "ios" ? <StaIosChrome /> : null}
          {platform === "android" ? <StaAndroidChrome /> : null}
          {platform === "web" ? <StaBrowserChrome /> : null}
          <div
            className={clsx(
              "sta-phone-screen",
              stacked && "sta-phone-screen--stack",
            )}
          >
            {children}
          </div>
        </m.div>
      </m.div>
    </LazyMotion>
  );
}
