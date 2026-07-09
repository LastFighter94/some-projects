export type priceArrItem = { name: string; price: number };

export interface IGlobalState {
  gadgetName: string;
  price: number;
  pricePeriod: string;
  pricesArr: priceArrItem[];
  totalPrice: number;
  priceId: number;
  imgUrl: string;
  deliveryType: boolean;
  insurance: boolean;
  selectedExtras: number[];
  chosenOffice: number;
  isRent: boolean;
  downPayment: number;
}
