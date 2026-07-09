import { CheckoutInterfaceApi } from '@/entities/checkout/interface-api';
import { respondMockResult } from '@/app/api/respond-mock-result';
import {
  SelectPharmacyRequest,
  CheckoutState,
  MapPharmaciesResponse,
  ServerCheckoutDeliveryCoordinates,
  DeliveryTimeSlot,
  ServerCheckoutDeliveryInfo,
  InvoiceDto,
  InvoiceResponseDto,
  ServerCheckoutOrder,
  CheckoutPaymentMethod,
  RecommendedProductsRequest,
  CheckoutSendOrderResponseFn,
} from '@/entities/checkout/model';
import { fakeEmptyData } from '@/entities/checkout/fixtures/products';
import { checkoutPharmacies } from '@/entities/checkout/fixtures/pharmacies';
import {
  CheckoutDeliverOptions,
  deliverOptions,
} from '@/entities/checkout/fixtures/formSelectionOptions';
import { CartItemRequest, CartItemReplaceRequest } from '@/entities/cart';
import { fakeTimeSlots } from './fixtures/time-slots.ts';
import { invoice } from './fixtures/payments.ts';
import { order } from './fixtures/order.ts';
import { recommendedProducts } from './fixtures/recommendedProducts.ts';
import { ProductCardData } from '@/features/product/card';

export const fakeCheckoutApi: CheckoutInterfaceApi = {
  async getInitialState(): Promise<CheckoutState> {
    return respondMockResult(fakeEmptyData);
  },
  async getMapPharmacies(): Promise<MapPharmaciesResponse> {
    return respondMockResult(checkoutPharmacies);
  },
  async getDeliverOptions(): Promise<CheckoutDeliverOptions> {
    return respondMockResult(deliverOptions);
  },
  async selectPharmacy(data: SelectPharmacyRequest): Promise<void> {
    // eslint-disable-next-line
    console.log('data', data);
  },
  async unknownPharmacy(): Promise<void> {
    // eslint-disable-next-line
    console.log('unknownPharmacy');
  },
  async clearCart(): Promise<void> {
    // eslint-disable-next-line
    console.log('clearCart');
  },
  async recalculate(): Promise<void> {
    // eslint-disable-next-line
    console.log('clearCart');
  },
  async updateProduct(data: CartItemRequest): Promise<void> {
    // eslint-disable-next-line
    console.log('updateProduct', data);
  },
  async replaceItem(data: CartItemReplaceRequest): Promise<void> {
    // eslint-disable-next-line
    console.log('replaceItem', data);
  },
  async selectDelivery(): Promise<void> {
    // eslint-disable-next-line
    console.log('selectDelivery');
  },
  async getTimeSlots(
    data: ServerCheckoutDeliveryCoordinates,
  ): Promise<DeliveryTimeSlot[]> {
    // eslint-disable-next-line
    console.log('getTimeSlots', data);

    return respondMockResult(fakeTimeSlots);
  },
  async saveDeliveryInfo(data: ServerCheckoutDeliveryInfo): Promise<boolean> {
    // eslint-disable-next-line
    console.log('saveDeliveryInfo', data);
    return true;
  },
  async savePromoCoupon(promoCode): Promise<void> {
    // eslint-disable-next-line
    console.log('savePromoCoupon', promoCode);
  },
  async sendOrder(
    paymentMethod: CheckoutPaymentMethod,
  ): Promise<CheckoutSendOrderResponseFn> {
    // eslint-disable-next-line
    console.log('sendOrder', paymentMethod);

    return respondMockResult({
      data: null,
    });
  },
  async sendPayment(payload: InvoiceDto): Promise<InvoiceResponseDto | null> {
    // eslint-disable-next-line
    console.log('sendPayment', payload);

    return respondMockResult(invoice);
  },
  async getOrder(orderId: string): Promise<ServerCheckoutOrder | null> {
    // eslint-disable-next-line
    console.log('getOrder', orderId);

    return respondMockResult(order);
  },
  async spendBonuses(spendBonuses): Promise<void> {
    // eslint-disable-next-line
    console.log('spendBonuses', spendBonuses);
  },
  async getRecommendedProducts(
    data: RecommendedProductsRequest,
  ): Promise<ProductCardData[] | null> {
    // eslint-disable-next-line
    console.log('data', data);

    return respondMockResult(recommendedProducts);
  },
};
