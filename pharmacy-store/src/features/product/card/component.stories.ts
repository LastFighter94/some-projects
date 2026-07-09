import type { Meta, StoryObj } from '@storybook/vue3';
import ProductCard from './component.vue';
import {
  ProductCardData,
  ProductCardDeliveryType,
  ProductCardType,
} from './model';
import { THEME } from '@/shared/lib/theme';

/**
 * import { ProductCard } from '@/features/product/card';
 */

const defaultData: ProductCardData = {
  id: '1',
  chips: [],
  title: 'Но-шпа Дуо таблетки 40 мг+500 мг 12 шт',
  description: [
    { name: 'Производитель', value: 'Dr. Reddy_s Laboratories' },
    { name: 'Страна производства', value: 'Индия' },
    { name: 'Действующее вещество (МНН)', value: 'Ибупрофен' },
  ],
  price: {
    value: 432,
    discount: {
      byNum: 273,
      byPercent: 10,
    },
  },
  purchaseProps: {
    bonus: 31,
    isQuickPurchaseAllowed: true,
  },
  isDesktop: true,
};

export default {
  title: 'Features / Product / Card',
  component: ProductCard,
  tags: ['autodocs'],
  argTypes: {
    type: { control: 'select', options: Object.values(ProductCardType) },
  },
  args: {
    type: ProductCardType.ROW,
    data: defaultData,
  },
} satisfies Meta<typeof ProductCard>;
type Story = StoryObj<typeof ProductCard>;

export const Default: Story = {
  args: {},
};
export const Theme: Story = {
  args: {
    data: {
      ...defaultData,
      themeProps:
        import.meta.env.VITE_THEME === 'gz'
          ? {
              [THEME.GZ]: {
                deliveryType: ProductCardDeliveryType.PICKUP,
                cheapestPrice: 310,
              },
            }
          : null,
    } satisfies ProductCardData,
  },
};

export const TileOnlyGZTheme: Story =
  import.meta.env.VITE_THEME === 'gz'
    ? {
        render: (args) => ({
          components: { ProductCard },
          setup() {
            const themeProps =
              import.meta.env.VITE_THEME === 'gz'
                ? {
                    [THEME.GZ]: {
                      deliveryType: ProductCardDeliveryType.PICKUP,
                      cheapestPrice: 310,
                    },
                  }
                : null;

            return {
              defaultArgs: args,
              themeGz: {
                type: args.type,
                data: {
                  ...args.data,
                  themeProps: themeProps
                    ? { [THEME.GZ]: themeProps[THEME.GZ] }
                    : null,
                },
              },
              noDiscount: {
                type: args.type,
                data: {
                  ...args.data,
                  price: {
                    value: 432,
                    discount: {
                      byNum: 0,
                      byPercent: 0,
                    },
                  },
                },
              },
            };
          },
          template: `<div style="display: flex; gap: 20px;">
      <ProductCard v-bind="defaultArgs" />
      <ProductCard v-bind="themeGz" />
      <ProductCard v-bind="noDiscount" />
    </div>`,
        }),
        args: {
          type: ProductCardType.TILE,
        },
      }
    : {};
