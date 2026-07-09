import { ProductImageSizes } from './constants';
import { VideoLinkDto } from './video.ts';
import { ImageFormatFromServer } from '@/app/api';

export interface FileFromServer {
  name?: string;
  links?: {
    [key in ProductImageSizes | ImageFormatFromServer]?: string;
  };
}
export type FileDto = FileFromServer;

export interface MediaDto {
  mainImage?: FileDto;
  additionalContent?: Array<FileDto>;
  videoLinks?: Array<VideoLinkDto>;
  instructions?: Array<FileDto>;
  certificates?: Array<FileDto>;
}
