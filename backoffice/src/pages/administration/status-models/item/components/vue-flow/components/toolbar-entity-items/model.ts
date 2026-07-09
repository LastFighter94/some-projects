import { ActionTopicEnum } from '@/api/generated/oms';

export interface Status {
  id: string
  name: string
}

export interface ActionData {
  timer?: number | null,
  notifyTemplateCode?: string,
  cancelReasonCode?: string
  topic?: ActionTopicEnum
}

export enum ToolbarEntityEvents {
  updateVisible = 'update:visible'
}
