export interface ProblemQuestionBody {
  problem: string;
  reason: string;
  consequence: string;
  guilty: string;
  measures_of_influence: string;
  compensation_events: string;
  responsible: string;
  deadline: string;
  investment_project_id: number;
  direction_id: number | null;
  comment_deadline: string;
  check_comment: 1 | 2 | 3;
}

export interface ProblemQuestion {
  problem: string;
  reason: string;
  consequence: string;
  guilty: string;
  measures_of_influence: string;
  compensation_events: string;
  responsible: string;
  deadline: string;
  comment_deadline: string;
  check_comment: 1 | 2 | 3;

  // новые поля
  id: number;
  investment_project: {
    id: number;
    name: string;
  };
  direction: {
    id: number;
    title: string;
  };
}
