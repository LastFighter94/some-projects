export type ImgFormat = 'jpg' | 'png' | 'svg';
export type DocFormat = 'doc' | 'pdf' | 'xls';
export type FileType = 'img' | 'doc';

export interface ButtonFilesAddProps {
  fileType: FileType;
  allowedFormats: DocFormat[] | ImgFormat[];
  multiple?: number;
}
