import type { Meta, StoryObj } from '@storybook/vue3';
import ProductTag from './component.vue';
import { ProductTagType } from './model.ts';
import { UiIcon, IconName } from '@/shared/ui/icon';

/**
 * import { ProductTag } from '@/features/product/tag';
 */
export default {
  title: 'Features / Product / Tag',
  component: ProductTag,
  tags: ['autodocs'],
  argTypes: {
    type: { control: 'select', options: Object.values(ProductTagType) },
  },
  args: {
    data: {
      name: 'Медицинские диагностические тесты',
      url: '/',
    },
    type: ProductTagType.DEFAULT,
  },
} satisfies Meta<typeof ProductTag>;
type Story = StoryObj<typeof ProductTag>;

export const Default: Story = {
  args: {},
};
export const Filter: Story = {
  args: {
    type: ProductTagType.FILTER,
  },
};
export const Btn: Story = {
  render: () => ({
    components: { ProductTag, UiIcon },
    setup() {
      return {
        IconName,
      };
    },
    template: `
      <ProductTag is-btn style="gap: 4px; padding: 6px 12px 6px 8px;">
        <UiIcon :name="IconName.PLUS" width="24" height="24" />
        <span>{{ $t('tag.showAll') }}</span>
      </ProductTag>`,
  }),
};
