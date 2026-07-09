import { THEME } from '@/shared/lib/theme';
import { FileDto } from '@/entities/product';
import { getPoster } from '@/shared/config/shared';
import { ProductCardData } from '@/features/product/card';
import { ImageFormatFromServer } from '@/app/api';

const microMarkupConfig = {
  contactsPage: () => {
    const isGzTheme = import.meta.env.VITE_THEME === THEME.GZ;
    const baseUrl = isGzTheme ? 'https://gorzdrav.org/' : 'https://366.ru/';

    const cfg = `{
       "@context": "https://schema.org",
       "@type": "Organization",
       "name": "Общество с ограниченной ответственностью «АПТЕКА-А.в.е»",
       "email": "feedback@366.ru",
       "url": ${baseUrl},
       "logo": ${baseUrl}/header/${isGzTheme ? 'gz' : '366'}/logo.png,
       "telephone": "+7 (495) 797-63-36",
       "address": {
         "@type": "PostalAddress",
          "addressLocality": "РФ, г. Москва",
          "postalCode": "115093",
          "streetAddress": "ул. Большая Серпуховская, д.48, строение 1"
       },
       "sameAs": [
        'https://vk.com/apteka36i6',
        'https://ok.ru/group/57486618853421',
       ]
      }`;

    return { script: [{ innerHTML: cfg, type: 'application/ld+json' }] };
  },
  catalogPage: (
    name: string,
    products: ProductCardData[],
    decName?: string,
  ) => {
    const isGzTheme = import.meta.env.VITE_THEME === THEME.GZ;
    const description = `В интернет аптеке ${isGzTheme ? 'Горздрав' : '366'} Вы можете купить ${decName || name}. Доставим на дом и в ближайшую аптеку.`;
    const file: FileDto = {
      name: products.length ? products[0].title : '',
      links: {
        [ImageFormatFromServer.ORIGINAL]: products[0]?.poster?.links?.S || '',
      },
    };
    const minPrice = Math.min(
      ...products.map((product) => product.price.value),
    );
    const maxPrice = Math.max(
      ...products.map((product) => product.price.value),
    );

    const cfg = `
        '@context': 'https://schema.org/',
        '@type': 'Product',
        'name': ${decName || name},
        'description': ${description},
        image: ${getPoster(file)},
        offers: {
          '@type': 'AggregateOffer',
          priceCurrency: 'RUB',
          'lowPrice': ${minPrice},
          'highPrice': ${maxPrice},
          'offerCount': ${products.length},
      },`;

    return { script: [{ innerHTML: cfg, type: 'application/ld+json' }] };
  },
  ospPage: (
    name: string,
    products: ProductCardData[],
    minPrice: number,
    maxPrice: number,
  ) => {
    const description = `В интернет аптеке 36,6 Вы можете купить ${name}. Доставим на дом и в ближайшую аптеку.`;
    let file: FileDto | null = null;

    if (products.length && products[0].title) {
      file = {
        name: products[0].title,
        links: {
          [ImageFormatFromServer.ORIGINAL]: products[0]?.poster?.links?.S || '',
        },
      };
    }

    const cfg = `
        '@context': 'https://schema.org/',
        '@type': 'Product',
        'name': ${name},
        'description': ${description},
        image: ${file ? '' : getPoster(file)},
        offers: {
          '@type': 'AggregateOffer',
          priceCurrency: 'RUB',
          'lowPrice': ${minPrice},
          'highPrice': ${maxPrice},
          'offerCount': ${products.length},
      },`;

    return { script: [{ innerHTML: cfg, type: 'application/ld+json' }] };
  },
};

export default microMarkupConfig;
