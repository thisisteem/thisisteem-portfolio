export const STA_PLATFORMS = ["ios", "android", "web"] as const;

export type StaPlatform = (typeof STA_PLATFORMS)[number];

export const STA_PLATFORM_LABEL: Record<StaPlatform, string> = {
  ios: "iOS",
  android: "Android",
  web: "Web",
};
