import { getTags } from "@/api/reference.ts";
import { createTagsModel, type TagsModel } from "./models/tags.model.ts";

/** Получить модели тегов */
export async function getTagsModel(signal?: AbortSignal): Promise<TagsModel> {
  const data = await getTags(signal);

  return createTagsModel(data);
}
