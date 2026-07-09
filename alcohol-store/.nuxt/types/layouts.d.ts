import type { ComputedRef, MaybeRef } from 'vue'
export type LayoutKey = "checkout" | "components-header" | "custom" | "default"
declare module 'nuxt/app' {
  interface PageMeta {
    layout?: MaybeRef<LayoutKey | false> | ComputedRef<LayoutKey | false>
  }
}