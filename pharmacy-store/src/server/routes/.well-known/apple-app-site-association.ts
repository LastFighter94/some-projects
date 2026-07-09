export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event);
  const { isDefaultTheme, mindboxEndpointId } = config.public;

  const config366 = {
    applinks: {
      apps: [],
      details: [
        {
          appIDs: [
            'QB28SNANR3.com.platfomni.366',
            'QB28SNANR3.com.platfomni.366.dev',
          ],
          components: [
            { '/': '/', comment: 'Main Opening' },
            { '/': '/p/*', comment: 'Product Card Opening' },
            { '/': '/a/*', comment: 'Short Pharmacy Opening' },
            { '/': '/promotions/*', comment: 'Personal Promo Page Opening' },
            { '/': '/c/*', comment: 'Product Category Listing Opening' },
            { '/': '/cart/', comment: 'Cart Opening' },
            { '/': '/articles/', comment: 'Blog Listing' },
            { '/': '/articles/*', comment: 'Blog Article Detail' },
            { '/': '/my-account/my-profile', comment: 'User Profile' },
            { '/': '/my-account/orders', comment: 'User Orders' },
            { '/': '/my-account/order/*', comment: 'Order Detail' },
            { '/': '/apteki/map/', comment: 'Pharmacy Map' },
            { '/': '/apteki/*', comment: 'Pharmacy Detail' },
            { '/': '/checkout/mixed/reservation', comment: 'Abandoned Cart' },
            { '/': '/mnn/*', comment: 'Catalog opening by mnn' },
            { '/': '/producer/*', comment: 'Catalog opening by manufacturers' },
            { '/': '/referral/*', comment: 'Promocode validating' },
          ],
        },
      ],
    },
  };

  const configGZ = {
    applinks: {
      apps: [],
      details: [
        {
          appIDs: [
            'QB28SNANR3.com.platfomni.gorzdrav',
            'QB28SNANR3.com.platfomni.gorzdrav.dev',
          ],
          components: [
            { '/': '/', comment: 'Main Opening' },
            { '/': '/p/*', comment: 'Product Card Opening' },
            { '/': '/a/*', comment: 'Short Pharmacy Opening' },
            { '/': '/promotions/*', comment: 'Personal Promo Page Opening' },
            { '/': '/category/*', comment: 'Product Category Listing Opening' },
            { '/': '/cart/', comment: 'Cart Opening' },
            { '/': '/blog/', comment: 'Blog Listing' },
            { '/': '/blog/*', comment: 'Blog Article Detail' },
            { '/': '/my-account/my-profile', comment: 'User Profile' },
            { '/': '/my-account/orders', comment: 'User Orders' },
            { '/': '/my-account/order/*', comment: 'Order Detail' },
            { '/': '/apteki/map/', comment: 'Pharmacy Map' },
            { '/': '/apteki/*', comment: 'Pharmacy Detail' },
            { '/': '/checkout/mixed/reservation', comment: 'Abandoned Cart' },
            { '/': '/mnn/*', comment: 'Catalog opening by mnn' },
            {
              '/': '/manufacturers/*',
              comment: 'Catalog opening by manufacturers',
            },
            { '/': '/referral/*', comment: 'Promocode validating' },
          ],
        },
      ],
    },
  };

  return isDefaultTheme ? config366 : configGZ;
});
