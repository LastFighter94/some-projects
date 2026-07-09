export interface DashboardFilters {
  monitoring: string[];
  period: {
    start_date?: string;
    end_date?: string;
  };
  investmentProjectId: number;
}

export type VidgetMsgPanelState = 'oper-news' | 'milestone-news' | '';

export const VidgetMsgPanelStateOptions = {
  oper_news: 'oper-news',
  milestoneNews: 'milestone-news',
} as const;
