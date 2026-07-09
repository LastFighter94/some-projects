import { ComponentPublicInstance } from 'vue';

export interface CatalogTemplatePageInstance extends ComponentPublicInstance {
  fetchTableData: (isAfterDelete?: boolean) => Promise<void>;
}
