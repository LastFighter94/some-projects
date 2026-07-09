import { RemoteTradePermission } from '@/pages/licenses/components/pharmaceutical-licenses/model';
import LicenseRemoteTradeOne from '@/public/licenses/gz/licenses/remote-trade-permission-licenses/license-1.png';
import LicenseRemoteTradeTwo from '@/public/licenses/gz/licenses/remote-trade-permission-licenses/license-2.jpg';

export const licensesRemoteTradePermission: RemoteTradePermission[] = [
  {
    id: '1',
    licenseInfo: '№ Р013-00110-50/01006241 от 22.12.2023 г.',
    link: 'https://roszdravnadzor.gov.ru/services/ods',
    image: [LicenseRemoteTradeOne],
  },
  {
    id: '2',
    licenseInfo: '№ Р013-00110-50/00797460 от 16.11.2023 г.',
    link: 'https://roszdravnadzor.gov.ru/services/ods',
    image: [LicenseRemoteTradeTwo],
  },
];
