import type {
  UploadProcessingMode,
  UploadProgress,
  UploadReport,
  UploadReportDomain,
  UploadStatus,
} from "@/entities/domain-upload";

/** Совместимый алиас на статусы старого отчёта. */
export type UploadReportDomainStatus = UploadReportDomain["status"];

export type UploadReportChange = NonNullable<UploadReportDomain["changes"]>[number];

export type { UploadReport, UploadReportDomain };

export type DomainsUploadStats = {
  batch_file: number;
  linked_files: number;
  files_count: number;
  new_domains: number;
  updated: number;
};

/** Сырой ответ ручки `/api/v1/domain-uploads` до нормализации. */
export type DomainsUploadInnerResponse = {
  upload_id?: number;
  processing_mode?: UploadProcessingMode;
  upload_status?: UploadStatus;
  success?: boolean;
  stats?: DomainsUploadStats;
  message?: string;
  domain_ids?: number[];
  report?: UploadReport;
  progress?: UploadProgress;
  errors?: unknown[];
};

/** Нормализованный ответ: гарантированы upload_id / processing_mode / upload_status. */
export type DomainsUploadResponse = {
  success: true;
  upload_id: number;
  processing_mode: UploadProcessingMode;
  upload_status: UploadStatus;
  message: string;
  stats: DomainsUploadStats;
  domain_ids: number[];
  /** Для async-ответа `report` пуст. */
  report: UploadReport;
  progress?: UploadProgress;
};
