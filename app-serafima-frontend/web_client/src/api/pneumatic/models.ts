export interface MessageBody {
  recipient: string;
  title: string;
  message: string;
}

export interface Message extends MessageBody {
  id: number;
  created_at: string;
  updated_at: string;
  created_by: string;
}

export interface AssignmentBody {
  title: string;
  content: string;
  responsibles: string[];
  control_date: string;
  is_urgent: boolean;
  status: 'in_progress' | 'closed' | 'opened' | 'started';
  pneumatic_url?: string | null; // deprecated ?
  files: File[] | null;
}

export interface Assignment extends AssignmentBody {
  id: number;
  message_id: number;
  business_key: string;
  owners: string[];
  link: string | null;
  task_link: string | null;
  file: string[] | null;
  file_url: string | null;
  deligated_to: string | null;
  commentary: string | null;
  assignment_files: Array<{
    id: number;
    file_url: string;
    original_filename: string;
    saved_filename: string;
    created_at: Date;
    created_by: string;
    assignment_id: number;
  }>;
}
