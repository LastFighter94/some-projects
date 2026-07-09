import type { Meta, StoryFn } from '@storybook/vue3';
import UiStepsSection from './component.vue';
import PartnerStep1 from '~/assets/images/partners/step-1.jpg';
import PartnerStep2 from '~/assets/images/partners/step-2.jpg';
import PartnerStep3 from '~/assets/images/partners/step-3.jpg';
import Step1 from '~/assets/images/corporate-clients/step-1.png';
import Step2 from '~/assets/images/corporate-clients/step-2.png';
import Step3 from '~/assets/images/corporate-clients/step-3.png';
import { StepLabelColors } from '~/shared/ui/steps-section/model.ts';

export default {
  title: 'Shared / Ui / Steps Section',
  component: UiStepsSection,
  tags: ['autodocs'],
} satisfies Meta<typeof UiStepsSection>;

const Template: StoryFn<typeof UiStepsSection> = (args) => ({
  components: { UiStepsSection },
  setup() {
    return { args };
  },
  template: `
    <UiStepsSection v-bind="args" />`,
});

export const WithLabelAmethystPurple = Template.bind({});
WithLabelAmethystPurple.args = {
  list: [
    {
      number: 1,
      img: PartnerStep1,
      title: 'Оставьте заявку',
      text: 'Заполните форму на сайте — это займёт не больше 5 минут',
    },
    {
      number: 2,
      img: PartnerStep2,
      title: 'Заключите договор',
      text: 'Закрепим наше партнёрство официально, чтобы сразу начать работу',
    },
    {
      number: 3,
      img: PartnerStep3,
      title: 'Продавайте и получайте прибыль',
      text: 'Ваши товары увидят тысячи покупателей, а мы обеспечим стабильный поток заказов',
    },
  ],
  labelVariant: StepLabelColors.AmethystPurple,
};

export const WithLabelSoftAmethyst = Template.bind({});
WithLabelSoftAmethyst.args = {
  list: [
    {
      number: 1,
      img: Step1,
      title: 'Добавьте товары в корзину',
      text: 'Более 50 000 позиций на все случаи жизни',
    },
    {
      number: 2,
      img: Step2,
      title: 'Выберите пункт «Купить как юр. лицо»',
      text: 'Укажите свои данные и оплатите заказ',
    },
    {
      number: 3,
      img: Step3,
      title: 'Ожидайте получение',
      text: 'Менеджер свяжется с вами, уточнить детали',
    },
  ],
  labelVariant: StepLabelColors.SoftAmethyst,
};
