export type ChecklistState = 'draft' | 'active' | 'archive';
export type GateNumber = '1' | '2' | '3' | '4' | '5' | '6';

export interface Checklist {
  id: number;
  gate: string;
  state: string;
  name: string;
  description: string;
  created_at: string;
  updated_at: string;
}

export interface CheckpointBody {
  name: string;
  description: string;
}
export interface Checkpoint extends CheckpointBody {
  id: number;
  created_at: string;
  updated_at: string;
}
