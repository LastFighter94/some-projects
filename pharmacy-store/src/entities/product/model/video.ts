import { VideoLinkDtoSourceEnum } from './constants';

export interface VideoLinkDto {
  source?: VideoLinkDtoSourceEnum;
  link?: string;
}
