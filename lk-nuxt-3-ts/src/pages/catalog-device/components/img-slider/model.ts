import { TagTypes } from '~/shared/ui/tag/model.ts';
import { SvgIcons } from '~/shared/ui/svg/model.ts';
import DeviceImgExample from '~/assets/images/device_example.png';

export type TagData = {
  color: TagTypes;
  text: string;
  icon?: keyof typeof SvgIcons;
};

export const testItems = [
  { url: DeviceImgExample, id: 1 },
  { url: DeviceImgExample, id: 2 },
  { url: DeviceImgExample, id: 3 },
  { url: DeviceImgExample, id: 4 },
  { url: DeviceImgExample, id: 5 },
  { url: DeviceImgExample, id: 6 },
  { url: DeviceImgExample, id: 7 },
  { url: DeviceImgExample, id: 8 },
  { url: DeviceImgExample, id: 9 },
  { url: DeviceImgExample, id: 10 },
  { url: DeviceImgExample, id: 11 },
  { url: DeviceImgExample, id: 12 },
];
