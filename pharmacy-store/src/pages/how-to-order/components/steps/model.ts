import ImageStep1 from '@/public/how-to-order/366/order-steps/step-1.jpg';
import ImageStep2 from '@/public/how-to-order/366/order-steps/step-2.jpg';
import ImageStep3 from '@/public/how-to-order/366/order-steps/step-3.jpg';
import ImageStep4 from '@/public/how-to-order/366/order-steps/step-4.jpg';
import ImageStep5 from '@/public/how-to-order/366/order-steps/step-5.jpg';
import ImageStep6 from '@/public/how-to-order/366/order-steps/step-6.jpg';
import ImageStep7 from '@/public/how-to-order/366/order-steps/step-7.jpg';
import ImageStep8 from '@/public/how-to-order/366/order-steps/step-8.jpg';

import GzImageStep1 from '@/public/how-to-order/gz/order-steps/step-1.jpg';
import GzImageStep2 from '@/public/how-to-order/gz/order-steps/step-2.jpg';
import GzImageStep3First from '@/public/how-to-order/gz/order-steps/step-3-1.png';
import GzImageStep3Second from '@/public/how-to-order/gz/order-steps/step-3-2.png';
import GzImageStep4 from '@/public/how-to-order/gz/order-steps/step-4.jpg';
import GzImageStep5 from '@/public/how-to-order/gz/order-steps/step-5.jpg';
import GzImageStep6 from '@/public/how-to-order/gz/order-steps/step-6.jpg';

export interface OrderStep {
  id: string;
  image?: string;
  description?: string;
  details?: OrderStepDetails[];
}

interface OrderStepDetails {
  id: string;
  text: string;
  image: string;
}

export const orderInstructionSteps: OrderStep[] = [
  {
    id: '1',
    image: ImageStep1,
    description: '1. Откройте сайт 366.ru',
  },
  {
    id: '2',
    image: ImageStep2,
    description:
      '2. Выберите необходимые товары через форму поиска или в каталоге',
  },
  {
    id: '3',
    image: ImageStep3,
    description: '3. Положите товары в корзину',
  },
  {
    id: '4',
    image: ImageStep4,
    description:
      '4. Перейдите на страницу «Корзина», проверьте свой выбор и регион и нажмите «Оформить заказ»',
  },
  {
    id: '5',
    image: ImageStep5,
    description: '5. Заполните поля формы',
  },
  {
    id: '6',
    image: ImageStep6,
    description:
      '6. Выберите аптеку, куда будет доставлен заказ на карте или воспользуйтесь поиском по адресу.',
  },
  {
    id: '7',
    image: ImageStep7,
    description: '7. Нажмите кнопку «Подтвердить заказ»',
  },
  {
    id: '8',
    image: ImageStep8,
    description:
      '8. Ваш заказ оформлен! Теперь дождитесь SMS-уведомления о готовности заказа к выдаче и заберите его в выбранной аптеке.',
  },
];

export const orderInstructionStepsGz: OrderStep[] = [
  {
    id: '1',
    image: GzImageStep1,
    description: '1. Добавьте товары в корзину.',
  },
  {
    id: '2',
    image: GzImageStep2,
    description:
      '2. Перейдите на страницу «Корзина» и нажмите «Оформить заказ».',
  },
  {
    id: '3',
    description: '3. Выберите удобный для вас способ забрать товар.',
    details: [
      {
        id: '1',
        text: 'Если лекарство есть в наличии в ближайшей аптеке — забронируйте и заберите его через 15 минут.',
        image: GzImageStep3First,
      },
      {
        id: '2',
        text: 'Если нужного лекарства нет поблизости или не все лекарства есть в наличии в одной аптеке — сделайте интернет-заказ, и мы доставим его в ближайшую аптеку.',
        image: GzImageStep3Second,
      },
    ],
  },
  {
    id: '4',
    image: GzImageStep4,
    description: '4. Выберите аптеку рядом с Вами.',
  },
  {
    id: '5',
    image: GzImageStep5,
    description: '5. Дождитесь SMS-подтверждения.',
  },
  {
    id: '6',
    image: GzImageStep6,
    description: '6. Заберите товары в выбранной аптеке.',
  },
];
