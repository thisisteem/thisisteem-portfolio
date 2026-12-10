"use client";

import { createContext, useContext } from "react";
import type { StaPlatform } from "@/features/sta-friends/platforms";

export const StaPlatformContext = createContext<StaPlatform>("ios");

export function useStaPlatform(override?: StaPlatform) {
  const fromStory = useContext(StaPlatformContext);
  return override ?? fromStory;
}
