import image from '~/assets/images/product/image.png';
import image1 from '~/assets/images/product/img1.png';
import image2 from '~/assets/images/product/img2.png';
import image3 from '~/assets/images/product/img3.png';
import image4 from '~/assets/images/product/img4.png';
import SocialImagesOk from '~/assets/images/product/socials/ok.png';
import SocialImagesVk from '~/assets/images/product/socials/vk.png';
import SocialImagesTBank from '~/assets/images/product/socials/t-bank.png';
import SocialImagesCheckmark from '~/assets/images/product/socials/checkmark.png';
import SocialImagesYandex from '~/assets/images/product/socials/yandex.png';

interface IScoresData {
  id: number;
  label: string;
}

// interface iInfosData {
//   id: number;
//   label: string;
//   value: string;
//   copyable?: boolean;
// }

interface IImagesData {
  id: number;
  imageUrl: string;
}

export const scoresData: IScoresData[] = [
  { id: 0, label: 'VIVINO 4.2' },
  { id: 1, label: 'WS 94' },
  { id: 2, label: 'JS 94' },
  { id: 3, label: 'RP 94' },
];

export const dataGalleryData: IImagesData[] = [
  { id: 0, imageUrl: image },
  { id: 1, imageUrl: image1 },
  { id: 2, imageUrl: image2 },
  { id: 3, imageUrl: image3 },
  { id: 4, imageUrl: image4 },
];

export const socialImagesData: IImagesData[] = [
  { id: 0, imageUrl: SocialImagesOk },
  { id: 1, imageUrl: SocialImagesVk },
  { id: 2, imageUrl: SocialImagesTBank },
  { id: 3, imageUrl: SocialImagesCheckmark },
  { id: 4, imageUrl: SocialImagesYandex },
];
