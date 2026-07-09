import { VideoLinkDtoSourceEnum } from '~/entities/product/model/constants/constants';

export interface VideoLinkDto {
  source?: VideoLinkDtoSourceEnum;
  link?: string;
}
