import {
  type IGlobalState,
  type priceArrItem,
} from '~/entities/stores/extrasStore/store-model.ts';

export const useExtrasStore = defineStore('extrasStore', {
  state: (): IGlobalState => ({
    gadgetName: '',
    price: 0,
    pricePeriod: '',
    pricesArr: [],
    totalPrice: 0,
    priceId: 0,
    imgUrl: '',
    deliveryType: false,
    insurance: false,
    selectedExtras: [],
    chosenOffice: 0,
    isRent: false,
    downPayment: 0,
  }),
  getters: {
    getGadgetName: (state) => state.gadgetName,
    getPrice: (state) => state.price,
    getPricePeriod: (state) => state.pricePeriod,
    getPricesArr: (state) => state.pricesArr,
    getTotalPrice: (state) => state.totalPrice,
    getPriceId: (state) => state.priceId,
    getImgUrl: (state) => state.imgUrl,
    getDeliveryType: (state) => state.deliveryType,
    getInsurance: (state) => state.insurance,
    getSelectedExtras: (state) => state.selectedExtras,
    getChosenOffice: (state) => state.chosenOffice,
    getIsRent: (state) => state.isRent,
    getDownPayment: (state) => state.downPayment,
  },
  actions: {
    setGadgetName(gadgetName: string) {
      this.gadgetName = gadgetName;
    },
    setPrice(price: number) {
      this.price = price;
    },
    setPricePeriod(pricePeriod: string) {
      this.pricePeriod = pricePeriod;
    },
    setPricesArr(pricesArr: priceArrItem[]) {
      this.pricesArr = pricesArr;
    },
    setTotalPrice(totalPrice: number) {
      this.totalPrice = totalPrice;
    },
    setPriceId(priceId: number) {
      this.priceId = priceId;
    },
    setImgUrl(imgUrl: string) {
      this.imgUrl = imgUrl;
    },
    setDeliveryType(deliveryType: boolean) {
      this.deliveryType = deliveryType;
    },
    setInsurance(insurance: boolean) {
      this.insurance = insurance;
    },
    setSelectedExtras(selectedExtras: number[]) {
      this.selectedExtras = selectedExtras;
    },
    setChosenOffice(chosenOffice: number) {
      this.chosenOffice = chosenOffice;
    },
    setIsRent(value: boolean) {
      this.isRent = value;
    },
    setDownPayment(value: number) {
      this.downPayment = value;
    },
  },
  persist: true,
});
