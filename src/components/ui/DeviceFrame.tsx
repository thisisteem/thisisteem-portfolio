import type { ReactNode } from "react";
import { clsx } from "clsx";
import type { DeviceChrome } from "@/content/types";

export function DeviceFrame({
  chrome,
  title,
  compact = false,
  children,
}: {
  chrome: DeviceChrome;
  title?: string;
  compact?: boolean;
  children: ReactNode;
}) {
  if (chrome === "phone") {
    return (
      <div
        className={clsx(
          "device-frame relative mx-auto bg-navy-raised",
          compact
            ? "w-[88px] rounded-[1.15rem] border-2 border-line p-1"
            : "w-[140px] rounded-[1.5rem] border-2 border-line p-1.5 md:w-[160px]",
        )}
      >
        <div
          className={clsx(
            "absolute left-1/2 z-10 -translate-x-1/2 rounded-full bg-navy",
            compact ? "top-1 h-1 w-6" : "top-1.5 h-1.5 w-8",
          )}
          aria-hidden
        />
        <div
          className={clsx(
            "overflow-hidden bg-navy-mid",
            compact ? "rounded-[0.9rem]" : "rounded-[1.1rem]",
          )}
        >
          {children}
        </div>
      </div>
    );
  }

  if (chrome === "browser") {
    return (
      <div
        className={clsx(
          "device-frame overflow-hidden border border-line bg-navy-raised",
          compact ? "rounded-sm" : "rounded-md",
        )}
      >
        <div
          className={clsx(
            compact ? "flex items-center gap-1.5 border-b border-line px-1.5 py-1" : "device-browser-chrome",
          )}
          aria-hidden
        >
          {!compact ? (
            <>
              <span className="device-browser-dots" aria-hidden>
                <span className="size-1.5 rounded-full bg-line" />
                <span className="size-1.5 rounded-full bg-line" />
                <span className="size-1.5 rounded-full bg-line" />
              </span>
              {title ? (
                <span className="device-browser-title">{title}</span>
              ) : null}
            </>
          ) : (
            <>
              <span className="size-1.5 rounded-full bg-line" />
              <span className="size-1.5 rounded-full bg-line" />
              <span className="size-1.5 rounded-full bg-line" />
            </>
          )}
        </div>
        <div className="bg-navy-mid">{children}</div>
      </div>
    );
  }

  return (
    <div className="device-frame overflow-hidden border border-line bg-navy-mid">
      {children}
    </div>
  );
}
