import type { ComputedRef, MaybeRef } from 'vue'
export type LayoutKey = "catalog" | "components-catalog-desktop-header-component" | "components-catalog-desktop-header" | "components-catalog-desktop-menu-component" | "components-catalog-desktop-menu" | "components-catalog-desktop-menu-menu-item-component" | "components-catalog-desktop-menu-menu-item" | "components-catalog-desktop-menu-model" | "components-catalog-mobile-header-component" | "components-catalog-mobile-header" | "components-catalog-mobile-menu-component" | "components-catalog-mobile-menu" | "components-catalog-mobile-menu-menu-item-component" | "components-catalog-mobile-menu-menu-item" | "components-catalog-mobile-menu-model" | "components-catalog-model" | "components-header" | "components-log-out-modal-component" | "components-log-out-modal" | "components-log-out-modal-logout-modal-content-component" | "components-log-out-modal-logout-modal-content" | "default" | "print"
declare module 'nuxt/app' {
  interface PageMeta {
    layout?: MaybeRef<LayoutKey | false> | ComputedRef<LayoutKey | false>
  }
}