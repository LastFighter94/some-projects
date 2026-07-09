import type { Meta, StoryObj } from '@storybook/vue3';
import ProductTagList from './component.vue';
import { ProductTagType } from '@/features/product/tag';

/**
 * import { ProductTag } from '@/features/product/tag';
 */
export default {
  title: 'Features / Product / Tag List',
  component: ProductTagList,
  tags: ['autodocs'],
  argTypes: {
    type: { control: 'select', options: Object.values(ProductTagType) },
  },
  args: {
    list: [
      { name: 'Для желудка', url: '/' },
      { name: 'Для нервной системы', url: '/' },
      { name: 'Для сердца', url: '/' },
      { name: 'Для сердца', url: '/' },
      { name: 'Для сердца', url: '/' },
      { name: 'Для сердца', url: '/' },
      { name: 'Для сердца', url: '/' },
      { name: 'Для сердца', url: '/' },
      { name: 'Для нервной системы', url: '/' },
      { name: 'Для сердца', url: '/' },
    ],
    limit: 5,
    type: ProductTagType.DEFAULT,
  },
} satisfies Meta<typeof ProductTagList>;
type Story = StoryObj<typeof ProductTagList>;

export const Default: Story = {
  args: {},
};
export const Filter: Story = {
  args: {
    list: [
      { name: 'Иммунитет', url: '/' },
      { name: 'Грипп и простуда', url: '/' },
      { name: 'Противовоспалительные и обезболивающие средства', url: '/' },
      { name: 'Дыхательная система', url: '/' },
      { name: 'Медицинские диагностические приборы', url: '/' },
      { name: 'Медицинские расходные материалы', url: '/' },
      { name: 'Контактные линзы', url: '/' },
    ],
    type: ProductTagType.FILTER,
  },
};
