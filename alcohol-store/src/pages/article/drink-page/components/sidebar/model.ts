import SaidBarImage from '~/assets/images/subdivision.png';
import ok from '~/assets/images/ok.png';
import tg from '~/assets/images/tg.png';
import vk from '~/assets/images/vk.png';
import shareLink from '~/assets/images/share-link.png';

interface ISidebarImagesData {
  id: number;
  imageUrl: string;
}

interface ISidebarCardData {
  id: number;
  imageUrl: string;
  title: string;
  text: string;
}

export const sideBarImagesData: ISidebarImagesData[] = [
  { id: 0, imageUrl: ok },
  { id: 1, imageUrl: tg },
  { id: 2, imageUrl: vk },
  { id: 3, imageUrl: shareLink },
];

export const sidebarCardData: ISidebarCardData[] = [
  {
    id: 0,
    imageUrl: SaidBarImage,
    title: 'Белый русский',
    text: 'Шорт дринк • Сладкий',
  },
  {
    id: 1,
    imageUrl: SaidBarImage,
    title: 'Мохито Сангрия',
    text: 'Шорт дринк • Фруктовый',
  },
  {
    id: 2,
    imageUrl: SaidBarImage,
    title: 'Лонг Айленд Айс Ти',
    text: 'Лонг дринк • Сладкий',
  },
];
