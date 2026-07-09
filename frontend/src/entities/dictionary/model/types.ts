import type { ApiEnvelope } from "@/shared/api";

export type KnownDictionaryType =
  | "stop_words"
  | "stop_words_content"
  | "tld_whitelist"
  | "tld_blacklist"
  | "spam_domains";

export type DictionaryType = KnownDictionaryType | string;

export const dictionaryTypeLabels: Partial<Record<KnownDictionaryType, string>> = {
  stop_words: "Domain stop words",
  stop_words_content: "Content stop words",
  tld_whitelist: "Allowed TLD",
  tld_blacklist: "Blocked TLD",
  spam_domains: "Spam domains",
};

export function getDictionaryTypeLabel(type: DictionaryType): string {
  return dictionaryTypeLabels[type as KnownDictionaryType] ?? type;
}

export function isRegexDictionaryType(type: DictionaryType): boolean {
  return type.toLowerCase().includes("regex");
}

export type DictionaryItemDto = {
  id: number;
  type: DictionaryType;
  value: string;
  description?: string | null;
  enabled: boolean;
  created_at: string;
};

export type DictionariesListQuery = {
  type?: DictionaryType;
  enabled?: boolean;
  search?: string;
  limit?: number;
  offset?: number;
};

export type DictionariesListDataDto = {
  items: DictionaryItemDto[];
  total: number;
  limit: number;
  offset: number;
};

export type BulkCreateDictionaryBodyDto = {
  type: DictionaryType;
  values: string[];
  description?: string;
  enabled?: boolean;
};

export type BulkCreateDictionaryDataDto = {
  created: number;
  skipped: number;
  errors: unknown[];
};

export type DeleteDictionaryDataDto = {
  status: "deleted";
};

export type ToggleDictionaryTypeDataDto = {
  type: DictionaryType;
  affected: number;
  status: "enabled" | "disabled";
};

export type DictionariesListResponseDto = ApiEnvelope<DictionariesListDataDto>;
export type BulkCreateDictionaryResponseDto = ApiEnvelope<BulkCreateDictionaryDataDto>;
export type DeleteDictionaryResponseDto = ApiEnvelope<DeleteDictionaryDataDto>;
export type ToggleDictionaryTypeResponseDto = ApiEnvelope<ToggleDictionaryTypeDataDto>;
