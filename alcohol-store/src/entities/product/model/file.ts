import { ProductImageSizes } from '~/entities/product/model/constants/constants';
import { type VideoLinkDto } from '~/entities/product/model/video';
import { ImageFormatFromServer } from '~/app/api/model';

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
