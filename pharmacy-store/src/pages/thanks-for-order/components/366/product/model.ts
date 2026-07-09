import ProductImageTwo from '@/public/checkout/products/product-image-2.png';
import ProductImageThree from '@/public/checkout/products/product-image-3.png';
import { OrderProduct } from '@/pages/thanks-for-order/components/model';

export const remainingProducts: OrderProduct[] = [
  {
    id: '1',
    name: 'Нурофен экспресс капс 200мг №24',
    company: 'ЮНИФАРМ',
    image: ProductImageTwo,
    price: 500,
    totalAmount: 1500,
    count: 3,
  },
  {
    id: '2',
    name: 'Аспирин С таблетки шипучие N10 Байер',
    company: 'ЮНИФАРМ',
    image: ProductImageThree,
    price: 500,
    totalAmount: 1500,
    count: 3,
  },
];
