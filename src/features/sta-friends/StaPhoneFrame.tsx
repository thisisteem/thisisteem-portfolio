import type { ReactNode } from "react";
import { clsx } from "clsx";

export function StaPhoneFrame({
  stacked = false,
  tilt = false,
  downloads = false,
  children,
}: {
  stacked?: boolean;
  tilt?: boolean;
  downloads?: boolean;
  children: ReactNode;
}) {
  const phone = (
    <div className="sta-phone" data-inspect="Phone">
      <div className="sta-phone-bezel">
        <span className="sta-phone-notch" aria-hidden="true" />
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
            <span className="sta-downloads-num">100K+ downloads</span>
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
