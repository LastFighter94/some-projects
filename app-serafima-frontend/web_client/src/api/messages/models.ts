export interface MessageBody {
  recipient: string;
  title: string;
  message: string;
  is_urgent?: boolean;
  file?: Blob | null;
}

export interface InvestmentProjectMessageBody extends MessageBody {
  invest_project_id: number | string;
  is_urgent: boolean;
  file: Blob | null;
}

export type SourceType = 'milestone' | 'oper';

export interface ProjectMessageBody extends MessageBody {
  project_code: string;
  mvz_code: string;
  file: Blob | null;
}

export interface OperationMessageBody extends MessageBody {
  gant_operation_id: number | string;
  project_code: string;
  mvz_code: string;
  operation_name: string;
  file: Blob | null;
}

export interface ResponseMessageBody extends MessageBody {
  parent_message_id: number | string;
}

export interface Message extends MessageBody {
  id: number;
  created_at: string;
  updated_at: string;
  created_by: string;
  assignments_count: number;
  file_name: string;
  file_path: string;
}
