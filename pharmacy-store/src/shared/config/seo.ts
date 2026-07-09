import { THEME } from '@/shared/lib/theme';
import { formatCurrencyWithName } from '@/shared/lib/formatter';
import { FileDto } from '@/entities/product';
import { useCityStore } from '@/entities/city/store';
import { getPoster } from '@/shared/config/shared';
import { ILocalStore } from '@/entities/stores/model';
import { AbstractPagination } from '@/app/api';

const gzSeo = {
  productPage: (
    pageUrl: URL,
    title: string,
    file: FileDto | null,
    price?: number,
    code?: string,
    available?: boolean,
    seoDescription?: string,
  ) => {
    const cityStore = useCityStore();
    const { cityPrefix, activeCityOrRegionDecName } = cityStore;

    const descriptionRegionName =
      activeCityOrRegionDecName === 'Москве и МО'
        ? 'Москвы и МО'
        : activeCityOrRegionDecName;
    const readyTitleDefault = `${title} купить в ${activeCityOrRegionDecName}, цена ${price ?? 0} руб в интернет-аптеке, инструкция по применению ${title}, аналоги, заказать с доставкой на дом`;
    const readyTitleWithCity = `${title} купить в ${activeCityOrRegionDecName}, цена ${price ?? 0} руб, доставка лекарств в аптеку рядом с домом`;
    const readyTitle = cityPrefix ? readyTitleWithCity : readyTitleDefault;
    const descriptionDefault = `✅ Недорого купить ${title} с бесплатной доставкой в аптеки ${descriptionRegionName}, инструкция по применению, дешевые аналоги. ⭐Удобный поиск лекарств, наличие всех сертификатов, круглосуточное бронирование.`;
    const descriptionWithCity = `Купить ${title} в интернет-аптеке Горздрав в ${activeCityOrRegionDecName}. Бесплатная доставка в ближайшую аптеку, оригинальные сертифицированные лекарства.`;
    const description =
      seoDescription || (cityPrefix ? descriptionWithCity : descriptionDefault);

    const formattedPrice = formatCurrencyWithName(price || 0);
    const titleWithPrice = `${title} купить по цене ${formattedPrice}`;

    return {
      title: readyTitle,
      keywords: available
        ? `${title}, доставка, купить, бронировать, продажа, интернет аптека, Горздрав`
        : '',
      description,
      ogImage: getPoster(file),
      ogTitle: titleWithPrice,
      ogDescription: description,
      ogUrl: getMetaUrl(pageUrl),
      ...baseMetaLogic(pageUrl),
    };
  },
  categoryPage: (
    pageUrl: URL,
    title: string,
    decName?: string,
    minPrice?: number,
    manufacturer?: string,
    productForm?: string,
    prescription?: string,
    activeIngredientText?: string,
    pagination?: AbstractPagination,
  ) => {
    const cityStore = useCityStore();
    const city = cityStore.formTitleWithCity('', true);
    const { isDefaultRegion, activeCityOrRegionDecName } = cityStore;

    let readyTitle = '';
    let description = '';
    const dynamicParams: Record<string, any> = {};

    if (
      (!manufacturer || !manufacturer.length) &&
      (!productForm || !productForm.length) &&
      (!prescription || !prescription.length)
    ) {
      const readyTitleDefault = `${title} купить по низкой цене в интернет-аптеке с доставкой по ${cityStore.formTitleWithCity('', true, 'по')} – лекарства в наличии, недорого`;
      const readyTitleWithCity = `${title} купить в ${activeCityOrRegionDecName}, цены, заказать лекарства с доставкой`;
      readyTitle = !isDefaultRegion ? readyTitleWithCity : readyTitleDefault;

      const descriptionDefault = `💊 Закажите ${title.toLowerCase()} в интернет-аптеке «Горздрав» в ${city}. ✅ Бесплатная доставка лекарств в ближайшую аптеку. Оформить заказ можно на сайте или по номеру телефона ☎.`;
      const descriptionWithCity = `💊 Закажите ${title.toLowerCase()} в ${activeCityOrRegionDecName} в интернет-аптеке «Горздрав». Бесплатная доставка, большой выбор лекарств, наличие всех сертификатов.`;
      description = !isDefaultRegion ? descriptionWithCity : descriptionDefault;
    } else {
      const descriptionManufacturerText = manufacturer
        ? manufacturer.replace(/^от\s+/i, 'от производителя ')
        : '';
      if (cityStore.activeRegion?.regionId === 'MOS') {
        readyTitle = `${title}${!manufacturer && productForm ? ':' : ''} ${manufacturer}${manufacturer && productForm ? ':' : ''}${!productForm ? `,` : ''}
         ${productForm ? `${productForm},` : ''} купить в ${activeCityOrRegionDecName}${prescription ? ` ${prescription}` : ''}, доставка в аптеку, низкие цены`;

        description = `${title} ${prescription}${productForm ? ` ${productForm}` : ''}${manufacturer ? ` ${descriptionManufacturerText}` : ''}, ✅ бесплатная доставка в аптеки сети Горздрав в ${activeCityOrRegionDecName}, вся продукция сертифицирована.`;
      } else {
        readyTitle = `${title}${!manufacturer && productForm ? ':' : ''} ${manufacturer}${manufacturer && productForm ? ':' : ''}${!productForm ? `,` : ''}
         ${productForm ? `${productForm},` : ''} купить в ${activeCityOrRegionDecName}${prescription ? ` ${prescription}` : ''}, цены, доставка в аптеки Горздрав`;

        description = `${title} ${prescription}${productForm ? ` ${productForm}` : ''}${manufacturer ? ` ${descriptionManufacturerText}` : ''}, ✅ бесплатная доставка в аптеки сети Горздрав в ${activeCityOrRegionDecName}, большой выбор товаров, наличие всех сертификатов.`;
      }
    }

    if (pagination?.currentPage && pagination?.currentPage > 1) {
      readyTitle = `${isDefaultRegion ? title : `${title} в ${activeCityOrRegionDecName}`}  | Страница ${pagination.currentPage}`;
      dynamicParams.canonical = getMetaUrl(pageUrl);
    }

    return {
      title: readyTitle
        .replace(/\s+/g, ' ')
        .replace(/\s*,\s*/g, ', ')
        .trim(),
      keywords: `${description}, купить, цена, ${city}, аптека, доставка`,
      description,
      ogTitle: readyTitle,
      ogDescription: description,
      ogUrl: getMetaUrl(pageUrl),
      canonical: getMetaUrl(pageUrl),
      ...dynamicParams,
      ...baseMetaLogic(pageUrl),
    };
  },
  manufacturerCatalogPage: (pageUrl: URL, title: string) => {
    const cityStore = useCityStore();
    const { cityPrefix, activeCityOrRegionDecName } = cityStore;

    const readyTitleDefault = `${title} - купить продукцию компании в каталоге интернет-аптеки Горздрав, цены, доставка на дом`;
    const readyTitleWithCity = `Продукция ${title} купить в ${activeCityOrRegionDecName}, цены из каталога интернет-аптеки Горздрав, доставка на дом`;
    const readyTitle = cityPrefix ? readyTitleWithCity : readyTitleDefault;
    const descriptionDefault = `Сертифицированная продукция компании ${title}, заказывайте на официальном сайте интернет-аптеки Горздрав. Бесплатная доставка в аптеку рядом с домом.`;
    const descriptionWithCity = `Приобретайте продукцию производителя ${title} с бесплатной доставкой в ближайшую аптеку в ${activeCityOrRegionDecName}. Весь товар сертифицирован.`;
    const description = cityPrefix ? descriptionWithCity : descriptionDefault;

    return {
      title: readyTitle,
      keywords: `Производитель ${title}, ${title}, доставка, купить, бронировать, продажа, Горздрав`,
      description,
      ogTitle: readyTitle,
      ogDescription: description,
      ogUrl: getMetaUrl(pageUrl),
      ...baseMetaLogic(pageUrl),
    };
  },
  ospPage: (
    pageUrl: URL,
    title: string,
    price?: number,
    latinName: string = '',
  ) => {
    const cityStore = useCityStore();
    const { cityPrefix, activeCityOrRegionDecName } = cityStore;

    const readyTitleDefault = `${title} инструкция по применению, цена на ${latinName || title} - купить в ${activeCityOrRegionDecName} от ${price} руб, недорого, отзывы. Доставка на дом и в аптеки Горздрав`;
    const readyTitleWithCity = `${title} купить в ${activeCityOrRegionDecName}, цена на ${latinName || title}, недорого заказать в интернет-аптеке, инструкция по применению, состав, доставка на дом, отзывы`;
    const readyTitle = cityPrefix ? readyTitleWithCity : readyTitleDefault;
    const descriptionDefault = `Купить препарат ${title} от ${price} руб в интернет-аптеке «Горздрав» ⭐. Большой выбор лекарств, низкие цены, бесплатная доставка в ближайшую аптеку или на дом.`;
    const descriptionWithCity = `Купить ${title} от ${price} руб в интернет-аптеке Горздрав в ${activeCityOrRegionDecName}. Большой выбор препаратов по низким ценам на сайте аптеки «Горздрав», доставка на дом. Сделать заказ можно на сайте или по номеру телефона ☎.`;
    const description = cityPrefix ? descriptionWithCity : descriptionDefault;

    return {
      title: readyTitle,
      keywords: `${title} инструкция по применению, цена, аналоги, показания, совместимость, отзывы, аптека Горздрав`,
      description,
      ogImage: '/seo/gz/snippet.jpg',
      ogTitle: readyTitle,
      ogDescription: description,
      ogUrl: getMetaUrl(pageUrl),
      ...baseMetaLogic(pageUrl),
    };
  },

  ospPageAnalog: (pageUrl: URL, title: string, price?: number) => {
    const cityStore = useCityStore();
    const { cityPrefix, activeCityOrRegionDecName } = cityStore;

    const readyTitleDefault = `${title} аналоги, купить дешевые заменители в интернет-аптеке, доставка по ${activeCityOrRegionDecName}`;
    const readyTitleWithCity = `Дешевые аналоги ${title} в ${activeCityOrRegionDecName}, купить заменители препаратов в интернет-аптеке, цены, доставка`;
    const readyTitle = cityPrefix ? readyTitleWithCity : readyTitleDefault;

    const descriptionDefault = `Цены на аналоги товара ${title} в сети аптек Горздрав в ${activeCityOrRegionDecName}. Оформите доставку заменителя ${title} в любую удобную для Вас аптеку!`;
    const descriptionWithCity = `Все аналоги товара ${title} в интернет-аптеке Горздрав. Бесплатная доставка в удобную для Вас аптеку в ${activeCityOrRegionDecName}. Большой выбор лекарств.`;
    const description = cityPrefix ? descriptionWithCity : descriptionDefault;
    return {
      title: readyTitle,
      keywords: `${title} инструкция по применению, цена, аналоги, показания, совместимость, отзывы, аптека Горздрав`,
      description,
      ogImage: '/seo/gz/snippet.jpg',
      ogTitle: readyTitle,
      ogDescription: description,
      ogUrl: getMetaUrl(pageUrl),
      ...baseMetaLogic(pageUrl),
    };
  },
  ospInstructionPage: (pageUrl: URL, productTitle: string) => {
    const readyTitle = `${productTitle}: инструкция по применению, описание, состав, показания, противопоказания`;
    const description = `Читайте инструкцию по применению препарата ${productTitle} на сайте интернет-аптеки «Горздрав»: состав, побочные действия, показания, противопоказания. Бесплатная доставка.`;

    return {
      title: readyTitle,
      description,
      ogImage: '/seo/gz/snippet.jpg',
      ogTitle: readyTitle,
      ogDescription: description,
      ogUrl: getMetaUrl(pageUrl),
      ...baseMetaLogic(pageUrl),
    };
  },
  manufacturerPage: (pageUrl: URL) => {
    return {
      title: 'Список лекарств по производителям, доставка в ближайшую аптеку',
      keywords: 'Бренды, производители, доставка, купить, бронировать, продажа',
      description:
        'Полный список лекарств по производителям, удобная группировка, алфавитный указатель, доставка в любую аптеку сети Горздрав.',
      ogImage: '/seo/gz/snippet.jpg',
      ...baseMetaLogic(pageUrl),
    };
  },
  mnnPage: (pageUrl: URL) => {
    return {
      title: 'Лекарства по действующему веществу (МНН)',
      keywords: 'Действующие вещества, доставка, купить, бронировать, продажа',
      description:
        'Полный список МНН от аптеки Горздав, доставка лекарств в ближайшую аптеку, удобная группировка по действующему веществу.',
      ogImage: '/seo/gz/snippet.jpg',
      ...baseMetaLogic(pageUrl),
    };
  },
  mnnCatalogPage: (pageUrl: URL, title: string) => {
    const cityStore = useCityStore();
    const city = cityStore.formTitleWithCity('', true);
    let readyTitle = `Препараты с действующим веществом ${title} (МНН), купить лекарства в ${city} в интернет-аптеке, доставка на дом, каталог цен`;
    let description = `Купить лекарственные препараты с действующим веществом ${title} (МНН) в каталоге интернет-аптеки Горздрав, бесплатная доставка лекарств в ближайшую аптеку и на дом.`;

    if (!cityStore.isDefaultRegion) {
      readyTitle = `Купить препараты с действующим веществом ${title} (МНН) в ${city}, цена лекарства в интернет-аптеке, доставка в ближайшую аптеку`;
      description = `Купить препараты с действующим веществом ${title} (МНН) в ${city} в интернет-аптеке Горздрав: низкие цены, все лекарства сертифицированы, быстрая доставка в ближайшую аптеку.`;
    }

    return {
      title: readyTitle,
      description,
      ogImage: '/seo/gz/snippet.jpg',
      keywords: `Действующие вещества, ${title}, доставка, купить, бронировать, продажа`,
      ogTitle: readyTitle,
      ogDescription: description,
      ogUrl: getMetaUrl(pageUrl),
      ...baseMetaLogic(pageUrl),
    };
  },
  howToOrderPage: (pageUrl: URL) => {
    return {
      title: 'Как сделать заказ',
      description:
        'Узнайте, как забронировать товары или сделать интернет-заказ. Вы можете купить лекарственные средства, найти подробные инструкции по применению и отзывы о препаратах на сайте сети аптек «Горздрав».',
      ogImage: '/seo/gz/snippet.jpg',
      ...baseMetaLogic(pageUrl),
    };
  },
  warrantyPage: (pageUrl: URL) => {
    return {
      title: 'Гарантия на товары в интернет-аптеке Горздрав',
      description:
        'Гарантийный срок, с какого момента начинается гарантия на товары в интернет-аптеке «Горздрав».',
      ogImage: '/seo/gz/snippet.jpg',
      ...baseMetaLogic(pageUrl),
    };
  },
  licensesPage: (pageUrl: URL) => {
    return {
      title: 'Лицензии на осуществление фармацевтической деятельности',
      description: 'Лицензии на осуществление фармацевтической деятельности',
      ogImage: '/seo/gz/snippet.jpg',
      ...baseMetaLogic(pageUrl),
    };
  },
  faqPage: (pageUrl: URL) => {
    return {
      title: 'Вопрос-Ответ',
      description:
        'Ознакомьтесь с ответами на самые частые вопросы о товарах сети аптек «Горздрав». Узнайте об условиях оформления заказа, оплате и сроках доставки на нашем сайте.',
      ...baseMetaLogic(pageUrl),
    };
  },
  deliveryPage: (pageUrl: URL) => {
    return {
      title:
        'Доставка лекарств курьером на дом, заказать лекарства с доставкой в ближайшую аптеку через интернет',
      description:
        '✈ Заказать лекарства в интернет-аптеке Горздрав с доставкой на дом ✔ Доставка лекарств из аптеки курьером в день заказа по Москве.',
      ...baseMetaLogic(pageUrl),
    };
  },
  posovetudermatologa: (pageUrl: URL) => {
    return {
      title: 'Посоветудерматолога',
      ...baseMetaLogic(pageUrl),
    };
  },
  pravilaProgrammyPage: (pageUrl: URL) => {
    return {
      title: 'Программа лояльности. Выгода до 50% с бонусной картой',
      description:
        'Экономьте с картой клуба. Бонусы за все заказы, списывайте баллы и получайте скидку',
      ...baseMetaLogic(pageUrl),
    };
  },
  termsandconditionsPage: (pageUrl: URL) => {
    return {
      title: 'Сервисные условия',
      ...baseMetaLogic(pageUrl),
    };
  },
  polzovatelskoeSoglashenie: (pageUrl: URL) => {
    return {
      title: 'Пользовательское соглашение',
      description: 'Пользовательское соглашение',
      ...baseMetaLogic(pageUrl),
    };
  },
  privacyPolicy: (pageUrl: URL) => {
    return {
      title: 'Политика конфиденциальности',
      description: 'Политика конфиденциальности',
      ...baseMetaLogic(pageUrl),
    };
  },
  partnersPage: (pageUrl: URL) => {
    return {
      title: 'Партнеры',
      description:
        'Узнайте о скидках по картам партнёров. Актуальные акции и спецпредложения на сайте сети аптек «Горздрав».',
      ...baseMetaLogic(pageUrl),
    };
  },
  promotionsPage: (pageUrl: URL) => {
    return {
      title: 'Бонусная программа «Горздрав». Акции',
      description:
        'Краткая и понятная инструкция заказа товаров в сети аптек «ГОРЗДРАВ» на официальном сайте. У нас вы можете купить лекарства по доступной цене, а также найти подробные инструкции по применению и отзывы о препаратах.',
      ...baseMetaLogic(pageUrl),
    };
  },
  promotionListPage: (pageUrl: URL) => {
    const title = 'Акции и скидки от интернет-аптеки Горздрав';
    const description =
      'Товары по акции от интернет-аптеки Горздрав, низкие цены, срок акций ограничен, спешите оформить заказ!';

    return {
      title,
      description,
      keywords: 'Акции',
      ogTitle: title,
      ogDescription: description,
      ogImage: '/seo/gz/snippet.jpg',
      ogUrl: getMetaUrl(pageUrl),
      ...baseMetaLogic(pageUrl),
    };
  },
  promotionIdPage: (pageUrl: URL, pageTitle: string) => {
    const title = `${pageTitle}: скидки и акции в Москве, низкие цены в интернет-аптеке Горздрав`;
    const description = `${pageTitle}: акция от аптеки Горздрав, спешите, предложение ограничено!`;

    return {
      title,
      description,
      keywords: 'Акции',
      ogTitle: title,
      ogDescription: description,
      ogImage: '/seo/gz/snippet.jpg',
      ogUrl: getMetaUrl(pageUrl),
      ...baseMetaLogic(pageUrl),
    };
  },
  benefitsPage: (pageUrl: URL) => {
    return {
      title: 'Выгоды с картой «Горздрав»',
      description:
        'Узнайте о выгодах с картой «Горздрав». Условия, преимущества и способы накопления бонусов в нашей сети аптек.',
      ...baseMetaLogic(pageUrl),
    };
  },
  club6Page: (pageUrl: URL) => {
    return {
      title: 'Бонусная программа «Горздрав». Правила программы',
      ...baseMetaLogic(pageUrl),
    };
  },
  faqCertificatesPage: (pageUrl: URL) => {
    return {
      title: 'Вопрос-ответ',
      ...baseMetaLogic(pageUrl),
    };
  },
  promoBonusPages: (pageUrl: URL) => {
    return {
      title: 'Горздрав',
      ...baseMetaLogic(pageUrl),
    };
  },
  loyaltyProgram: (pageUrl: URL) => {
    return {
      title: 'Бонусная карта Горздрав. Условия программы лояльности.',
      description:
        'Получай бонусы с ценопонижающей бонусной картой. Участвовать в программе лояльности Горздрав.',
      ogImage: '/seo/gz/snippet.jpg',
      ...baseMetaLogic(pageUrl),
    };
  },
  orderId: (pageUrl: URL) => {
    return {
      title: 'Информация о заказе',
      ...baseMetaLogic(pageUrl),
    };
  },
  aboutUsPage: (pageUrl: URL) => {
    return {
      title: 'О компании',
      description:
        'Узнайте о преимуществах и реквизитах нашей компании. Вы можете купить лекарственные средства, найти подробные инструкции по применению и отзывы о препаратах на сайте интернет-аптеки «Горздрав».',
      ...baseMetaLogic(pageUrl),
    };
  },
  thanksForOrder: (pageUrl: URL) => {
    return {
      title: 'Заказ оформлен. Аптека Горздрав',
      ...baseMetaLogic(pageUrl),
    };
  },
  mobileAppPage: (pageUrl: URL) => {
    return {
      title: 'Мобильное приложение Горздрав - скачать на официальном сайте',
      description:
        'Скачать мобильное приложение Горздрав для IOS и Android с официального сайта интернет-аптеки Горздрав.',
      ...baseMetaLogic(pageUrl),
    };
  },
  advertisingPlacementPage: (pageUrl: URL) => {
    return {
      title: 'Размещение рекламы',
      description:
        'Широкий набор инструментов для продвижения товаров. Узнайте о размещении рекламы в сети аптек «Горздрав».',
      ...baseMetaLogic(pageUrl),
    };
  },
  homePage: (pageUrl: URL) => {
    const cityStore = useCityStore();
    const city = cityStore.formTitleWithCity('', true);

    return {
      title: `Интернет-аптека Горздрав: купить лекарства по низким ценам в ${city}, наличие и поиск препаратов в онлайн аптеке на официальном сайте`,
      description: `Горздрав — поиск лекарств в ${city}. Вы можете купить лекарственные средства, найти подробные инструкции по применению и отзывы о препаратах. Весь товар сертифицирован.`,
      ...baseMetaLogic(pageUrl),
    };
  },
  articleListPage: (pageUrl: URL) => {
    const title = 'Статьи';
    const description = 'Статьи';

    return {
      title,
      description,
      keywords: 'Статьи',
      ogTitle: title,
      ogDescription: description,
      ogImage: '/seo/gz/snippet.jpg',
      ogUrl: getMetaUrl(pageUrl),
      ...baseMetaLogic(pageUrl),
    };
  },
  articleIdPage: (pageUrl: URL, title: string) => {
    const description = 'Статьи';

    return {
      title,
      description,
      keywords: 'Статьи',
      ogTitle: title,
      ogDescription: description,
      ogImage: '/seo/gz/snippet.jpg',
      ogUrl: getMetaUrl(pageUrl),
      ...baseMetaLogic(pageUrl),
    };
  },
  vacationsPage: (pageUrl: URL) => {
    return {
      title:
        'Фармацевт вакансии в Москве, провизор в аптеке ГОРЗДРАВ, работа фармацевтом',
      description:
        'Узнайте о вакансиях в крупнейшей фармацевтической розничной сети «Горздрав». Приглашаем кандидатов на позиции фармацевт и провизор.',
      ...baseMetaLogic(pageUrl),
    };
  },
  topManagersPage: (pageUrl: URL) => {
    return {
      title: 'Топ-менеджмент',
      ...baseMetaLogic(pageUrl),
    };
  },
  newsPage: (pageUrl: URL) => {
    const title = 'Новости';
    return {
      title,
      ogTitle: title,
      ogImage: '/seo/gz/snippet.jpg',
      ogUrl: getMetaUrl(pageUrl),
      ...baseMetaLogic(pageUrl),
    };
  },
  newsIdPage: (pageUrl: URL, title: string) => {
    const description = `${title} – читайте последние новости компании ГОРЗДРАВ. Не упустите выгодные предложения!`;
    return {
      title,
      description,
      ogTitle: title,
      ogDescription: description,
      ogImage: '/seo/gz/snippet.jpg',
      ogUrl: getMetaUrl(pageUrl),
      ...baseMetaLogic(pageUrl),
    };
  },
  searchPage: (pageUrl: URL, param: string) => {
    const title = `Поиск ${param}`;
    return {
      title,
      ogTitle: title,
      ogImage: '/seo/gz/snippet.jpg',
      ogUrl: getMetaUrl(pageUrl),
      keywords: param,
      description: `Search results for ${param} on Горздрав`,
      ...baseMetaLogic(pageUrl),
    };
  },
  aptekiIdPage: (pageUrl: URL, pharmacy: ILocalStore) => {
    const title = `${pharmacy.name} ${pharmacy.address}: время работы, телефон, адрес на карте`;
    const cityStore = useCityStore();
    const city = cityStore.formTitleWithCity('', true);

    return {
      title,
      ogTitle: title,
      ogImage: '/seo/gz/snippet.jpg',
      ogUrl: getMetaUrl(pageUrl),
      keywords: `${city}, Россия`,
      description: title,
      ogDescription: title,
      ...baseMetaLogic(pageUrl),
    };
  },
  lk: (pageUrl: URL) => {
    return {
      title: 'Личные данные',
      ...baseMetaLogic(pageUrl),
    };
  },
  myOrders: (pageUrl: URL) => {
    return {
      title: 'История заказов',
      ...baseMetaLogic(pageUrl),
    };
  },
  cookiesPage: (pageUrl: URL) => {
    return {
      title: 'Горздрав',
      ...baseMetaLogic(pageUrl),
    };
  },
  contactsPage: (pageUrl: URL) => {
    return {
      title: 'Контактные данные',
      description:
        'Контактная информация о компании Горздрав: юридическая информация, телефоны для справки, адрес электронной почты.',
      ...baseMetaLogic(pageUrl),
    };
  },
  brainmaxPage: (pageUrl: URL) => {
    return {
      title: 'Брейнмакс',
      ...baseMetaLogic(pageUrl),
    };
  },
  evalarLab: (pageUrl: URL) => {
    return {
      title: 'Evalar Laboratory',
      ...baseMetaLogic(pageUrl),
    };
  },
  vichy: (pageUrl: URL) => {
    return {
      title: 'VICHY',
      ...baseMetaLogic(pageUrl),
    };
  },
  eucerin: (pageUrl: URL) => {
    return {
      title: 'Eucerin',
      ...baseMetaLogic(pageUrl),
    };
  },
  kalinaPharm: (pageUrl: URL) => {
    return {
      title: 'Калина Фарм',
      ...baseMetaLogic(pageUrl),
    };
  },
  laRochePosay: (pageUrl: URL) => {
    return {
      title: 'La Roche-Posay',
      ...baseMetaLogic(pageUrl),
    };
  },
  dermakosmetika: (pageUrl: URL) => {
    return {
      title: 'Дермакосметика',
      ...baseMetaLogic(pageUrl),
    };
  },
  vitaMarket: (pageUrl: URL) => {
    return {
      title: 'VitaMarket',
      ...baseMetaLogic(pageUrl),
    };
  },
  certificates: (pageUrl: URL) => {
    return {
      title: 'Подарочные сертификаты',
      ...baseMetaLogic(pageUrl),
    };
  },
  questionsAnswers: (pageUrl: URL) => {
    return {
      title: 'Вопрос-ответ',
      ...baseMetaLogic(pageUrl),
    };
  },
  nutricia: (pageUrl: URL) => {
    return {
      title: 'Nutricia',
      ...baseMetaLogic(pageUrl),
    };
  },
  zdorovieZhkt: (pageUrl: URL) => {
    return {
      title: 'Здоровье ЖКТ',
      ...baseMetaLogic(pageUrl),
    };
  },
  nikorette: (pageUrl: URL) => {
    return {
      title: 'Никоретте',
      description:
        'Никоретте — линейка препаратов никотинзаместительной терапии для борьбы с тягой к курению',
      ...baseMetaLogic(pageUrl),
    };
  },
  otProstudyIGrippa: (pageUrl: URL) => {
    return {
      title: 'От простуды и гриппа',
      ...baseMetaLogic(pageUrl),
    };
  },
  aptekiMap: (pageUrl: URL) => {
    return {
      title: 'Аптеки Горздрав на карте',
      ogTitle: 'Аптеки Горздрав на карте',
      ogDescription: 'Аптеки Горздрав на карте',
      ogUrl: getMetaUrl(pageUrl),
      ...baseMetaLogic(pageUrl),
    };
  },
  aptekiMetro: (pageUrl: URL) => {
    const cityStore = useCityStore();
    const city = cityStore.formTitleWithCity('', true);

    return {
      title: `Аптеки по станциям метро в ${city}`,
      ogTitle: 'Аптеки Горздрав на карте',
      ogDescription: 'Аптеки Горздрав на карте',
      ogUrl: getMetaUrl(pageUrl),
      ...baseMetaLogic(pageUrl),
    };
  },
  aptekiList: (pageUrl: URL) => {
    return {
      title: 'Аптеки Горздрав на карте',
      ogImage: '/seo/366/snippet.jpg',
      ogTitle: 'Аптеки Горздрав на карте',
      ogDescription: 'Аптеки Горздрав на карте',
      ogUrl: getMetaUrl(pageUrl),
      ...baseMetaLogic(pageUrl),
    };
  },
  provitalEnergy: (pageUrl: URL) => {
    const cityStore = useCityStore();
    const { activeCityOrRegionDecName } = cityStore;

    const title = 'Провитал Энерджи';

    return {
      title,
      description: `Купить ${title} в интернет-аптеке Горздрав в ${activeCityOrRegionDecName}. Большой выбор препаратов по низким ценам на сайте аптеки «Горздрав», доставка на дом. Сделать заказ можно на сайте или по номеру телефона ☎`,
      ...baseMetaLogic(pageUrl),
    };
  },
  artra: (pageUrl: URL) => {
    return {
      title: 'ARTRA',
      ...baseMetaLogic(pageUrl),
    };
  },
  kontaktnyeLinzi: (pageUrl: URL) => {
    return {
      title:
        'Контактные линзы: однодневные, плановой замены, цветные – интернет-аптека Горздрав',
      description:
        'Контактные линзы в интернет-аптеке Горздрав: однодневные, плановой замены и цветные. Удобный подбор, актуальные цены, быстрая доставка или самовывоз из аптеки',
      ...baseMetaLogic(pageUrl),
    };
  },
};
const seo = {
  [THEME.THIRTY_SIX_SIX]: {
    productPage: (
      pageUrl: URL,
      title: string,
      file: FileDto | null,
      price?: number,
      code?: string,
      available?: boolean,
      seoDescription?: string,
    ) => {
      const cityStore = useCityStore();
      const { cityPrefix, activeCityOrRegionDecName } = cityStore;

      const readyTitleDefault = `${title} купить по цене ${price ?? 0} руб в ${activeCityOrRegionDecName}, аналоги, заказать лекарство в интернет-аптеке: инструкция по применению, доставка на дом`;
      const readyTitleWithCity = `${title} (${code}) купить в ${activeCityOrRegionDecName}, цена от ${price ?? 0} руб, заказать в интернет-аптеке, инструкция по применению, доставка лекарств на дом`;
      const readyTitle = cityPrefix ? readyTitleWithCity : readyTitleDefault;
      const descriptionDefault = `Купить ${title} ${code} по цене ${price} руб в интернет аптеке 36,6, инструкция по применению, все товары сертифицированы, всегда в наличии, аналоги. ✅ Доставим на дом и в ближайшую аптеку.`;
      const descriptionWithCity = `Покупайте ${title} в сети аптек 36,6 в ${activeCityOrRegionDecName}. Доставка в ближайшую аптеку и на дом. Выгодная стоимость, удобные формы оплаты, подробная инструкция по применению.`;
      const description =
        seoDescription ||
        (cityPrefix ? descriptionWithCity : descriptionDefault);

      const formattedPrice = formatCurrencyWithName(price || 0);
      const titleWithPrice = `${title} купить по цене ${formattedPrice}`;

      return {
        title: readyTitle,
        keywords: available
          ? `${title}, доставка, купить, бронировать, продажа, интернет аптека, 36,6`
          : '',
        description,
        ogImage: getPoster(file),
        ogTitle: titleWithPrice,
        ogDescription: description,
        ogUrl: getMetaUrl(pageUrl),
        ...baseMetaLogic(pageUrl),
      };
    },
    categoryPage: (
      pageUrl: URL,
      title: string,
      decName?: string,
      minPrice?: number,
      manufacturer?: string,
      productForm?: string,
      prescription?: string,
      activeIngredientText?: string,
      pagination?: AbstractPagination,
    ) => {
      const cityStore = useCityStore();
      const city = cityStore.formTitleWithCity('', true);
      const { isDefaultRegion, activeCityOrRegionDecName } = cityStore;

      let readyTitle = '';
      let description = '';

      if (
        (!manufacturer || !manufacturer.length) &&
        (!productForm || !productForm.length) &&
        (!prescription || !prescription.length)
      ) {
        const readyTitleDefault = `${title} купить по низкой цене ${city} в интернет аптеке, недорого, доставка лекарств`;
        const readyTitleWithCity = `${title} в ${activeCityOrRegionDecName} купить в интернет-аптеке, цена от ${minPrice} руб, имеется доставка`;
        const descriptionDefault = `Заказывайте ${title} с доставкой в ближайшую для вас аптеку 36,6 в ${city}. Широкий ассортимент, скидки и подарки за покупку!`;
        const descriptionWithCity = `Приобретайте ${title} в интернет-аптеке 36,6. Бесплатная доставка в аптеку рядом с Вашим домом. Обязательно читайте инструкцию по применению!`;

        readyTitle = !isDefaultRegion ? readyTitleWithCity : readyTitleDefault;
        description = !isDefaultRegion
          ? descriptionWithCity
          : descriptionDefault;
      } else {
        const prescriptionClean = prescription
          ? prescription.replace(/[()]/g, '')
          : '';
        const reManufacturer = manufacturer?.replace(
          /^от\s+(.+)$/,
          'от производителя $1',
        );

        let titleStr = `Купить ${title}`;
        if (activeIngredientText) titleStr += ` ${activeIngredientText}`;
        if (prescriptionClean) titleStr += ` ${prescriptionClean}`;
        if (productForm) titleStr += `: ${productForm}`;
        if (reManufacturer) titleStr += ` ${reManufacturer}`;
        titleStr += `, цены, заказать в аптеке 36,6 в ${activeCityOrRegionDecName}`;
        readyTitle = titleStr;

        let descStr = title;
        if (activeIngredientText) descStr += ` ${activeIngredientText}`;
        if (productForm) descStr += ` ${productForm}`;
        if (reManufacturer) descStr += ` ${reManufacturer}`;
        descStr += `, купить`;
        if (prescriptionClean) descStr += ` ${prescriptionClean}`;
        descStr += ` в интернет-аптеке 36,6 с доставкой на дом, наличие всех сертификатов, бесплатный резерв в ближайшей аптеке в ${activeCityOrRegionDecName}. Сезонные акции и скидки!`;
        description = descStr;
      }

      // Если просматриваем внутреннюю страницу, меняем тайтл
      if (pagination?.currentPage && pagination?.currentPage > 1) {
        readyTitle = `${isDefaultRegion ? title : `${title} в ${activeCityOrRegionDecName}`} | Страница ${pagination.currentPage}`;
      }

      const cleanString = (str: string) =>
        str
          .replace(/\s+/g, ' ')
          .replace(/\s*,\s*/g, ', ')
          .replace(/36,\s*6/g, '36,6')
          .trim();

      return {
        title: cleanString(readyTitle),
        keywords: `${cleanString(description)}, купить, цена, ${city}, аптека, доставка`,
        description: cleanString(description),
        ogTitle: readyTitle,
        ogDescription: description,
        ogUrl: getMetaUrl(pageUrl),
        ...baseMetaLogic(pageUrl),
      };
    },
    manufacturerCatalogPage: (pageUrl: URL, title: string) => {
      const cityStore = useCityStore();
      const city = cityStore.formTitleWithCity('', true);

      const readyTitleDefault = `${title}: каталог продукции с ценами, купить в ${city} товары производителя ${title} на официальном сайте аптеки 36,6, доставка на дом`;
      const readyTitleWithCity = `Цены на продукцию ${title} в ${cityStore.activeCityOrRegionDecName}, купить с доставкой в аптеку или домой`;
      const readyTitle = !cityStore.isDefaultRegion
        ? readyTitleWithCity
        : readyTitleDefault;
      const descriptionDefault = `Интернет-аптека 36,6 предлагает широкий ассортимент продукции ${title}. Выбирайте ближайшую к Вам аптеку и оформляйте доставку бесплатно.`;
      const descriptionWithCity = `Полный каталог продукции ${title} от интернет-аптеки 36,6 в ${cityStore.activeCityOrRegionDecName}. Доступные цены, кратчайшие сроки доставки, сервис 24-7 ☏.`;
      const description = !cityStore.isDefaultRegion
        ? descriptionWithCity
        : descriptionDefault;

      return {
        title: readyTitle,
        keywords: `Производитель ${title}, ${title}, доставка, купить, бронировать, продажа, интернет-аптека, 36.6`,
        description,
        ogTitle: readyTitle,
        ogDescription: description,
        ogUrl: getMetaUrl(pageUrl),
        ...baseMetaLogic(pageUrl),
      };
    },
    ospPage: (
      pageUrl: URL,
      title: string,
      price?: number,
      latinName: string = '',
    ) => {
      const cityStore = useCityStore();
      const { cityPrefix, activeCityOrRegionDecName } = cityStore;

      const readyTitleDefault = `${title} купить, цена на ${latinName || title} в ${activeCityOrRegionDecName} от ${price} руб., недорого, инструкция по применению, доставка в аптеку и на дом, отзывы`;
      const readyTitleWithCity = `${title} купить в ${activeCityOrRegionDecName}, инструкция по применению, цены на ${latinName || title}, доставка в аптеку и на дом, отзывы`;
      const readyTitle = cityPrefix ? readyTitleWithCity : readyTitleDefault;
      const descriptionDefault = `${title} (${latinName || title}) купить в ${activeCityOrRegionDecName} в интернет-аптеке 36,6. ✔Бесплатная доставка лекарств в любую из сети аптек 36,6.`;
      const descriptionWithCity = `Покупайте ${title} в ${activeCityOrRegionDecName} с бесплатной доставкой на дом и в ближайшую аптеку 36,6, действуют ежедневные акции и скидки. Ознакомьтесь с инструкцией по применению, составом и аналогами товара.`;
      const description = cityPrefix ? descriptionWithCity : descriptionDefault;

      return {
        title: readyTitle,
        keywords: `${title} купить цена в ${activeCityOrRegionDecName} инструкция по применению отзывы.`,
        description,
        ogImage: '/seo/366/snippet.jpg',
        ogTitle: readyTitle,
        ogDescription: description,
        ogUrl: getMetaUrl(pageUrl),
        ...baseMetaLogic(pageUrl),
      };
    },
    ospPageAnalog: (pageUrl: URL, title: string, price?: number) => {
      const cityStore = useCityStore();
      const { cityPrefix, activeCityOrRegionDecName } = cityStore;

      const readyTitleDefault = `Аналоги ${title} – купить в ${activeCityOrRegionDecName}, цены на дешевые заменители, доставка в аптеку`;
      const readyTitleWithCity = `Дешевые аналоги ${title}, купить заменители по цене от ${price} руб в ${activeCityOrRegionDecName}, доставка в аптеку`;
      const readyTitle = cityPrefix ? readyTitleWithCity : readyTitleDefault;

      const descriptionDefault = `Купить аналоги для ${title}, у нас Вы можете подобрать более дешевый заменитель для ${title}, оформить доставку в любую аптеку 36,6 в ${activeCityOrRegionDecName}.`;
      const descriptionWithCity = `Аналоги для ${title} в ${activeCityOrRegionDecName} от сети аптек 36,6. Бесплатно доставим заказ в ближайшую аптеку 36,6. Имеется скидочная программа.`;
      const description = cityPrefix ? descriptionWithCity : descriptionDefault;
      return {
        title: readyTitle,
        keywords: `${title} инструкция по применению, цена, аналоги, показания, совместимость, отзывы, аптека Горздрав`,
        description,
        ogImage: '/seo/gz/snippet.jpg',
        ogTitle: readyTitle,
        ogDescription: description,
        ogUrl: getMetaUrl(pageUrl),
        ...baseMetaLogic(pageUrl),
      };
    },
    ospInstructionPage: (pageUrl: URL, productTitle: string) => {
      const readyTitle = `${productTitle} - Инструкция по применению, показания, состав, противопоказания, побочные действия`;
      const description = `Инструкция по применению для ${productTitle}: показания, способы применения, состав и прочая информация о товаре. Заказывайте лекарства в сети аптек 36,6.`;

      return {
        title: readyTitle,
        description,
        ogImage: '/seo/366/snippet.jpg',
        ogTitle: readyTitle,
        ogDescription: description,
        ogUrl: getMetaUrl(pageUrl),
        ...baseMetaLogic(pageUrl),
      };
    },
    manufacturerPage: (pageUrl: URL) => {
      return {
        title: 'Производители лекарственных средств',
        keywords:
          'Бренды, производители, доставка, купить, бронировать, продажа',
        description:
          'Бренды, производители лекарственных препаратов для профилактики разных заболеваний - интернет-аптека',
        ogImage: '/seo/366/snippet.jpg',
        ...baseMetaLogic(pageUrl),
      };
    },
    mnnPage: (pageUrl: URL) => {
      return {
        title:
          'Действующие вещества лекарственных средств купить с доставкой до аптеки',
        keywords:
          'Действующие вещества, доставка, купить, бронировать, продажа',
        description:
          'Действующие вещества разнообразных лекарственных препаратов для профилактики разных заболеваний - интернет-аптека',
        ogImage: '/seo/366/snippet.jpg',
        ...baseMetaLogic(pageUrl),
      };
    },
    mnnCatalogPage: (pageUrl: URL, title: string) => {
      const cityStore = useCityStore();
      const city = cityStore.formTitleWithCity('', true);
      let readyTitle = `Препараты с действующим веществом ${title} (МНН), купить лекарства в ${city}, цены, доставка в аптеку и на дом`;
      let description = `Широкий ассортимент лекарственных препаратов с действующим веществом ${title} (МНН) интернет-аптеки 36,6. Доставка лекарств на дом или в ближайшую аптеку.`;

      if (!cityStore.isDefaultRegion) {
        readyTitle = `Препараты, содержащие ${title} (МНН), купить средства в ${city}, цены, доставка на дом из интернет-аптеки 36,6`;
        description = `Препараты с действующим веществом ${title} (МНН), доставка на дом и в аптеку 36,6 в ${city}. В сети более 1600 точек продаж, все товары сертифицированы.`;
      }

      return {
        title: readyTitle,
        description,
        keywords: `Действующие вещества, ${title}, доставка, купить, бронировать, продажа`,
        ogTitle: readyTitle,
        ogDescription: description,
        ogUrl: getMetaUrl(pageUrl),
        ...baseMetaLogic(pageUrl),
      };
    },
    howToOrderPage: (pageUrl: URL) => {
      return {
        title: 'Как сделать заказ',
        description:
          'Подробная инструкция по оформлению заказа на сайте 36,6. Заказать товар можно на сайте или по телефону, доставим товар в аптеку рядом с домом.',
        ogImage: '/seo/366/snippet.jpg',
        ...baseMetaLogic(pageUrl),
      };
    },
    faqPage: (pageUrl: URL) => {
      return {
        title: 'Вопрос-Ответ',
        description:
          'Ознакомьтесь с ответами на самые частые вопросы о товарах сети аптек «Горздрав». Узнайте об условиях оформления заказа, оплате и сроках доставки на нашем сайте.',
        ...baseMetaLogic(pageUrl),
      };
    },
    deliveryPage: (pageUrl: URL) => {
      return {
        title:
          'Правила доставки заказа, условия оформления доставок в интернет-аптеке 36,6',
        description:
          'Подробная информация об условиях доставки лекарственных препаратов и товаров в интернет-аптеке «36,6». Карта с обозначенной зоной доставки по Москве и Московской области.',
        ...baseMetaLogic(pageUrl),
      };
    },
    posovetudermatologa: (pageUrl: URL) => {
      return {
        title: 'Посоветудерматолога',
        ...baseMetaLogic(pageUrl),
      };
    },
    pravilaProgrammyPage: (pageUrl: URL) => {
      return {
        title: 'Программа лояльности 36,6. Выгода до 50% с бонусной картой',
        description:
          'Экономьте с картой клуба 36,6. Бонусы за все заказы, списывайте баллы и получайте скидку',
        ...baseMetaLogic(pageUrl),
      };
    },
    termsandconditionsPage: (pageUrl: URL) => {
      return {
        title: 'Сервисные условия',
        ...baseMetaLogic(pageUrl),
      };
    },
    licensesPage: (pageUrl: URL) => {
      return {
        title: 'Лицензии на осуществление фармацевтической деятельности',
        description: 'Лицензии на осуществление фармацевтической деятельности',
        ogImage: '/seo/366/snippet.jpg',
        ...baseMetaLogic(pageUrl),
      };
    },
    warrantyPage: (pageUrl: URL) => {
      return {
        title: 'Гарантии по обмену и возврату товаров в интернет-аптеке 36,6',
        description:
          'Подробная информация о гарантиях при совершении покупок в интернет-аптеке «36,6». Полный перечень категорий товаров не подлежащих обмену и возврату.',
        ogImage: '/seo/366/snippet.jpg',
        ...baseMetaLogic(pageUrl),
      };
    },
    polzovatelskoeSoglashenie: (pageUrl: URL) => {
      return {
        title: 'Пользовательское соглашение',
        description: 'Пользовательское соглашение',
        ...baseMetaLogic(pageUrl),
      };
    },
    privacyPolicy: (pageUrl: URL) => {
      return {
        title: 'Политика конфиденциальности',
        description: 'Политика конфиденциальности',
        ...baseMetaLogic(pageUrl),
      };
    },
    partnersPage: (pageUrl: URL) => {
      return {
        title: 'Партнеры',
        ...baseMetaLogic(pageUrl),
      };
    },
    promotionsPage: (pageUrl: URL) => {
      return {
        title: 'Акции',
        ...baseMetaLogic(pageUrl),
      };
    },
    promotionListPage: (pageUrl: URL) => {
      const title =
        'Купоны и промокоды на скидку - все акции Интернет-аптеки 36,6';
      const description =
        'Все действующие промокоды и купоны на заказ в Интернет-аптеке 36,6. Актуальные спецпредложения и скидки на сайте 366.ru!';

      return {
        title,
        description,
        keywords: 'Акции',
        ogTitle: title,
        ogDescription: description,
        ogImage: '/seo/366/snippet.jpg',
        ogUrl: getMetaUrl(pageUrl),
        ...baseMetaLogic(pageUrl),
      };
    },
    promotionIdPage: (pageUrl: URL, pageTitle: string) => {
      const title = `${pageTitle}: акция от аптеки 36,6`;
      const description = `${pageTitle} и другие акции от интернет-аптеки 36,6. Не упустите выгодное предложение!`;

      return {
        title,
        description,
        keywords: 'Акции',
        ogTitle: title,
        ogDescription: description,
        ogImage: '/seo/366/snippet.jpg',
        ogUrl: getMetaUrl(pageUrl),
        ...baseMetaLogic(pageUrl),
      };
    },
    benefitsPage: (pageUrl: URL) => {
      return {
        title: 'Выгода',
        ...baseMetaLogic(pageUrl),
      };
    },
    club6Page: (pageUrl: URL) => {
      return {
        title: 'Правила программы',
        ...baseMetaLogic(pageUrl),
      };
    },
    faqCertificatesPage: (pageUrl: URL) => {
      return {
        title: 'Вопрос-ответ',
        ...baseMetaLogic(pageUrl),
      };
    },
    promoBonusPages: (pageUrl: URL) => {
      return {
        title: '366',
        ...baseMetaLogic(pageUrl),
      };
    },
    loyaltyProgram: (pageUrl: URL) => {
      return {
        title: '366',
        ...baseMetaLogic(pageUrl),
      };
    },
    orderId: (pageUrl: URL) => {
      return {
        title: 'Информация о заказе',
        ...baseMetaLogic(pageUrl),
      };
    },
    aboutUsPage: (pageUrl: URL) => {
      return {
        title: 'О компании',
        description:
          'Информация о компании 36,6. В нашей сети более 1600 аптек, свыше 15000 товаров для здоровья, красоты и уходу за телом.',
        ...baseMetaLogic(pageUrl),
      };
    },
    thanksForOrder: (pageUrl: URL) => {
      return {
        title: 'Заказ оформлен. Аптека 36,6',
        ...baseMetaLogic(pageUrl),
      };
    },
    mobileAppPage: (pageUrl: URL) => {
      return {
        title: 'Мобильное приложение 36,6 - аптека в вашем смартфоне',
        description:
          'Установить приложение интернет-аптеки 36,6 на IOS или Android',
        ...baseMetaLogic(pageUrl),
      };
    },
    advertisingPlacementPage: (pageUrl: URL) => {
      return {
        title: 'Размещение рекламы',
        description:
          'Продвижение товаров в Интернете и розничной сети 36,6. По всем вопросам размещения рекламы обращайтесь по адресу 24@366.ru.',
        ...baseMetaLogic(pageUrl),
      };
    },
    homePage: (pageUrl: URL) => {
      const cityStore = useCityStore();
      const city = cityStore.formTitleWithCity('', true);

      return {
        title: `Интернет-аптека в ${city} — поиск и наличие лекарственных средств в сети аптек 36,6, купить лекарства в интернет-аптеке по низким ценам на официальном сайте`,
        description: `Официальный сайт интернет-аптеки 36,6 в ${city} — поиск лекарств онлайн. Аптека 366 — это низкие цены на препараты в ${city}, удобная доставка, большие скидки`,
        ...baseMetaLogic(pageUrl),
      };
    },
    articleListPage: (pageUrl: URL) => {
      const title = 'Статьи';
      const description = 'Статьи';

      return {
        title,
        description,
        keywords: 'Статьи',
        ogTitle: title,
        ogDescription: description,
        ogImage: '/seo/366/snippet.jpg',
        ogUrl: getMetaUrl(pageUrl),
        ...baseMetaLogic(pageUrl),
      };
    },
    articleIdPage: (pageUrl: URL, pageTitle: string) => {
      const title = pageTitle;
      const description = 'Статьи';

      return {
        title,
        description,
        keywords: 'Статьи',
        ogTitle: title,
        ogDescription: description,
        ogImage: '/seo/366/snippet.jpg',
        ogUrl: getMetaUrl(pageUrl),
        ...baseMetaLogic(pageUrl),
      };
    },
    vacationsPage: (pageUrl: URL) => {
      return {
        title:
          'Фармацевт вакансии в Москве, провизор в аптеке 366, работа фармацевтом',
        description:
          'Интернет-аптека 36,6 приглашает кандидатов на позиции Фармацевт/Провизор. Комфортные условия работы и достойная заработная плата.',
        ...baseMetaLogic(pageUrl),
      };
    },
    topManagersPage: (pageUrl: URL) => {
      return {
        title: 'Топ-менеджмент',
        ...baseMetaLogic(pageUrl),
      };
    },
    newsPage: (pageUrl: URL) => {
      const title = 'Новости';
      return {
        title,
        ogTitle: title,
        ogImage: '/seo/366/snippet.jpg',
        ogUrl: getMetaUrl(pageUrl),
        ...baseMetaLogic(pageUrl),
      };
    },
    newsIdPage: (pageUrl: URL, title: string) => {
      const description = `${title} – читайте последние новости компании ГОРЗДРАВ. Не упустите выгодные предложения!`;
      return {
        title,
        description,
        ogTitle: title,
        ogDescription: description,
        ogImage: '/seo/366/snippet.jpg',
        ogUrl: getMetaUrl(pageUrl),
        ...baseMetaLogic(pageUrl),
      };
    },
    searchPage: (pageUrl: URL, param: string) => {
      const title = `Поиск ${param}`;
      return {
        title,
        ogTitle: title,
        ogImage: '/seo/366/snippet.jpg',
        ogUrl: getMetaUrl(pageUrl),
        keywords: param,
        description: `Search results for ${param} on Аптека 36,6`,
        ...baseMetaLogic(pageUrl),
      };
    },
    aptekiIdPage: (pageUrl: URL, pharmacy: ILocalStore) => {
      const title = `${pharmacy.name} ${pharmacy.address}: время работы, телефон, адрес на карте`;
      const cityStore = useCityStore();
      const city = cityStore.formTitleWithCity('', true);

      return {
        title,
        ogTitle: title,
        ogImage: '/seo/366/snippet.jpg',
        ogUrl: getMetaUrl(pageUrl),
        keywords: `${city}, Россия`,
        description: title,
        ogDescription: title,
        ...baseMetaLogic(pageUrl),
      };
    },
    lk: (pageUrl: URL) => {
      return {
        title: 'Личные данные',
        ...baseMetaLogic(pageUrl),
      };
    },
    myOrders: (pageUrl: URL) => {
      return {
        title: 'История заказов',
        ...baseMetaLogic(pageUrl),
      };
    },
    contactsPage: (pageUrl: URL) => {
      return {
        title: 'Контактные данные',
        description:
          'Контактная информация о компании 36,6: юридическая информация, телефоны для справки, адрес электронной почты.',
        ...baseMetaLogic(pageUrl),
      };
    },
    cookiesPage: (pageUrl: URL) => {
      return {
        title: '36,6',
        ...baseMetaLogic(pageUrl),
      };
    },
    brainmaxPage: (pageUrl: URL) => {
      return {
        title: 'Брейнмакс',
        ...baseMetaLogic(pageUrl),
      };
    },
    evalarLab: (pageUrl: URL) => {
      return {
        title: 'Evalar Laboratory',
        ...baseMetaLogic(pageUrl),
      };
    },
    vichy: (pageUrl: URL) => {
      return {
        title: 'VICHY',
        ...baseMetaLogic(pageUrl),
      };
    },
    eucerin: (pageUrl: URL) => {
      return {
        title: 'Эуцерин',
        ...baseMetaLogic(pageUrl),
      };
    },
    kalinaPharm: (pageUrl: URL) => {
      return {
        title: 'Калина Фарм',
        ...baseMetaLogic(pageUrl),
      };
    },
    laRochePosay: (pageUrl: URL) => {
      return {
        title: 'La Roche-Posay',
        ...baseMetaLogic(pageUrl),
      };
    },
    dermakosmetika: (pageUrl: URL) => {
      return {
        title: 'Дермакосметика',
        ...baseMetaLogic(pageUrl),
      };
    },
    vitaMarket: (pageUrl: URL) => {
      return {
        title: 'VitaMarket',
        ...baseMetaLogic(pageUrl),
      };
    },
    certificates: (pageUrl: URL) => {
      return {
        title: 'Подарочные сертификаты',
        ...baseMetaLogic(pageUrl),
      };
    },
    questionsAnswers: (pageUrl: URL) => {
      return {
        title: 'Вопрос-ответ',
        ...baseMetaLogic(pageUrl),
      };
    },
    nutricia: (pageUrl: URL) => {
      return {
        title: 'Nutricia',
        ...baseMetaLogic(pageUrl),
      };
    },
    zdorovieZhkt: (pageUrl: URL) => {
      return {
        title: 'Здоровье ЖКТ',
        ...baseMetaLogic(pageUrl),
      };
    },
    nikorette: (pageUrl: URL) => {
      return {
        title: 'Никоретте',
        description:
          'Никоретте — линейка препаратов никотинзаместительной терапии для борьбы с тягой к курению',
        ...baseMetaLogic(pageUrl),
      };
    },
    otProstudyIGrippa: (pageUrl: URL) => {
      return {
        title: 'От простуды и гриппа',
        ...baseMetaLogic(pageUrl),
      };
    },
    aptekiMap: (pageUrl: URL) => {
      return {
        title: 'Карта аптек',
        ogTitle: 'Карта аптек',
        ogDescription: 'Карта аптек',
        description:
          'Аптеки сети 36,6 на карте, адреса, телефоны аптечных пунктов. У нас можно заказать лекарства с доставкой в удобную для Вас аптеку.',
        ogUrl: getMetaUrl(pageUrl),
        ...baseMetaLogic(pageUrl),
      };
    },
    aptekiMetro: (pageUrl: URL) => {
      const cityStore = useCityStore();
      const city = cityStore.formTitleWithCity('', true);

      return {
        title: `Аптеки в ${city}, разделенные по станциям метро | Аптечная сеть 366`,
        description: `Полный список аптек сети 366 в ${city}, разделённый по станциям метро, выбирайте удобную для Вас аптеку рядом с домом или работой.`,
        ogUrl: getMetaUrl(pageUrl),
        keywords: `Аптеки по станциям метро, ${city}, 36,6`,
        ogImage: '/seo/366/snippet.jpg',
        ...baseMetaLogic(pageUrl),
      };
    },
    aptekiList: (pageUrl: URL) => {
      return {
        title: '36,6',
        ogImage: '/seo/366/snippet.jpg',
        description:
          'Список аптеки сети 36,6: адреса, телефоны аптечных пунктов. У нас можно заказать лекарства с доставкой в удобную для Вас аптеку.',
        ogUrl: getMetaUrl(pageUrl),
        ...baseMetaLogic(pageUrl),
      };
    },
    provitalEnergy: (pageUrl: URL) => {
      const cityStore = useCityStore();
      const { activeCityOrRegionDecName } = cityStore;

      const title = 'Provital Energy';

      return {
        title,
        description: `Покупайте ${title} в ${activeCityOrRegionDecName} с бесплатной доставкой на дом и в ближайшую аптеку 36,6, действуют ежедневные акции и скидки. Ознакомьтесь с инструкцией по применению, составом и аналогами товара`,
        ...baseMetaLogic(pageUrl),
      };
    },
    artra: (pageUrl: URL) => {
      return {
        title: 'ARTRA',
        ...baseMetaLogic(pageUrl),
      };
    },
    kontaktnyeLinzi: (pageUrl: URL) => {
      return {
        title:
          'Контактные линзы: однодневные, плановой замены, цветные – интернет-аптека 36,6',
        description:
          'Контактные линзы в интернет-аптеке 36,6: однодневные, плановой замены и цветные. Удобный подбор, актуальные цены, быстрая доставка или самовывоз из аптеки',
        ...baseMetaLogic(pageUrl),
      };
    },
  },

  [THEME.GZ]: gzSeo,
  [THEME.LOT]: gzSeo,
};

export function getMetaUrl(url: URL, cutQueryParams = true) {
  // const url = useRequestURL();

  if (!cutQueryParams) {
    return url.toString().replace('http://', 'https://');
  }

  const host = url.origin.replace('http://', 'https://');
  const path = url.pathname;

  return `${host}${path}`;
}

// логика для всех страниц
function baseMetaLogic(url: URL) {
  // const url = useRequestURL();
  // белый список query параметром по которому мы определяем индексировать страницу или нет
  const whiteListParams = ['page', 'q', 'text'];
  const paramsList = url.searchParams.keys();
  let countParams = 0;

  // eslint-disable-next-line no-restricted-syntax
  for (const key of paramsList) {
    if (!whiteListParams.includes(key)) {
      countParams += 1;
    }
  }

  // если есть фильтры тогда выключаем
  // if (countParams >= 1) {
  //   return {
  //     robots: 'noindex,nofollow',
  //   };
  // }

  return {
    robots: 'index,follow',
  };
}

const defaultTheme = THEME.THIRTY_SIX_SIX;
export default seo[(import.meta.env.VITE_THEME || defaultTheme) as THEME];
