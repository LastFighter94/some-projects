import type { ApiEnvelope } from "@/shared/api";
import type { DictionaryType } from "@/entities/dictionary/model/types";

export type PipelineFieldType = "string" | "boolean" | "number";

export type PipelineFilterFieldDto = {
  id: string;
  label: string;
  type: PipelineFieldType;
  value: string | number | boolean;
};

export type FilterOverrideDto = {
  id: number;
  filter_name: string;
  name?: string;
  mask_pattern: string;
  priority: number;
  config: Record<string, string | number | boolean>;
  dictionary_add: Record<string, string[]>;
  dictionary_exclude: Record<string, string[]>;
  enabled: boolean;
  created_at: string;
  updated_at: string;
};

export type PipelineFilterDto = {
  id: string;
  name: string;
  type: "fatal" | "info" | string;
  order: number;
  enabled: boolean;
  description?: string;
  fields: PipelineFilterFieldDto[];
  dictionaries?: DictionaryType[];
  overrides?: FilterOverrideDto[];
};

export type CreateFilterOverrideBodyDto = {
  name?: string;
  mask_pattern: string;
  priority?: number;
  config?: Record<string, string | number | boolean>;
  dictionary_add?: Record<string, string[]>;
  dictionary_exclude?: Record<string, string[]>;
  enabled?: boolean;
};

export type UpdateFilterOverrideBodyDto = Partial<CreateFilterOverrideBodyDto>;

export type PipelineConfigDataDto = {
  filters: PipelineFilterDto[];
};

export type PipelineConfigResponseDto = ApiEnvelope<PipelineConfigDataDto>;

export type UpdatePipelineFilterBodyDto = {
  enabled?: boolean;
  fields?: Record<string, string | number | boolean>;
};

export type UpdatePipelineFilterResponseDto = ApiEnvelope<PipelineFilterDto>;
