import Delta from 'quill-delta';

export enum FormEditorEvents {
  updateValue = 'update:value',
  updateActiveMode = 'update:activeMode',
}

export enum modeValues {
  zoom = 'zoom',
  html = 'html'
}

export type FormEditorValue = string | Delta | undefined | null;
