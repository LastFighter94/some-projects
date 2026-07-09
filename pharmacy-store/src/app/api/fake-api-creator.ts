import { fakeCheckoutApi } from '@/entities/checkout/fake-api.ts';
import { FakeApiEntities } from '@/app/api/model.ts';
import { CheckoutInterfaceApi } from '@/entities/checkout';
import { UserInterfaceApi } from '@/entities/user/model';
import { fakeUserApi } from '@/entities/user/fake-api.ts';

export function createFakeApi(): FakeApiEntities {
  const checkoutApi: CheckoutInterfaceApi = { ...fakeCheckoutApi };
  const userApi: UserInterfaceApi = { ...fakeUserApi };

  return {
    checkoutApi,
    userApi,
  };
}
