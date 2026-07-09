import { CamundaDoc } from 'src/api/calendar/models';

export interface CamundaAssignment {
  id: number;
  camunda_id: number;
  title: string;
  content: string;
  owner_fio: string;
  responsible_fio: string;
  responsible_email: string;
  owner_email: string;
  file_name: string;
  file_path: string;
  file_url: null | string;
  data_source: null | 'uploaded_document' | 'source_link';
  completion_date: string | null;
  file_creation_date: string | null;
  is_uploaded: boolean;
  responsibles: string[];
  actual_uploaded_file_names_list: null | string[];
  camunda_docs: CamundaDoc[];
  document_id?: number;
  is_deleted?: boolean;
  owners?: string[];
  source_links: string[];
}

export interface CamundaCalendar {
  isShowData?: boolean;
  title: string;
  content: string;
  responsible_fio: string;
  completion_date: string;
  file_name: string;
  is_uploaded: boolean;
}
