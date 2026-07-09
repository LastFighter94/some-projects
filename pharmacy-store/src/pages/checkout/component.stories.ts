import type { Meta, StoryObj } from '@storybook/vue3';
import { provide } from 'vue';
import forEach from 'lodash/forEach';
import CheckoutPage from './index.vue';
import {
  fakeEmptyData,
  fakeDataWith2products,
  fakeDataWith3products,
  fakeDataWithPaymentTypeCashAndCard,
  fakeDataWithPaymentTypeCard,
  fakeDataWithPaymentTypeCash,
  fakeDataWithPaymentTypeCardWhenDeliver,
  fakeDataWithLabels,
  fakeDataWithoutLabels,
  fakeDataWithRecipeRequired,
  fakeDataWithSelectedPharmacy,
  fakeDataWithSavedAddresses,
} from '@/entities/checkout/fixtures/products';
import { respondMockResult } from '@/app/api/respond-mock-result';
import { createFakeApi } from '@/app/api/fake-api-creator.ts';
import { FakeApiEntities } from '@/app/api';
import { fakeNoUser } from '@/entities/user/fixtures/user.ts';
import { useLocalStorage } from '@/shared/lib/browser';
import { KEY_OF_ACCESS_TOKEN, KEY_OF_REFRESH_TOKEN } from '@/shared/config';

export default {
  title: 'Pages / Checkout',
  tags: ['autodocs'],
  component: CheckoutPage,
} satisfies Meta<typeof CheckoutPage>;
type Story = StoryObj<typeof CheckoutPage>;

function createStory(
  args: Record<string, any>,
  provideApiFn?: () => FakeApiEntities,
) {
  return {
    render: () => ({
      setup() {
        const access = useLocalStorage<string>(KEY_OF_ACCESS_TOKEN, '');
        const refresh = useLocalStorage<string>(KEY_OF_REFRESH_TOKEN, '');

        access.set('storybook-access-token');
        refresh.set('storybook-refresh-token');

        let fakeApis = createFakeApi();

        if (typeof provideApiFn === 'function') {
          fakeApis = {
            ...fakeApis,
            ...provideApiFn(),
          };
        }

        forEach(fakeApis, (value, key) => {
          provide(key, value);
        });

        return { args };
      },
      components: { CheckoutPage },
      template: '<CheckoutPage />',
    }),
  };
}

export const EmptyProducts: Story = createStory({}, () => {
  const fakeApi = createFakeApi();

  fakeApi.checkoutApi.getInitialState = () => respondMockResult(fakeEmptyData);

  return fakeApi;
});

export const TwoProducts: Story = createStory({}, () => {
  const fakeApi = createFakeApi();

  fakeApi.checkoutApi.getInitialState = () =>
    respondMockResult(fakeDataWith2products);

  return fakeApi;
});

export const ThreeProducts: Story = createStory({}, () => {
  const fakeApi = createFakeApi();

  fakeApi.checkoutApi.getInitialState = () =>
    respondMockResult(fakeDataWith3products);

  return fakeApi;
});

export const WithPaymentTypeCashAndCard: Story = createStory({}, () => {
  const fakeApi = createFakeApi();

  fakeApi.checkoutApi.getInitialState = () =>
    respondMockResult(fakeDataWithPaymentTypeCashAndCard);

  return fakeApi;
});

export const WithPaymentTypeCard: Story = createStory({}, () => {
  const fakeApi = createFakeApi();

  fakeApi.checkoutApi.getInitialState = () =>
    respondMockResult(fakeDataWithPaymentTypeCard);

  return fakeApi;
});

export const WithPaymentTypeCash: Story = createStory({}, () => {
  const fakeApi = createFakeApi();

  fakeApi.checkoutApi.getInitialState = () =>
    respondMockResult(fakeDataWithPaymentTypeCash);

  return fakeApi;
});

export const WithPaymentTypeCardWhenDeliver: Story = createStory({}, () => {
  const fakeApi = createFakeApi();

  fakeApi.checkoutApi.getInitialState = () =>
    respondMockResult(fakeDataWithPaymentTypeCardWhenDeliver);

  return fakeApi;
});

export const UserNotAuthorized: Story = createStory({}, () => {
  const fakeApi = createFakeApi();

  fakeApi.checkoutApi.getInitialState = () =>
    respondMockResult(fakeDataWithPaymentTypeCardWhenDeliver);

  fakeApi.userApi.getUser = () => respondMockResult(fakeNoUser);

  return fakeApi;
});

export const WithLabels: Story = createStory({}, () => {
  const fakeApi = createFakeApi();

  fakeApi.checkoutApi.getInitialState = () =>
    respondMockResult(fakeDataWithLabels);

  return fakeApi;
});

export const WithoutLabels: Story = createStory({}, () => {
  const fakeApi = createFakeApi();

  fakeApi.checkoutApi.getInitialState = () =>
    respondMockResult(fakeDataWithoutLabels);

  return fakeApi;
});

export const WithRecipeRequired: Story = createStory({}, () => {
  const fakeApi = createFakeApi();

  fakeApi.checkoutApi.getInitialState = () =>
    respondMockResult(fakeDataWithRecipeRequired);

  return fakeApi;
});

export const WhenProductsBlockMoreThanOne: Story = createStory({}, () => {
  const fakeApi = createFakeApi();

  fakeApi.checkoutApi.getInitialState = () =>
    respondMockResult(fakeDataWithSelectedPharmacy);

  return fakeApi;
});

export const WithSavedAddresses: Story = createStory({}, () => {
  const fakeApi = createFakeApi();

  fakeApi.checkoutApi.getInitialState = () =>
    respondMockResult(fakeDataWithSavedAddresses);

  return fakeApi;
});
