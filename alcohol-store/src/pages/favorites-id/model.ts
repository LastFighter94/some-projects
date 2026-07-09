import SocialImagesVk from '~/assets/images/product/socials/vk.png';
import SocialImagesOk from '~/assets/images/product/socials/ok.png';
import SocialImagesViber from '~/assets/images/product/socials/viber.png';
import SocialImagesWhatsapp from '~/assets/images/product/socials/whatsapp.png';
import SocialImagesTelegram from '~/assets/images/product/socials/telegram.png';

export interface ISelectOptionsData {
  label: string;
  value: string;
}

interface ISocialImagesData {
  id: number;
  imageUrl: string;
}

interface IAutocompleteModalOffers {
  id: number;
  label: string;
}

export const selectOptions: ISelectOptionsData[] = [
  { label: 'Доступен по ссылке', value: '1' },
  { label: 'Недоступен для всех', value: '2' },
];

export const filterOptions: ISelectOptionsData[] = [
  { label: 'Сначала новые', value: '1' },
  { label: 'Сначала старые', value: '2' },
];

export const options: ISelectOptionsData[] = [
  { label: 'Новые', value: '1' },
  { label: 'Старые', value: '2' },
];

export const socialImages: ISocialImagesData[] = [
  { id: 0, imageUrl: SocialImagesVk },
  { id: 1, imageUrl: SocialImagesOk },
  { id: 2, imageUrl: SocialImagesViber },
  { id: 3, imageUrl: SocialImagesWhatsapp },
  { id: 4, imageUrl: SocialImagesTelegram },
];

export const autocompleteModalOffers: IAutocompleteModalOffers[] = [
  { id: 0, label: 'Для коктейлей' },
  { id: 0, label: ' Для дегустации' },
  { id: 0, label: 'Безалкогольные альтернативы' },
];
