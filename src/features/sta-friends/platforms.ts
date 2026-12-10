export const STA_PLATFORMS = ["ios", "android"] as const;

export type StaPlatform = "ios" | "android" | "web";

export const STA_PLATFORM_LABEL: Record<StaPlatform, string> = {
  ios: "iOS",
  android: "Android",
  web: "Web",
};

export const STA_PLATFORM_STACK_LABEL = "iOS · Android · Web";
