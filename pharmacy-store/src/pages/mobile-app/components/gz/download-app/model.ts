import { routerPath } from '@/router';
import AppStore366Mobile from '@/public/footer/global/app-store-mobile.png';
import GooglePlay366Mobile from '@/public/footer/global/google-play-mobile.png';
import Huawei366Mobile from '@/public/footer/global/huawei-mobile.png';
import RuStore366Mobile from '@/public/footer/global/ru-store-mobile.png';
import AppStore366 from '@/public/footer/global/app-store.png';
import GooglePlay366 from '@/public/footer/global/google-play.png';
import AppGallery from '@/public/mobile-app/app-gallery-badge.png';
import RuStore366 from '@/public/footer/global/ru-store.png';

interface ICatItem {
  imageDesktop: string;
  imageMobile: string;
  link: string;
}

export const socialApplications = () => {
  const items: ICatItem[] = [
    {
      imageDesktop: AppStore366,
      imageMobile: AppStore366Mobile,
      link: 'https://redirect.appmetrica.yandex.com/serve/750034499332479089?utm_source=desktop&utm_medium=appstore&utm_campaign=app_page',
    },
    {
      imageDesktop: GooglePlay366,
      imageMobile: GooglePlay366Mobile,
      link: 'https://redirect.appmetrica.yandex.com/serve/533861714920240509?utm_source=desktop&utm_medium=google_play&utm_campaign=app_page',
    },
    {
      imageDesktop: AppGallery,
      imageMobile: Huawei366Mobile,
      link: 'https://redirect.appmetrica.yandex.com/serve/894149689723678042?utm_source=desktop&utm_medium=appgallery&utm_campaign=app_page',
    },
    {
      imageDesktop: RuStore366,
      imageMobile: RuStore366Mobile,
      link: 'https://redirect.appmetrica.yandex.com/serve/317688936195507944?utm_source=desktop&utm_medium=rustore&utm_campaign=app_page',
    },
  ];
  return items;
};
