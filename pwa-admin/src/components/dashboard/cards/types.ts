export interface DashboardStatCardType {
  id: string;
  title: string;
  value: number;
  period: number;
  change?: { type: "increase" | "decrease"; percentage: number };
  progress?: { current: number; total: number };
}
