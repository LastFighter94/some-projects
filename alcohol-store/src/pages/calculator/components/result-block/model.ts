import { ref } from 'vue';
import SocialImagesVk from '~/assets/images/product/socials/vk.png';
import SocialImagesOk from '~/assets/images/product/socials/ok.png';
import SocialImagesViber from '~/assets/images/product/socials/viber.png';
import SocialImagesWhatsapp from '~/assets/images/product/socials/whatsapp.png';
import SocialImagesTelegram from '~/assets/images/product/socials/telegram.png';

interface IGroupsData {
  id: string;
  label: string;
  value: number;
  disabled: boolean;
}

interface ISocialImagesData {
  id: number;
  imageUrl: string;
}

export const groupsData = ref<IGroupsData[]>([
  { id: 'strong', label: 'Крепкие напитки', value: 40, disabled: false },
  { id: 'vodka', label: 'Водка', value: 70, disabled: true },
  { id: 'tequila', label: 'Текила', value: 20, disabled: true },
  { id: 'sparkling', label: 'Игристое вино', value: 40, disabled: false },
  { id: 'champagne', label: 'Шампанское', value: 20, disabled: true },
  { id: 'soft', label: 'Безалкогольные напитки', value: 40, disabled: false },
  { id: 'juice', label: 'Сок', value: 40, disabled: true },
]);

export const socialImagesData: ISocialImagesData[] = [
  { id: 0, imageUrl: SocialImagesVk },
  { id: 1, imageUrl: SocialImagesOk },
  { id: 2, imageUrl: SocialImagesViber },
  { id: 3, imageUrl: SocialImagesWhatsapp },
  { id: 4, imageUrl: SocialImagesTelegram },
];
