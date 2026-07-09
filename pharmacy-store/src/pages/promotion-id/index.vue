<template>
  <div :class="b(true)">
    <UiBreadcrumbs :list="breadcrumbs" />
    <UiContainer>
      <div :class="b('content')">
        <div :class="b('preview')">
          <AdBlock :picture="promo" />

          <p v-if="isDefaultTheme" :class="b('title-mobile')">
            {{ promo.title }}
          </p>
          <MediaImage
            :file="promo.img"
            :class="b('img')"
            :size="ProductImageSizes.L"
          />
          <!--          <p v-if="false" :class="b('date')">-->
          <!--            {{ promo.date }}-->
          <!--          </p>-->
        </div>

        <div :class="b('description')">
          <!--          <p v-if="false" :class="b('date')">-->
          <!--            {{ promo.date }}-->
          <!--          </p>-->
          <p :class="b('title')">{{ promo.title }}</p>
          <div :class="b('text')" v-html="promo.content" />
        </div>
      </div>
    </UiContainer>
    <div v-if="promo.productIds.length" :class="b('catalog')">
      <CatalogPageWidget :show-products-by-id="promo.productIds" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import {
  createError,
  useAsyncData,
  showError,
  navigateTo,
  useRequestURL,
} from 'nuxt/app';
import { useRoute } from 'vue-router';
import { Breadcrumb, UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
import { routerPath } from '@/router';
import { CACHE_TIME, seoConfig } from '@/shared/config';
import { useStyle } from '@/shared/lib/style.ts';
import { UiContainer } from '@/shared/ui/blocks/container';
import { promotionApi, PromotionPage } from '@/entities/promotion';
import { ProductImageSizes } from '@/entities/product';
import { MediaImage } from '@/features/media/image';
import { CatalogPageWidget } from '@/features/catalog/page';
import { AdBlock } from '@/features/banner/ad';

// useRouteCache((helper) => {
//   helper.setMaxAge(CACHE_TIME).setCacheable().addTags(['page:promotion-id']);
// });

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();
const pageUrl = useRequestURL();
const route = useRoute();
const pageId = route.params.id as string;

const promo = ref<PromotionPage>({
  title: '',
  img: null,
  date: '',
  adId: '',
  owner: '',
  content: '',
  productIds: [],
});

const breadcrumbs = ref<Breadcrumb[]>([
  {
    name: 'Главная',
    link: routerPath.index(),
  },
  {
    name: 'Акции',
    link: routerPath.promotion(),
  },
]);

const { data } = await useAsyncData('getPromotionPage', () =>
  promotionApi.getById(pageId),
);
const serverData = data.value;

if (serverData) {
  promo.value = serverData;
  breadcrumbs.value.push({ name: serverData.title });

  useSeoMeta(seoConfig.promotionIdPage(pageUrl, promo.value.title));
} else {
  navigateTo(routerPath.promotion());

  // const errorData = {
  //   statusCode: 404,
  //   statusMessage: 'Page Not Found',
  // };
  //
  // if (process.client) {
  //   throw showError(errorData);
  // } else {
  //   throw createError(errorData);
  // }
}

const { b } = useStyle('promotion-page');
</script>

<style scoped lang="scss">
$block: 'promotion-page';

.#{$block} {
  &__preview {
    position: relative;
  }

  .#{$block}__content {
    display: flex;
    flex-direction: column;
    gap: 16px;

    @include tablet {
      flex-direction: row;
    }
  }
}

.#{$block}--theme--366 {
  .#{$block}__content {
    padding: 15px 30px;

    @include tablet {
      padding: 20px 0;
    }
  }
  .#{$block}__img {
    max-width: 100%;
    margin: 0 auto;

    @include tablet {
      width: 315px;
      min-width: 315px;
      padding-top: 10px;
      margin: 0;
    }
  }
  .#{$block}__date {
    @include fontCapture;
    color: color(grey-nobel);
  }
  .#{$block}__title {
    @include fontRegH2;
    margin-bottom: 20px;
    display: none;

    @include tablet {
      display: block;
    }
    @include desktop {
      @include fontRegH1;
    }
  }
  .#{$block}__title-mobile {
    @include fontMedH3Little;
    display: block;
    margin: 5px 0;

    @include tablet {
      display: none;
    }
  }
  .#{$block}__catalog {
    padding-bottom: 15px;

    @include tablet {
      padding-bottom: 40px;
    }
  }
}

.#{$block}--theme--gz {
  .#{$block}__content {
    padding: 0 16px;

    @include tablet {
      padding: 20px 0;
      gap: 16px 24px;
    }
  }
  .#{$block}__img {
    display: block;
    width: 289px;
    min-height: 289px;
    min-width: 289px;
    margin: 0 auto;
    border-radius: 12px;
    border: 1px solid color(grey-concrete);
    object-fit: cover;

    @include tablet {
      width: 260px;
      min-width: 260px;
      min-height: 260px;
      margin: 0;
    }
  }
  .#{$block}__date {
    color: color(grey-nobel);
  }
  .#{$block}__title {
    @include fontH4Regular;
    margin: 8px 0;

    @include tablet {
      @include fontRegH2;
      margin: 16px 0;
    }
  }
  .#{$block}__catalog {
    @include tablet {
      padding-bottom: 30px;
    }
  }
}
</style>
