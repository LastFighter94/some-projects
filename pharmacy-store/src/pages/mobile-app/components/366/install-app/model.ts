import AppStore366 from '@/public/footer/global/app-store.png';
import GooglePlay366 from '@/public/footer/global/google-play.png';
import RuStore366 from '@/public/footer/global/ru-store.png';
import AppGallery from '@/public/mobile-app/app-gallery-badge.png';

interface ISocialApplication {
  img: string;
  link: string;
}

export const socialApplications: ISocialApplication[] = [
  {
    img: AppStore366,
    link: 'https://redirect.appmetrica.yandex.com/serve/677976699756936584?utm_source=desktop&utm_medium=appstore&utm_campaign=app_page',
  },
  {
    img: GooglePlay366,
    link: 'https://redirect.appmetrica.yandex.com/serve/101515862795631124?utm_source=desktop&utm_medium=google_play&utm_campaign=app_page',
  },
  {
    img: AppGallery,
    link: 'https://redirect.appmetrica.yandex.com/serve/101515937403968925?utm_source=desktop&utm_medium=appgallery&utm_campaign=app_page',
  },
  {
    img: RuStore366,
    link: 'https://redirect.appmetrica.yandex.com/serve/822091879444136787?utm_source=desktop&utm_medium=rustore&utm_campaign=app_page',
  },
];
