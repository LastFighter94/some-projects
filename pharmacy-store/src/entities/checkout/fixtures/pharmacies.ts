import { MapPharmaciesResponse } from '@/entities/checkout';

export const checkoutPharmacies: MapPharmaciesResponse = {
  stores: [
    {
      id: '1',
      is24Hour: true,
      workTime: '09:00-22:00',
      address: 'г. Москва, ул. Красноказарменная, д. 16',
      latitude: 55.752,
      longitude: 37.61,
      name: '',
      stocks: {
        '1': { customer: 3 },
        '2': { customer: 2 },
      },
    },
    {
      id: '2',
      is24Hour: true,
      workTime: '09:00-22:00',
      address: 'г. Москва, ул. Красноказарменная, д. 16',
      latitude: 55.777,
      longitude: 37.555,
      name: '',
      stocks: {
        '1': { customer: 3 },
        '2': { customer: 5 },
      },
    },
  ],
  storehouses: [],
};
