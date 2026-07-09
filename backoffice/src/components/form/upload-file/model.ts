import { MultimediaFormatted, MultimediaUploadResult } from '@/composables/multimedia/model.ts';

export enum FormUploadFileEvents {
  updateValue = 'update:value',
  selectFiles = 'select-files',
  selectFromLibrary = 'select-from-library',
}

export enum FormUploadFileViews {
  primary = 'primary',
  secondary = 'secondary',
}

export interface ChooseFromLibraryParams {
  files: Array<MultimediaUploadResult>
  group: string
}

export interface FileTypeWithName {
  name?: string
  links?: MultimediaFormatted
}

export type FileType = File | MultimediaFormatted | FileTypeWithName | {
  name: string
}
