export interface FavoritePharmacy {
  id: string;
  is24Hour: boolean;
  workTime: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  metroName?: string;
  metroColor?: string;
  distance?: number;
  phone?: string;
}

export const pharmacies: FavoritePharmacy[] = [
  {
    id: '11',
    is24Hour: true,
    workTime: 'Круглосуточно',
    name: 'Аптека №34',
    address: 'г. Москва, ул. 1Красноказарменная, д. 16',
    latitude: 55.752,
    longitude: 37.61,
    metroName: 'Библиотека имени Ленина',
    metroColor: 'C5005B',
    phone: '+7(499)653-62-77',
  },
  {
    id: '22',
    is24Hour: false,
    workTime: '02:00 - 21:00',
    name: 'Аптека №468',
    address: 'г. Москва, ул. 2Красноказарменная, д. 22',
    latitude: 55.777,
    longitude: 37.555,
    metroName: 'Библиотека имени Ленина',
    metroColor: '0e780c',
    phone: '+7(499)653-62-77',
  },
  {
    id: '33',
    is24Hour: false,
    workTime: '02:00 - 21:00',
    name: 'Аптека №56',
    address: 'г. Москва, ул. 3Красноказарменная, д. 16',
    latitude: 55.779,
    longitude: 37.586,
    metroName: 'Библиотека имени Ленина',
    metroColor: '005AAB',
    phone: '+7(499)653-62-77',
  },
  {
    id: '44',
    is24Hour: true,
    workTime: 'Круглосуточно',
    name: 'Аптека №98',
    address: 'г. Москва, ул. 4Красноказарменная, д. 16',
    latitude: 55.771,
    longitude: 37.598,
    metroName: 'Библиотека имени Ленина',
    metroColor: 'C5005B',
    phone: '+7(499)653-62-77',
  },
];
