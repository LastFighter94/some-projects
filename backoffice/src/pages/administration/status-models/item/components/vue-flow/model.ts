import { StatusActionDto } from '@/api/generated/oms';
import {
  ActionData,
} from '@/pages/administration/status-models/item/components/vue-flow/components/toolbar-entity-items/model.ts';

export enum FlowNodeType {
  input = 'input',
  default = 'default',
  output = 'output',

  // my
  status = 'status',
  condition = 'condition',
  action = 'action',
}

export interface FlowNode {
  id: string,
  type?: FlowNodeType,
  position: { x: number, y: number },
  data: FlowNodeData,
}

export interface FlowEdge {
  id: string,
  source: FlowNode['id'],
  target: FlowNode['id'],
}

export type BaseNodeProps = {
  isOpenedToolbar: boolean
}

export interface FlowNodeData {
  name: string
  id: string
  [key: string]: any
}

export interface EntityActions {
  [key: string]: Array<StatusActionDto & ActionData>
}

export interface ModelUi {
  nodes: Array<FlowNode>,
  edges: Array<FlowEdge>,
  entityActions: EntityActions
}
