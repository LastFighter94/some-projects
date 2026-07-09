export const StatsGroupValue = {
  DOMAIN: "domain",
  TAG: "tag",
  PWA: "pwa",
} as const;

export type StatsGroupValue =
  (typeof StatsGroupValue)[keyof typeof StatsGroupValue];
