<template>
  <div :class="b(true)">
    <UiBreadcrumbs :list="getBreadCrumbs" />
    <UiContainer>
      <div :class="b('content')">
        <PartnersMenu />

        <div :class="b('promos-inner')">
          <PromoItem
            v-for="(item, index) in promos"
            :key="index"
            :promo-item="item"
          />
        </div>
      </div>
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRequestURL } from 'nuxt/app';
import { PromoItemInfo } from '@/pages/promos/promo-item/model';
import { PromoItem } from '@/pages/promos/promo-item';
import { PartnersMenu } from '@/features/partners/partners-menu';
import { UiContainer } from '@/shared/ui/blocks/container';
import { Breadcrumb, UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
import { useStyle } from '@/shared/lib/style';
import PromoImage1 from '@/public/promos/promo-image-1.jpg';
import PromoImage2 from '@/public/promos/promo-image-2.jpg';
import { routerPath } from '@/router';
import { seoConfig } from '@/shared/config';

const pageUrl = useRequestURL();
const promos = ref<PromoItemInfo[]>([
  {
    img: PromoImage1,
    title: '100 бонусов за активацию карты!',
    date: 'с 16 апреля 2018 года',
    path: routerPath.welcomeBonus(),
  },
  {
    img: PromoImage2,
    title: '100 бонусов за активацию карты!',
    date: '1 октября 2017 года',
    path: routerPath.promosBonus(),
  },
]);

const getBreadCrumbs = ref<Breadcrumb[]>([
  {
    name: 'Главная',
    link: routerPath.index(),
  },
  {
    name: 'Бонусная программа «Горздрав». Акции',
  },
]);

useSeoMeta(seoConfig.promotionsPage(pageUrl));

const { b } = useStyle('promos');
</script>

<style scoped lang="scss">
$block: 'promos';

.#{$block} {
  &__content {
    border: 1px solid color(grey-whisper);

    @include desktop {
      display: flex;
    }
  }

  &__promos-inner {
    margin-top: 20px;
    padding: 0 16px;
    display: flex;
    flex-direction: column;
    gap: 20px;

    @include desktop {
      padding: 40px;
    }
  }
}
</style>
