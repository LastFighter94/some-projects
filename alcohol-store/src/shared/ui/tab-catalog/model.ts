export const TAB_CATALOG_VARIANTS = [
  'product-tab',
  'catalog-tab',
  'with-count',
] as const;

export type TabCatalogType = (typeof TAB_CATALOG_VARIANTS)[number];

export interface TabCatalogProps {
  text?: string;
  count?: number;
  selected?: boolean;
  disabled?: boolean;
  variant?: TabCatalogType;
}

export const TAB_CATALOG_DEFAULTS = {
  selected: false,
  disabled: false,
  variant: 'product-tab' as TabCatalogType,
};

export type TabCatalogEmits = {
  (event: 'update:selected', value: boolean): void;
};
