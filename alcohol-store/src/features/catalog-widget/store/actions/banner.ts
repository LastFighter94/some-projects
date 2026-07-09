import type { BannerFromServer } from '~/entities/banner';
import type { CatalogActiveBanners } from '~/features/catalog-widget/store/model.ts';

export const catalogWidgetBannerStoreActions = {
  getActiveBanners,
};

function getActiveBanners(
  { from, to, step }: { from: number; to: number; step: number },
  productCount: number,
  banners: BannerFromServer[],
  totalBannersShown: number,
  startFromBannerIndex = 0,
) {
  const activeBanners: CatalogActiveBanners = {};
  const bannerPositions: number[] = [];
  const bannerCount = Math.floor(productCount / step);

  for (let i = startFromBannerIndex; i < bannerCount; i += 1) {
    const offset = i * step;
    const min = from + offset;
    const max = to + offset;
    const localStep = i - startFromBannerIndex;
    const bannerIndex = (totalBannersShown + localStep) % banners.length;

    if (productCount <= min) break;

    const currentMax = Math.min(max, productCount);
    const position = getRandomEvenInRange(min, currentMax);

    activeBanners[position] = banners[bannerIndex];
    bannerPositions.push(position);
  }

  return { actives: activeBanners, positions: bannerPositions };
}

/**
 * Генерирует случайное четное число в заданном диапазоне [min, max]
 */
function getRandomEvenInRange(min: number, max: number): number {
  const evenMin = min % 2 === 0 ? min : min + 1;
  const evenMax = max % 2 === 0 ? max : max - 1;

  if (evenMin > evenMax) return evenMax >= 0 ? evenMax : evenMin;

  const count = (evenMax - evenMin) / 2 + 1;
  return Math.floor(Math.random() * count) * 2 + evenMin;
}
