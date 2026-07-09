export type ClusterType = {
  id: number;
  name: string;
};

export interface ClusterDonutData {
  cluster: ClusterType;
  deviation_plan: number;
  deviation_gap: number;
  deviation_vvl: number;
}

export interface ClusterTableData {
  subsoil_area: string;
  responsible_name: string;
  mvz_cd: string;
  mvz_name: string;
  smr_start_plan: string;
  smr_start_fact: string;
  smr_end_plan: string;
  smr_end_fact: string;
  ko_transition_plan: string;
  ko_transition_fact: string;
  date_tech_start: string;
  status: string;
  deviation_cd: string;
  date_deviation: string;
  affect_is: boolean;
  issue_txt: string;
  issue_reason_txt: string;
  consequences_txt: string;
  delinquent: string;
  sanctions: string;
  acts: string;
  acts_responsible: string;
  acts_dt: string;
  id: number;
  investment_project: {
    id: number;
    name: string;
    description: string;
    projects_count: number;
    cluster: {
      id: number;
      name: string;
    };
  };
  created_at: string;
  cluster: {
    id: number;
    name: 'string';
  };
}

export type ClusterString = 'Северный' | 'Западный' | 'Центральный';

export const clusterIdByInvestProjectId: { [key: number]: number } = {
  1: 3,
  5: 2,
  3: 1,
};

export const clusterNameByInvestProjectId: { [key: number]: ClusterString } = {
  1: 'Северный',
  5: 'Западный',
  3: 'Центральный',
};
