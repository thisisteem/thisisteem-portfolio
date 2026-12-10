import type { ReactNode } from "react";
import { clsx } from "clsx";

export function Surface({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={clsx("section-surface", className)}>{children}</div>;
}
