import { RouterNames } from '@/router/model.ts';

export interface BreadcrumbItem {
  label: string
  linkName?: RouterNames
}
