import type { ApiEnvelope } from "@/shared/api";
import type { DomainSource, DomainStatus } from "@/entities/domain/model/types";
import type { AuctionMatchItemDto } from "@/entities/auction/model/types";

/** Статус всей загрузки. См. §5 спеки. */
export type UploadStatus = "processing" | "completed" | "failed";

/** Режим обработки. */
export type UploadProcessingMode = "sync" | "async";

/** Тип файла внутри загрузки. */
export type UploadFileType = "batch" | "linked_domains";

/** Статус отдельного файла внутри загрузки. */
export type UploadFileStatus = "pending" | "processing" | "completed" | "failed";

/** Статус домена в отчёте. */
export type UploadItemStatus = "new" | "updated" | "duplicate_no_changes" | "error";

/** Изменение метрики домена при `updated`. */
export type UploadChange = {
  field: string;
  old_value: unknown;
  new_value: unknown;
};

/** Сводные счётчики из summary списка / детальной карточки / status-эндпоинта. */
export type UploadSummary = {
  total_files: number;
  processed_files: number;
  total_processed: number;
  new: number;
  updated: number;
  duplicate_no_changes: number;
  error_count: number;
};

/** Прогресс по файлам (без счётчиков). */
export type UploadProgress = {
  total_files: number;
  processed_files: number;
};

/** Элемент списка загрузок (4.2). */
export type DomainUploadListItem = {
  id: number;
  status: UploadStatus;
  processing_mode: UploadProcessingMode;
  created_at: string;
  finished_at: string | null;
  user_id: number;
  team_id: number | null;
  summary: UploadSummary;
};

/** Файл внутри загрузки (4.3). */
export type DomainUploadFile = {
  id: number;
  original_filename: string;
  file_type: UploadFileType;
  status: UploadFileStatus;
  rows_count: number | null;
  domains_count: number | null;
  error_message: string | null;
};

/** Полный сохранённый report.domains[] (4.3). */
export type UploadReportDomain = {
  domain: string;
  status: UploadItemStatus;
  changes?: UploadChange[];
  error_message?: string | null;
};

/** Полный сохранённый report (4.3). */
/**
 * Домен-пересечение: уже существовал в базе до этой загрузки и не в чёрном
 * списке. Полные данные из БД по каждому домену. См. §4.3 (report.intersections).
 */
export type UploadIntersectionDomain = {
  domain_id: number;
  domain: string;
  status: DomainStatus;
  tld: string;
  /** Источник попадания в базу. */
  source: DomainSource;
  /** Имя файла, из которого домен попал в базу. */
  source_file?: string | null;
  for_sale: boolean;
  found_on_auction: boolean;
  dr?: number | null;
  traffic?: number | null;
  referring_domains?: number | null;
  backlinks?: number | null;
  /** Активные лоты, если домен продаётся на аукционе. */
  auctions?: AuctionMatchItemDto[] | null;
  created_at: string;
  updated_at: string;
};

export type UploadReport = {
  total_processed: number;
  new: number;
  updated: number;
  duplicate_no_changes: number;
  domains: UploadReportDomain[];
  /** Полное число доменов, существовавших в базе до загрузки (без фильтров). */
  intersections_count?: number;
  /** Домены-пересечения. При запросе с параметрами просмотра срезается на странице. */
  intersections?: UploadIntersectionDomain[];
};

/**
 * Метаданные пагинации блока пересечений. Заполняется только при запросе
 * GET /{id} с параметрами просмотра пересечений. `total` — число пересечений
 * после фильтров.
 */
export type UploadIntersectionsPagination = {
  page: number;
  limit: number;
  total: number;
};

/** Полная карточка загрузки (4.3). */
export type DomainUploadDetail = {
  id: number;
  status: UploadStatus;
  processing_mode: UploadProcessingMode;
  created_at: string;
  finished_at: string | null;
  user_id: number;
  team_id: number | null;
  files: DomainUploadFile[];
  progress: UploadProgress;
  domain_ids: number[];
  stats: Record<string, unknown> | null;
  message: string | null;
  report: UploadReport | null;
  /** Присутствует только в ответе на запрос просмотра пересечений (§4.3). */
  intersections_pagination?: UploadIntersectionsPagination | null;
};

/** Полatomic status-эндпоинт (4.5). */
export type DomainUploadStatus = {
  id: number;
  status: UploadStatus;
  processing_mode: UploadProcessingMode;
  progress: UploadProgress;
  summary: UploadSummary;
  message: string | null;
};

/** Файл загрузки в виде элемента таблицы `/items` (4.4). */
export type DomainUploadItemFile = {
  id: number;
  original_filename: string;
};

/** Элемент пагинированной таблицы доменов внутри загрузки (4.4). */
export type DomainUploadItem = {
  id: number;
  domain: string;
  domain_id: number | null;
  status: UploadItemStatus;
  changes: UploadChange[] | null;
  file: DomainUploadItemFile | null;
  error_message: string | null;
};

/** Стандартная пагинация в ответах истории. */
export type UploadPagination = {
  page: number;
  limit: number;
  total: number;
};

/** Query-params для списка загрузок (4.2). */
export type DomainUploadsListQuery = {
  page?: number;
  limit?: number;
  offset?: number;
  status?: string;
  user_id?: number;
  team_id?: number;
  date_from?: string;
  date_to?: string;
  filename?: string;
};

/** Query-params для пагинированного списка доменов (4.4). */
export type DomainUploadItemsQuery = {
  page?: number;
  limit?: number;
  status?: string;
  domain?: string;
  file_id?: number;
};

/** Данные списка с пагинацией для ServerTable. */
export type DomainUploadsListDto = {
  items: DomainUploadListItem[];
  pagination: UploadPagination;
  /** Дублируем total на верхнем уровне, как делает CheckErrorsListDto. */
  total: number;
};

/** Данные пагинированной таблицы доменов. */
export type DomainUploadItemsDto = {
  items: DomainUploadItem[];
  pagination: UploadPagination;
  total: number;
};

/** Query-params просмотра пересечений (фильтры/поиск/пагинация на сервере). */
export type DomainUploadIntersectionsQuery = {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  for_sale?: boolean;
  found_on_auction?: boolean;
};

/** Данные пагинированной таблицы пересечений с базой. */
export type DomainUploadIntersectionsDto = {
  items: UploadIntersectionDomain[];
  page: number;
  limit: number;
  total: number;
};

/** Ответ ручки 4.1 — то, что приходит сразу после POST /domain-uploads. */
export type DomainUploadCreateResponse = {
  upload_id: number;
  processing_mode: UploadProcessingMode;
  upload_status: UploadStatus;
  /** Старые поля (sync) — могут отсутствовать у async. */
  success?: boolean;
  message?: string;
  stats?: Record<string, unknown>;
  domain_ids?: number[];
  report?: UploadReport;
  /** Поле прогресса возвращается у async. */
  progress?: UploadProgress;
};

export type DomainUploadsListResponseDto = ApiEnvelope<{
  items: DomainUploadListItem[];
  pagination: UploadPagination;
}>;
export type DomainUploadDetailResponseDto = ApiEnvelope<DomainUploadDetail>;
export type DomainUploadItemsResponseDto = ApiEnvelope<{
  items: DomainUploadItem[];
  pagination: UploadPagination;
}>;
export type DomainUploadStatusResponseDto = ApiEnvelope<DomainUploadStatus>;
export type DomainUploadCreateResponseDto = ApiEnvelope<DomainUploadCreateResponse>;
