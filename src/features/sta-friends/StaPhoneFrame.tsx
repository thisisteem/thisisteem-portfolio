"use client";

import type { ReactNode } from "react";
import { clsx } from "clsx";
import { useStaPlatform } from "@/features/sta-friends/platform-context";
import type { StaPlatform } from "@/features/sta-friends/platforms";

export function StaPhoneFrame({
  stacked = false,
  tilt = false,
  downloads = false,
  platform,
  children,
  downloadsValue,
}: {
  stacked?: boolean;
  tilt?: boolean;
  downloads?: boolean;
  platform?: StaPlatform;
  children: ReactNode;
  downloadsValue?: string;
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
        {resolved === "ios" ? (
          <span className="sta-phone-notch" aria-hidden="true" />
        ) : null}
        {resolved === "android" ? (
          <span className="sta-phone-hole" aria-hidden="true" />
        ) : null}
        {resolved === "web" ? (
          <div className="sta-browser-bar" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        ) : null}
        <div
          className={clsx(
            "sta-phone-screen",
            stacked && "sta-phone-screen--stack",
          )}
        >
          {children}
        </div>
        {downloads ? (
          <p className="sta-downloads">
            <span className="sta-downloads-num" data-count-up="">
              {downloadsValue ?? "100K+ downloads"}
            </span>
            <span className="sta-downloads-sub">on Google Play</span>
          </p>
        ) : null}
      </div>
    </div>
  );

  return (
    <div className="sta-phone-stage">
      {tilt ? <div className="sta-phone-3d">{phone}</div> : phone}
    </div>
  );
}
