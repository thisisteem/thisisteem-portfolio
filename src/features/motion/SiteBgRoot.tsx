"use client";

import { useEffect } from "react";
import { bindSiteBackground } from "@/features/motion/site-bg";

export function SiteBgRoot() {
  useEffect(() => bindSiteBackground(), []);
  return null;
}
