import type { TranslationEntry } from "@/api/pwas";

export function getTranslationValue(
  translations: TranslationEntry[] | null | undefined,
  fieldPath: string,
): string | undefined {
  return translations?.find((t) => t.field_path === fieldPath)?.value;
}
