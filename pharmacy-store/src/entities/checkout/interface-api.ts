import {
  MapPharmaciesRequest,
  SelectPharmacyRequest,
  CheckoutState,
  MapPharmaciesResponse,
  DeliveryTimeSlot,
  ServerCheckoutDeliveryCoordinates,
  ServerCheckoutDeliveryInfo,
  InvoiceDto,
  InvoiceResponseDto,
  ServerCheckoutOrder,
  CheckoutPaymentMethod,
  RecommendedProductsRequest,
  CheckoutSendOrderResponseFn,
} from '@/entities/checkout/model';
import { CheckoutDeliverOptions } from '@/entities/checkout/fixtures/formSelectionOptions';
import { CartItemReplaceRequest, CartItemRequest } from '@/entities/cart';
import { ProductCardData } from '@/features/product/card';
import { THEME } from '@/shared/lib/theme';

export interface CheckoutInterfaceApi {
  getInitialState: () => Promise<CheckoutState>;
  clearCart: () => Promise<void>;
  recalculate: () => Promise<void>;
  updateProduct: (data: CartItemRequest) => Promise<void>;
  replaceItem: (data: CartItemReplaceRequest) => Promise<void>;
  getMapPharmacies: (
    data: MapPharmaciesRequest,
  ) => Promise<MapPharmaciesResponse>;
  selectPharmacy: (data: SelectPharmacyRequest) => Promise<void>;
  unknownPharmacy: () => Promise<void>;
  getDeliverOptions: () => Promise<CheckoutDeliverOptions>;
  selectDelivery: () => Promise<void>;
  getTimeSlots: (
    data: ServerCheckoutDeliveryCoordinates,
  ) => Promise<DeliveryTimeSlot[] | null>;
  saveDeliveryInfo: (data: ServerCheckoutDeliveryInfo) => Promise<boolean>;
  savePromoCoupon: (couponCode: string | null) => Promise<void>;
  sendOrder: (
    paymentMethod: CheckoutPaymentMethod,
  ) => Promise<CheckoutSendOrderResponseFn>;
  sendPayment: (data: InvoiceDto) => Promise<InvoiceResponseDto | null>;
  getOrder: (orderId: string) => Promise<ServerCheckoutOrder | null>;
  spendBonuses: (spendBonuses: boolean) => Promise<void>;
  getRecommendedProducts: (
    data: RecommendedProductsRequest,
    theme: THEME,
  ) => Promise<ProductCardData[] | null>;
}
