import { SavedAddresses } from '@/entities/checkout';

export const savedAddressesFromServer: SavedAddresses[] = [
  {
    id: '1',
    isChosen: true,
    address: 'г. Москва, ул. Перовская, д. 43/32, под. 3, кв. 43, asd',
  },
  {
    id: '2',
    isChosen: false,
    address:
      'г. Москва, ул. Перовская, д. 43/32, под. 3, кв. 43, домофон 325#456 dsa',
  },
  {
    id: '3',
    isChosen: false,
    address:
      'г. Москва, ул. Перовская, д. 43/32, под. 3, кв. 43, домофон 325#456 3333',
  },
  {
    id: '4',
    isChosen: false,
    address: 'г. Москва, ул. Перовская, д. 43/32, под. 3, кв. 43,',
  },
  {
    id: '5',
    isChosen: false,
    address: 'г. Москва, ул. Перовская, д. 43/32, под. 3, кв. 43,',
  },
];
