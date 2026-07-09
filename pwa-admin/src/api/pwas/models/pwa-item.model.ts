import type { Pwa } from "@/api/pwas.ts";
import type { SelectOption } from "@/lib/types/forms.ts";

export const EMPTY_PWA_ITEM: Pwa = {
  id: 0,
  team_id: 0,
  name: "",
  domain_id: null,
  domain_name: null,
  template: "app_store",
  status: "draft",
  default_locale: "",
  use_browser_language: false,
  vapid_public: "",
  created_at: "",
  updated_at: "",
  tags: [],
};

export function createPwaItemModel(data: Pwa) {
  return {
    row: {
      id: data.id,
      name: data.name,
      status: data.status,
    },
    option: {
      value: `${data.id}`,
      label: data.name,
    } as SelectOption,
  };
}

export type PwaItemModel = ReturnType<typeof createPwaItemModel>;

export const EMPTY_PWA_ITEM_MODEL = createPwaItemModel(EMPTY_PWA_ITEM);
