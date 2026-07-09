import { Checklist, Checkpoint } from 'src/components/checklists/model';

export * from 'src/components/checklists/model';

export interface ResponseChecklists {
  checklists: Array<Checklist>;
}
export interface ResponseCheckpoints {
  checkpoints: Array<Checkpoint>;
}

export interface ResponseCheckpointUpload {
  project_id: number;
  checkpoint_id: number;
  completed_at: string;
  completed_by_user_id: number;
  file_name: string;
}

export interface GatesHistory {
  id: number;
  gate: string;
  accepted_gate_date: null | string;
  target_days_delta: number;
  cause_delta_text: null | string;
  addon_actions: null | string;
  file_path: null | string;
  file_name: null | string;
  is_auto_mode: boolean;
  created_by: null | string;
  responsible_user: null | string;
  created_at: string;
  updated_at: string;

  checklist: {
    id: number;
    gate: string;
    state: string;
    name: string;
    description: string;
    created_at: string;
    updated_at: string;
  };

  project: {
    id: number;
    name: string;
    project_code: string;
    mvz_code: string;
    type: string;
    gate: string;
    finished_plan: string;
    plan_fact_days_delta: number;
    messages_count: number;
    assignments_count: number;
  };

  checkpoints: Array<{
    id: number;
    name: string;
    description: string;
    created_at: string;
    updated_at: string;
    upload_data: {
      completed_at: string;
      completed_by_user: {
        login: string;
        work_email: string;
        email: string;
        first_name: string;
        last_name: string;
        patronymic: string;
        sub: string;
        id: number;
      };
      file_name: string;
    };
  }>;
}
