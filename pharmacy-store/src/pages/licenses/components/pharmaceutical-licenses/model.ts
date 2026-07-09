import FirstLicense from '@/public/licenses/gz/pharmaceuticalLicenses/license-1.png';
import FirstLicense366 from '@/public/licenses/366/license.png';
import SecondLicense1 from '@/public/licenses/gz/pharmaceuticalLicenses/license-2-1.png';
import SecondLicense2 from '@/public/licenses/gz/pharmaceuticalLicenses/license-2-2.png';
import RemoteTradePermissionLicense1 from '@/public/licenses/gz/pharmaceuticalLicenses/remote-trade-permission/license-1.png';
import RemoteTradePermissionLicense2 from '@/public/licenses/gz/pharmaceuticalLicenses/remote-trade-permission/license-2.png';
import RemoteTradePermissionLicense3 from '@/public/licenses/gz/pharmaceuticalLicenses/remote-trade-permission/license-3.png';
import RemoteTradeLicense366First from '@/public/licenses/366/remote-trade-permissions/license-1.png';
import RemoteTradeLicense366Second1 from '@/public/licenses/366/remote-trade-permissions/license-2-1.png';
import RemoteTradeLicense366Second2 from '@/public/licenses/366/remote-trade-permissions/license-2-2.png';

export interface PharmaceuticalLicense {
  id: string;
  organization: string;
  address: string;
  ogrn: string;
  taxpayerId: string;
  licenseInfo: string;
  link: string;
  licenseImages: string[];
}

export interface RemoteTradePermission {
  id: string;
  licenseInfo: string;
  link?: string;
  image: string[];
}

export const pharmaceuticalLicensesInfo: PharmaceuticalLicense[] = [
  {
    id: '1',
    organization: '«Аптека-А.в.е-1»',
    address:
      '121108, Россия, г. Москва, вн. тер. г. муниципальный округ Фили-Давыдково, ул. Ивана Франко, д. 8, эт./пом. 18/I, ком./оф. 47/3;',
    ogrn: '1117746529691',
    taxpayerId: '7714844316',
    licenseInfo: '№ Л042-01158-40/00284248 выдана 15.02.2021 г.',
    link: 'https://roszdravnadzor.gov.ru/services/licenses',
    licenseImages: [FirstLicense],
  },
  {
    id: '2',
    organization: '«Калина Фарм»',
    address:
      '173002, Новгородская область, город Великий Новгород, Воскресенский бульвар, дом 8',
    ogrn: '1105321000102',
    taxpayerId: '5321137817',
    licenseInfo: '№ Л042-01149-47/00590331 выдана 14.12.2020 г.',
    link: 'https://roszdravnadzor.gov.ru/services/licenses',
    licenseImages: [SecondLicense1, SecondLicense2],
  },
];

export const pharmaceuticalLicensesInfo366: PharmaceuticalLicense[] = [
  {
    id: '1',
    organization: '«Аптека-А.в.е»',
    address:
      '115093, г. Москва, ул. Большая Серпуховская, д.48, строение 1, комната 3',
    ogrn: '1117746309526',
    taxpayerId: '7705947629',
    licenseInfo: '№ Л042-01137-77/00285550 выдана 19.01.2021 г.',
    link: 'https://roszdravnadzor.gov.ru/services/licenses',
    licenseImages: [FirstLicense366],
  },
];

export const remoteTradePermissionsInfo: RemoteTradePermission[] = [
  {
    id: '1',
    licenseInfo: '№ Р013-00110-50/00656607 выдано 08.06.2023 г.',
    link: 'https://roszdravnadzor.gov.ru/services/ods',
    image: [RemoteTradePermissionLicense1],
  },
  {
    id: '2',
    licenseInfo: '№ Р013-00110-53/01008124 выдано 26.12.2023 г.',
    link: 'https://roszdravnadzor.gov.ru/services/ods',
    image: [RemoteTradePermissionLicense2],
  },
  {
    id: '3',
    licenseInfo: 'Р013-00110-50/00656607 выдано 16.04.2024 г.',
    image: [RemoteTradePermissionLicense3],
  },
];

export const remoteTradePermissionsInfo366: RemoteTradePermission[] = [
  {
    id: '1',
    licenseInfo: '№ Р013-00110-50/00656024 выдано 06.06.2023 г.',
    link: 'https://roszdravnadzor.gov.ru/services/ods',
    image: [RemoteTradeLicense366First],
  },
  {
    id: '2',
    licenseInfo: '№ Р013-00110-50/00656024 выдано 06.06.2023 г.',
    image: [RemoteTradeLicense366Second1, RemoteTradeLicense366Second2],
  },
];
