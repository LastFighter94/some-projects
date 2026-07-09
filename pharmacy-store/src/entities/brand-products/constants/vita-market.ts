import { routerPath } from '@/router';
import { SliderItems } from '@/entities/brand-products/model';
import { THEME } from '@/shared/lib/theme';
import Australia from '@/public/placeholder/global/vita-market/australia.png';
import France from '@/public/placeholder/global/vita-market/france.png';
import Japan from '@/public/placeholder/global/vita-market/japan.png';
import Netherlands from '@/public/placeholder/global/vita-market/netherlands.png';
import UAE from '@/public/placeholder/global/vita-market/UAE.png';
import USA from '@/public/placeholder/global/vita-market/USA.png';
import SymptomsImage1Gz from '@/public/placeholder/gz/vita-market/symptoms/image-1.png';
import SymptomsImage2Gz from '@/public/placeholder/gz/vita-market/symptoms/image-2.png';
import SymptomsImage3Gz from '@/public/placeholder/gz/vita-market/symptoms/image-3.png';
import SymptomsImage4Gz from '@/public/placeholder/gz/vita-market/symptoms/image-4.png';
import SymptomsImage5Gz from '@/public/placeholder/gz/vita-market/symptoms/image-5.png';
import SymptomsImage6Gz from '@/public/placeholder/gz/vita-market/symptoms/image-6.png';
import SymptomsImage7Gz from '@/public/placeholder/gz/vita-market/symptoms/image-7.png';
import SymptomsImage8Gz from '@/public/placeholder/gz/vita-market/symptoms/image-8.png';
import SymptomsImage9Gz from '@/public/placeholder/gz/vita-market/symptoms/image-9.png';
import SymptomsImage10Gz from '@/public/placeholder/gz/vita-market/symptoms/image-10.png';
import SymptomsImage11Gz from '@/public/placeholder/gz/vita-market/symptoms/image-11.png';
import SymptomsImage12Gz from '@/public/placeholder/gz/vita-market/symptoms/image-12.png';
import SymptomsImage1Default from '@/public/placeholder/366/vita-market/symptoms/image-1.png';
import SymptomsImage2Default from '@/public/placeholder/366/vita-market/symptoms/image-2.png';
import SymptomsImage3Default from '@/public/placeholder/366/vita-market/symptoms/image-3.png';
import SymptomsImage4Default from '@/public/placeholder/366/vita-market/symptoms/image-4.png';
import SymptomsImage5Default from '@/public/placeholder/366/vita-market/symptoms/image-5.png';
import SymptomsImage6Default from '@/public/placeholder/366/vita-market/symptoms/image-6.png';
import SymptomsImage7Default from '@/public/placeholder/366/vita-market/symptoms/image-7.png';
import SymptomsImage8Default from '@/public/placeholder/366/vita-market/symptoms/image-8.png';

import UsefulCategoriesImage1Gz from '@/public/placeholder/gz/vita-market/useful-categories/image-1.png';
import UsefulCategoriesImage2Gz from '@/public/placeholder/gz/vita-market/useful-categories/image-2.png';
import UsefulCategoriesImage3Gz from '@/public/placeholder/gz/vita-market/useful-categories/image-3.png';
import UsefulCategoriesImage4Gz from '@/public/placeholder/gz/vita-market/useful-categories/image-4.png';
import UsefulCategoriesImage5Gz from '@/public/placeholder/gz/vita-market/useful-categories/image-5.png';
import UsefulCategoriesImage6Gz from '@/public/placeholder/gz/vita-market/useful-categories/image-6.png';
import UsefulCategoriesImage7Gz from '@/public/placeholder/gz/vita-market/useful-categories/image-7.png';
import UsefulCategoriesImage8Gz from '@/public/placeholder/gz/vita-market/useful-categories/image-8.png';
import UsefulCategoriesImage9Gz from '@/public/placeholder/gz/vita-market/useful-categories/image-9.png';
import UsefulCategoriesImage10Gz from '@/public/placeholder/gz/vita-market/useful-categories/image-10.png';
import UsefulCategoriesImage11Gz from '@/public/placeholder/gz/vita-market/useful-categories/image-11.png';
import UsefulCategoriesImage12Gz from '@/public/placeholder/gz/vita-market/useful-categories/image-12.png';
import UsefulCategoriesImage1Default from '@/public/placeholder/366/vita-market/useful-categories/image-1.png';
import UsefulCategoriesImage2Default from '@/public/placeholder/366/vita-market/useful-categories/image-2.png';
import UsefulCategoriesImage3Default from '@/public/placeholder/366/vita-market/useful-categories/image-3.png';
import UsefulCategoriesImage4Default from '@/public/placeholder/366/vita-market/useful-categories/image-4.png';
import UsefulCategoriesImage5Default from '@/public/placeholder/366/vita-market/useful-categories/image-5.png';
import UsefulCategoriesImage6Default from '@/public/placeholder/366/vita-market/useful-categories/image-6.png';
import UsefulCategoriesImage7Default from '@/public/placeholder/366/vita-market/useful-categories/image-7.png';
import UsefulCategoriesImage8Default from '@/public/placeholder/366/vita-market/useful-categories/image-8.png';

import VitalityGz from '@/public/placeholder/gz/vita-market/favorite-brands/vitality.jpg';
import NahrinGz from '@/public/placeholder/gz/vita-market/favorite-brands/nahrin.jpg';
import NatrolGz from '@/public/placeholder/gz/vita-market/favorite-brands/natrol.jpg';
import BioveaGz from '@/public/placeholder/gz/vita-market/favorite-brands/biovea.jpg';
import UesuppsGz from '@/public/placeholder/gz/vita-market/favorite-brands/uesupps.jpg';
import PediakidGz from '@/public/placeholder/gz/vita-market/favorite-brands/pediakid.jpg';
import OrihiroGz from '@/public/placeholder/gz/vita-market/favorite-brands/orihiro.jpg';
import IneldiaGz from '@/public/placeholder/gz/vita-market/favorite-brands/ineldia.jpg';
import Vitality366 from '@/public/placeholder/366/vita-market/favorite-brands/vitality.jpg';
import Ineldea366 from '@/public/placeholder/366/vita-market/favorite-brands/ineldea.jpg';
import Natrol366 from '@/public/placeholder/366/vita-market/favorite-brands/natrol.jpg';
import Biovea366 from '@/public/placeholder/366/vita-market/favorite-brands/biovea.jpg';
import Uesupps366 from '@/public/placeholder/366/vita-market/favorite-brands/uesupps.jpg';
import Orihiro366 from '@/public/placeholder/366/vita-market/favorite-brands/orihiro.jpg';
import Pediakid366 from '@/public/placeholder/366/vita-market/favorite-brands/pediakid.jpg';
import Nahrin366 from '@/public/placeholder/366/vita-market/favorite-brands/nahrin.jpg';

import FaqImage1Gz from '@/public/placeholder/gz/vita-market/faq/image-1.jpg';
import FaqImage2Gz from '@/public/placeholder/gz/vita-market/faq/image-2.jpg';
import FaqImage3Gz from '@/public/placeholder/gz/vita-market/faq/image-3.jpg';
import FaqImage4Gz from '@/public/placeholder/gz/vita-market/faq/image-4.jpg';
import FaqImage1Default from '@/public/placeholder/366/vita-market/faq/image-1.jpg';
import FaqImage2Default from '@/public/placeholder/366/vita-market/faq/image-2.jpg';
import FaqImage3Default from '@/public/placeholder/366/vita-market/faq/image-3.jpg';

export const vitaMarketCountres = () => {
  const sliderItems: SliderItems[] = [
    {
      image: France,
      link: routerPath.productId('gaba-500mg-kaps-60-628024'),
      text: 'Витамины из Франции',
    },
    {
      image: Australia,
      link: routerPath.productId(
        'multivitaminy-i-mineraly-zhenskie-tabl-90-624718',
      ),
      text: 'Витамины из Австралии',
    },
    {
      image: UAE,
      link: routerPath.productId(
        'multi-kollagen-evalar-225-0-por-banka-632885',
      ),
      text: 'Витамины из ОАЭ',
    },
    {
      image: Japan,
      link: routerPath.productId('antivozrast-lrp-gz'),
      text: 'Витамины из Японии',
    },
    {
      image: USA,
      link: routerPath.productId('antivozrast-lrp-gz'),
      text: 'Витамины из США',
    },
    {
      image: Netherlands,
      link: routerPath.productId('antivozrast-lrp-gz'),
      text: 'Витамины из Нидерланд',
    },
  ];
  return sliderItems;
};

export const vitaMarketSymptomsFirstGroup = () => {
  const sliderItemsGz: SliderItems[] = [
    {
      image: SymptomsImage1Gz,
      link: routerPath.categoryId({ id: 'problemy-s-zhkt' }),
    },
    {
      image: SymptomsImage2Gz,
      link: routerPath.categoryId({ id: 'sukhost-kozhi' }),
    },
    {
      image: SymptomsImage3Gz,
      link: routerPath.categoryId({ id: 'vypadenie-volos' }),
    },
    {
      image: SymptomsImage4Gz,
      link: routerPath.categoryId({ id: 'krovotochivost-desen' }),
    },
    {
      image: SymptomsImage5Gz,
      link: routerPath.categoryId({ id: 'snizhenie-immuniteta/' }),
    },
    {
      image: SymptomsImage6Gz,
      link: routerPath.categoryId({ id: 'povyshennaja-vozbudimost' }),
    },
  ];

  const sliderItems366: SliderItems[] = [
    {
      image: SymptomsImage1Default,
      link: routerPath.categoryId({ id: 'narushenie-appetita366' }),
    },
    {
      image: SymptomsImage2Default,
      link: routerPath.categoryId({ id: 'povyshennaja-vozbudimost366' }),
    },
    {
      image: SymptomsImage3Default,
      link: routerPath.categoryId({ id: 'bol-v-sustavakh366' }),
    },
    {
      image: SymptomsImage4Default,
      link: routerPath.categoryId({ id: 'snizhenie-immuniteta366' }),
    },
  ];

  return {
    [THEME.THIRTY_SIX_SIX]: sliderItems366,
    [THEME.GZ]: sliderItemsGz,
    [THEME.LOT]: sliderItems366,
  };
};

export const vitaMarketSymptomsSecondGroup = () => {
  const sliderItemsGz: SliderItems[] = [
    {
      image: SymptomsImage7Gz,
      link: routerPath.categoryId({ id: 'bol-v-myshcakh' }),
    },
    {
      image: SymptomsImage8Gz,
      link: routerPath.categoryId({ id: 'bol-v-sustavakh' }),
    },
    {
      image: SymptomsImage9Gz,
      link: routerPath.categoryId({ id: 'lomkost-nogtej' }),
    },
    {
      image: SymptomsImage10Gz,
      link: routerPath.categoryId({ id: 'snizhenie-zrenija' }),
    },
    {
      image: SymptomsImage11Gz,
      link: routerPath.categoryId({ id: 'khronicheskaja-ustalost' }),
    },
    {
      image: SymptomsImage12Gz,
      link: routerPath.categoryId({ id: 'narushenie-appetita' }),
    },
  ];

  const sliderItems366: SliderItems[] = [
    {
      image: SymptomsImage5Default,
      link: routerPath.categoryId({ id: 'khronicheskaja-ustalost366' }),
    },
    {
      image: SymptomsImage6Default,
      link: routerPath.categoryId({ id: 'krovotochivost-desen366' }),
    },
    {
      image: SymptomsImage7Default,
      link: routerPath.categoryId({ id: 'snizhenie-zrenija366' }),
    },
    {
      image: SymptomsImage8Default,
      link: routerPath.categoryId({ id: 'vypadenie-volos366' }),
    },
  ];

  return {
    [THEME.THIRTY_SIX_SIX]: sliderItems366,
    [THEME.GZ]: sliderItemsGz,
    [THEME.LOT]: sliderItems366,
  };
};

export const vitaMarketFavoriteBrandsFirstGroup = () => {
  const sliderItemsGz: SliderItems[] = [
    {
      image: VitalityGz,
      link: routerPath.manufacturerCatalog({ id: 'vitalityofnature-ltd' }),
    },
    {
      image: NahrinGz,
      link: routerPath.manufacturerCatalog({ id: 'najrin' }),
    },
    {
      image: NatrolGz,
      link: routerPath.productId('biovea'),
    },
    {
      image: BioveaGz,
      link: routerPath.productId('natrol'),
    },
  ];
  const sliderItems366: SliderItems[] = [
    {
      image: Vitality366,
      link: routerPath.manufacturerCatalog({ id: 'vitalityofnature-ltd' }),
    },
    {
      image: Ineldea366,
      link: routerPath.manufacturerCatalog({
        id: 'korporacija-logistiki-i-torgovli',
      }),
    },
    {
      image: Natrol366,
      link: routerPath.productId('natrol'),
    },
    {
      image: Biovea366,
      link: routerPath.productId('biovea'),
    },
  ];
  return {
    [THEME.THIRTY_SIX_SIX]: sliderItems366,
    [THEME.GZ]: sliderItemsGz,
    [THEME.LOT]: sliderItems366,
  };
};

export const vitaMarketFavoriteBrandsSecondGroup = () => {
  const sliderItemsGz: SliderItems[] = [
    {
      image: UesuppsGz,
      link: routerPath.manufacturerCatalog({
        id: 'ultra-energy-supplements-trading-l-l-c',
      }),
    },
    {
      image: PediakidGz,
      link: routerPath.productId('pediakid'),
    },
    {
      image: OrihiroGz,
      link: routerPath.productId('orikhiro'),
    },
    {
      image: IneldiaGz,
      link: routerPath.productId('Ineldea'),
    },
  ];
  const sliderItems366: SliderItems[] = [
    {
      image: Uesupps366,
      link: routerPath.manufacturerCatalog({
        id: 'ultra-energy-supplements-trading-l-l-c',
      }),
    },
    {
      image: Orihiro366,
      link: routerPath.productId('orikhiro'),
    },
    {
      image: Pediakid366,
      link: routerPath.productId('pediakid'),
    },
    {
      image: Nahrin366,
      link: routerPath.productId('najrin'),
    },
  ];
  return {
    [THEME.THIRTY_SIX_SIX]: sliderItems366,
    [THEME.GZ]: sliderItemsGz,
    [THEME.LOT]: sliderItems366,
  };
};

export const vitaMarketUsefulCategoriesFirstGroup = () => {
  const sliderItemsGz: SliderItems[] = [
    {
      image: UsefulCategoriesImage1Gz,
      link: routerPath.categoryId({ id: 'omega-vita' }),
    },
    {
      image: UsefulCategoriesImage2Gz,
      link: routerPath.categoryId({ id: 'vitamin-s-vitamarket' }),
    },
    {
      image: UsefulCategoriesImage3Gz,
      link: routerPath.categoryId({ id: 'dlja-sustavov' }),
    },
    {
      image: UsefulCategoriesImage4Gz,
      link: routerPath.categoryId({ id: 'vitamin-d-vita' }),
    },
    {
      image: UsefulCategoriesImage5Gz,
      link: routerPath.categoryId({ id: 'kollagenvm' }),
    },
    {
      image: UsefulCategoriesImage6Gz,
      link: routerPath.categoryId({ id: 'zhelezovm/' }),
    },
  ];

  const sliderItems366: SliderItems[] = [
    {
      image: UsefulCategoriesImage1Default,
      link: routerPath.categoryId({ id: 'omega366' }),
    },
    {
      image: UsefulCategoriesImage2Default,
      link: routerPath.categoryId({ id: 'vitamin-s366' }),
    },
    {
      image: UsefulCategoriesImage3Default,
      link: routerPath.categoryId({ id: 'vitamin-d366' }),
    },
    {
      image: UsefulCategoriesImage4Default,
      link: routerPath.categoryId({ id: 'snizhenie-immuniteta366' }),
    },
  ];

  return {
    [THEME.THIRTY_SIX_SIX]: sliderItems366,
    [THEME.GZ]: sliderItemsGz,
    [THEME.LOT]: sliderItems366,
  };
};

export const vitaMarketUsefulCategoriesSecondGroup = () => {
  const sliderItemsGz: SliderItems[] = [
    {
      image: UsefulCategoriesImage7Gz,
      link: routerPath.categoryId({ id: 'vitaminy-dlja-detej-vm' }),
    },
    {
      image: UsefulCategoriesImage8Gz,
      link: routerPath.categoryId({ id: 'magnij-vm' }),
    },
    {
      image: UsefulCategoriesImage9Gz,
      link: routerPath.categoryId({ id: 'vitaminnomineralnye-kompleksy' }),
    },
    {
      image: UsefulCategoriesImage10Gz,
      link: routerPath.categoryId({ id: 'vitaminy-gruppy-v-vm' }),
    },
    {
      image: UsefulCategoriesImage11Gz,
      link: routerPath.categoryId({ id: 'cinkvm' }),
    },
    {
      image: UsefulCategoriesImage12Gz,
      link: routerPath.categoryId({ id: 'gljukozaminkhondroitinvm' }),
    },
  ];

  const sliderItems366: SliderItems[] = [
    {
      image: UsefulCategoriesImage5Default,
      link: routerPath.categoryId({ id: 'khronicheskaja-ustalost366' }),
    },
    {
      image: UsefulCategoriesImage6Default,
      link: routerPath.categoryId({ id: 'krovotochivost-desen366' }),
    },
    {
      image: UsefulCategoriesImage7Default,
      link: routerPath.categoryId({ id: 'snizhenie-zrenija366' }),
    },
    {
      image: UsefulCategoriesImage8Default,
      link: routerPath.categoryId({ id: 'vitaminy-gruppy-v366' }),
    },
  ];

  return {
    [THEME.THIRTY_SIX_SIX]: sliderItems366,
    [THEME.GZ]: sliderItemsGz,
    [THEME.LOT]: sliderItems366,
  };
};

export const vitaMarketFaq = () => {
  const sliderItemsGz: SliderItems[] = [
    {
      image: FaqImage1Gz,
      link: routerPath.articleId('chto-dajut-bady-organizmu-cheloveka'),
      text: 'Что дают БАДы организму человека?',
    },
    {
      image: FaqImage2Gz,
      link: routerPath.articleId(
        'kak-uznat-dostatochno-li-vash-organizm-poluchaet-vitamina-a',
      ),
      text: 'Как узнать, достаточно ли ваш организм получает витамина А',
    },
    {
      image: FaqImage3Gz,
      link: routerPath.articleId(
        'uroven-ferritina-v-krovi-norma-i-otklonenija',
      ),
      text: 'Уровень ферритина в крови: норма и отклонения',
    },
    {
      image: FaqImage4Gz,
      link: routerPath.articleId(
        'vitaminy-gruppy-b-funkcii-deficit-pereizbytok',
      ),
      text: 'Витамины группы B: функции, дефицит, переизбыток',
    },
  ];
  const sliderItems366: SliderItems[] = [
    {
      image: FaqImage1Default,
      link: routerPath.articleId(
        'kak-pravilno-opredelit-potrebnost-v-vitamine-s',
      ),
      text: 'Как правильно определить потребность в витамине С?',
    },
    {
      image: FaqImage2Default,
      link: routerPath.articleId(
        'chto-takoe-khondroprotektory-dlja-sustavov-novogo-pokolenija',
      ),
      text: 'Три поколения хондропротекторов, их отличия',
    },
    {
      image: FaqImage3Default,
      link: routerPath.articleId(
        'poleznye-produkty-i-drugie-faktory-ukreplenija-kostej',
      ),
      text: 'Полезные продукты и другие факторы укрепления костей',
    },
    {
      image: FaqImage3Default,
      link: routerPath.articleId(
        'chto-takoe-bad-biologicheski-aktivnye-dobavki',
      ),
      text: 'Что такое БАД (биологически активные добавки)?',
    },
  ];
  return {
    [THEME.THIRTY_SIX_SIX]: sliderItems366,
    [THEME.GZ]: sliderItemsGz,
    [THEME.LOT]: sliderItems366,
  };
};
