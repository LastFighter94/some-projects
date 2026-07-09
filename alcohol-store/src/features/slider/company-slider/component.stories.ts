import type { Meta, StoryFn } from '@storybook/vue3';
import CompanySlider from './component.vue';
import RetailStoreSeventhContinent from '~/assets/images/partners/retail-stores/seventh-continent.png';
import RetailStoreDiksi from '~/assets/images/partners/retail-stores/diksi.png';
import RetailStoreOkey from '~/assets/images/partners/retail-stores/okey.png';
import RetailStoreBilla from '~/assets/images/partners/retail-stores/billa.png';
import RetailStoreMetro from '~/assets/images/partners/retail-stores/metro.png';
import type { CompanySliderData } from '~/features/slider/company-slider/model.ts';

export default {
  title: 'Features / Static Pages / Company Slider',
  component: CompanySlider,
  tags: ['autodocs'],
} satisfies Meta<typeof CompanySlider>;

const Template: StoryFn<typeof CompanySlider> = (args) => ({
  components: { CompanySlider },
  setup() {
    return { args };
  },
  template: `
    <CompanySlider v-bind="args" />`,
});

const retailStoreSlides: CompanySliderData[] = [
  {
    img: RetailStoreSeventhContinent,
    title: 'Сеть супермаркетов «Седьмой континент»',
  },
  {
    img: RetailStoreDiksi,
    title: 'Дикси',
  },
  {
    img: RetailStoreOkey,
    title: 'Сеть супермаркетов «О’Кей»',
  },
  {
    img: RetailStoreBilla,
    title: 'Сеть супермаркетов «BILLA»',
  },
  {
    img: RetailStoreMetro,
    title: 'Metro Cash&Carry',
  },
];

export const Default = Template.bind({});
Default.args = {
  id: 1,
  slides: [...retailStoreSlides, ...retailStoreSlides],
};
