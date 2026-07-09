import BottleAndCupImage from '~/assets/images/about-us/benefits/bottle-and-cup.png';
import CirclePercentageImage from '~/assets/images/about-us/benefits/circle-percentage.png';
import WallWatchesImage from '~/assets/images/about-us/benefits/wall-watches.png';
import SingleBottleImage from '~/assets/images/about-us/benefits/single-bottle.png';

interface IAboutUsBenefitsData {
  id: number | undefined;
  imageUrl: string;
  title: string;
  text: string;
}

export const aboutUsBenefitsData: IAboutUsBenefitsData[] = [
  {
    id: 0,
    imageUrl: BottleAndCupImage,
    title: 'Широкий ассортимент',
    text: 'Более 50 000 наименований товаров',
  },
  {
    id: 1,
    imageUrl: CirclePercentageImage,
    title: 'Накопительные скидки',
    text: '«Клубная программа»для постоянных клиентов',
  },
  {
    id: 2,
    imageUrl: WallWatchesImage,
    title: 'Работаем без выходных',
    text: 'Принимаем и формируем заказы 7 дней в неделю',
  },
  {
    id: 3,
    imageUrl: SingleBottleImage,
    title: 'Качественная продукция',
    text: 'Каждый товар регистрируется в системе ЕГАИС',
  },
];
