import holidaysTwo from '~/assets/images/main/birthday.webp';
import holidaysThree from '~/assets/images/main/wedding-thumb.webp';
import holidaysFour from '~/assets/images/main/new-year.webp';
import { routerName } from '~/router';

interface IHolidaysBlockData {
  id: number | undefined;
  imageUrl: string;
  text: string;
  link: string;
}

export const holidaysBlockData: IHolidaysBlockData[] = [
  {
    id: 0,
    imageUrl: holidaysTwo,
    text: 'День рождения',
    link: routerName.BIRTHDAY,
  },
  {
    id: 1,
    imageUrl: holidaysThree,
    text: 'Свадьба',
    link: routerName.WEDDING,
  },
  {
    id: 2,
    imageUrl: holidaysFour,
    text: 'Новый год',
    link: routerName.NEW_YEAR,
  },
];
