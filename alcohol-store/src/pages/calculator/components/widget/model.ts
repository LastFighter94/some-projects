import { type Product, products } from '~/features/model';

interface IRecommendedSliderData {
  id: number;
  title: string;
  recommendedCapacity: string;
  capacity: string;
  countBottles: string;
  count: string;
  budget: string;
  priceFrom: string;
  priceTo: string;
  products: Product[];
}

export const recommendedSliderData: IRecommendedSliderData[] = [
  {
    id: 0,
    title: 'Водка',
    recommendedCapacity: 'Рекомендуемый объем',
    capacity: '1 л',
    countBottles: 'Количество бутылок',
    count: '2',
    budget: 'Бюджет',
    priceFrom: '148',
    priceTo: '17 741',
    products,
  },
  {
    id: 1,
    title: 'Текила',
    recommendedCapacity: 'Рекомендуемый объем',
    capacity: '0.7 л',
    countBottles: 'Количество бутылок',
    count: '1',
    budget: 'Бюджет',
    priceFrom: '900',
    priceTo: '12 500',
    products,
  },
  {
    id: 2,
    title: 'Шампанское',
    recommendedCapacity: 'Рекомендуемый объем',
    capacity: '0.7 л',
    countBottles: 'Количество бутылок',
    count: '1',
    budget: 'Бюджет',
    priceFrom: '900',
    priceTo: '12 500',
    products,
  },
  {
    id: 3,
    title: 'Сок',
    recommendedCapacity: 'Рекомендуемый объем',
    capacity: '0.7 л',
    countBottles: 'Количество бутылок',
    count: '1',
    budget: 'Бюджет',
    priceFrom: '900',
    priceTo: '12 500',
    products,
  },
];
