import { Additional, FileDto } from '@/api/generated/product';

export enum FormFileListEvents {
  updateValue = 'update:value',
  selectFiles = 'select-files',
  selectFromLibrary = 'select-from-library',
}

export interface FileListPreviewItem {
  name: string
  index: number
  type: string
  preview: string | undefined
  isLoading: boolean
  params: {
    hideSort: boolean,
    gridTemplate: string,
  },
}

export type FileListItem = File | Additional | FileDto
