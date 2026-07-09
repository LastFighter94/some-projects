import type { SelectOption } from "@/lib/types/forms.ts";
import type { TagsResponse } from "../types.ts";

export const EMPTY_TAGS: TagsResponse = {
  tags: [],
};

export function createTagsModel(data: TagsResponse) {
  return {
    options: data.tags.map((item) => ({
      value: item.name,
      label: item.name,
    })) as SelectOption[],
  };
}

export type TagsModel = ReturnType<typeof createTagsModel>;

export const EMPTY_TAGS_MODEL = createTagsModel(EMPTY_TAGS);
