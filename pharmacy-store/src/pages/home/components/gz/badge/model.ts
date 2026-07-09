import { IconName } from '@/shared/ui/icon';

export interface Badges {
  id: number;
  icon: IconName;
  title: string;
  text: string;
  link?: string;
}

export const badgesMockData: Badges[] = [
  {
    id: 0,
    icon: IconName.BOX,
    title: 'Быстрая сборка заказа',
    text: 'Получите заказ уже через 15 минут в выбранной аптеке.',
  },
  {
    id: 1,
    icon: IconName.COURIER,
    title: 'Удобная доставка',
    text: 'Доставим заказ экспресс в любое время днем и ночью.',
  },
  {
    id: 2,
    icon: IconName.LIKE,
    title: 'Бонусы за каждый заказ',
    text: 'Экономьте до 90%',
    link: 'программой лояльности Горздрав.',
  },
  {
    id: 3,
    icon: IconName.LOCATION_GREY,
    title: 'Аптеки у вашего дома',
    text: 'Более 1000 аптек доступны для самовывоза.',
  },
];
