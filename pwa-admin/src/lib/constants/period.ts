export const PeriodValue = {
  NONE: "none",
  WEEK: "7d",
  MONTH: "30d",
  TWO_MONTH: "2mo",
  YEAR: "1y",
} as const;

export type PeriodValue = (typeof PeriodValue)[keyof typeof PeriodValue];
