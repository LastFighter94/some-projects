// @ts-ignore

import { RouteLocationRaw } from 'vue-router';
import Marafon from '@/public/lectory/marafon.png';
import Stress from '@/public/lectory/stress.png';
import Bold from '@/public/lectory/bold.png';

export interface ISwiperItem {
  image: string;
  link: string;
  title: string;
}

export const sliderItems = (): ISwiperItem[] => {
  return [
    {
      image: Marafon,
      link: 'https://vk.com/video-7930592_456239300',
      title: 'Подготовка к марафону',
    },
    {
      image: Stress,
      link: 'https://vkvideo.ru/video-7930592_456239276',
      title: 'Стресс',
    },
    {
      image: Bold,
      link: 'https://vkvideo.ru/video-7930592_456239278',
      title: 'Ожирение',
    },
  ];
};
