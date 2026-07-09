type email = string;

export const STATUS = {
  IN_PROGRESS: 'in_progress',
  CLOSED: 'closed',
  OPENED: 'opened',
  STARTED: 'started',
} as const;

export type StatusEnum = (typeof STATUS)[keyof typeof STATUS];

interface ProjectOperation {
  id: number;
  gant_operation_id: number | null;
  project_code: string;
  mvz_code: string;
  operation_name: string;
  project_id: number;
  invest_project_id: number;
  operation_type: string;
  message_id?: number | null;
}

export interface AssignmentItemRaw {
  title: string;
  content: string;
  responsibles: email[];
  control_date: string;
  is_urgent: boolean;
  file: string | null;
  parent_assignment_id: number | null;
  id: number;
  message_id: number | null;
  business_key: string;
  file_url: string;
  owners: email[];
  deligated_to: string | null;
  commentary: string | null;
  task_link: string;
  created_at: string;
  status: StatusEnum;
  assignment_files: {
    id: number;
    file_url: string;
    original_filename: string;
    saved_filename: string;
    created_at: string;
    created_by: {
      id: number;
      full_name: string;
    };
    assignment_id: number;
  }[];
  stop_assignment: string;
  control_date_formatted: string;
  operation: ProjectOperation;
}

export interface AssignmentItem {
  id: number;
  title: string;
  content: string;
  status: StatusEnum;
  commentary: string | null;
  isUrgent: boolean;
  controlDate: string;
  controlDateFormattedFull: string;
  controlDateFormattedShort: string;
  createData: string;
  createDateFormattedFull: string;
  responsibles: email[];
  owners: email[];
  statusText: string;
  countdown: string | 0 | null;
  parentAssignmentId: number | null;
  message_id?: number | null;
  assignmentFiles: Array<{
    id: number;
    fileUrl: string;
    label: string;
    originalFilename: string;
  }>;

  operation: ProjectOperation;

  isClosed: boolean;
  isProgress: boolean;
  isOpened: boolean;
  isExpired: boolean;
}

export interface AssignmentAnswerFormBody {
  commentary: string;
  files: File[];
}

export interface AssignmentFormBody {
  title: string;
  content: string;
  responsibles: string[];
  control_date: string;
  is_urgent: boolean;
  status: StatusEnum;
  files: File[] | null;

  parent_assignment_id?: number | null; // для создания дочернего поручения
}
