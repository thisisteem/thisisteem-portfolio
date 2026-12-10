"use client";

import type { ReactNode } from "react";
import { clsx } from "clsx";
import {
  StaAndroidChrome,
  StaBrowserChrome,
  StaIosChrome,
} from "@/features/sta-friends/StaDeviceChrome";
import { useStaPlatform } from "@/features/sta-friends/platform-context";
import type { StaPlatform } from "@/features/sta-friends/platforms";

export function StaPhoneFrame({
  stacked = false,
  tilt = false,
  platform,
  children,
}: {
  stacked?: boolean;
  tilt?: boolean;
  platform?: StaPlatform;
  children: ReactNode;
}) {
  const resolved = useStaPlatform(platform);
  const phone = (
    <div
      className={clsx("sta-phone", `sta-phone--${resolved}`)}
      data-inspect="Phone"
      data-widget="Device"
      data-widget-path="Scaffold › Stack › Device"
    >
      <div className="sta-phone-bezel">
        {resolved === "ios" ? <StaIosChrome /> : null}
        {resolved === "android" ? <StaAndroidChrome /> : null}
        {resolved === "web" ? <StaBrowserChrome /> : null}
        <div
          className={clsx(
            "sta-phone-screen",
            stacked && "sta-phone-screen--stack",
          )}
        >
          {children}
        </div>
      </div>
    </div>
  );

  return (
    <div className="sta-phone-stage">
      {tilt ? <div className="sta-phone-3d">{phone}</div> : phone}
    </div>
  );
}
