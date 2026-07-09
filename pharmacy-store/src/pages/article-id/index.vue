<template>
  <div :class="b(true)">
    <UiBreadcrumbs :list="breadcrumbs" />
    <UiContainer>
      <div :class="b('content')">
        <p :class="b('title')">{{ article.title }}</p>
        <MediaImage
          :file="article.img"
          :class="b('img')"
          :size="ProductImageSizes.L"
        />

        <div :id="adContainerId" :class="b('ya-container')" />
        <div :id="adContainerMobileId" :class="b('ya-container-mobile')" />

        <div :class="b('text')" v-html="article.content" />
      </div>
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { createError, useAsyncData, useRequestURL } from 'nuxt/app';
import { useRoute } from 'vue-router';
import { Breadcrumb, UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
import { routerPath } from '@/router';
import { CACHE_TIME, seoConfig } from '@/shared/config';
import { useStyle } from '@/shared/lib/style.ts';
import { UiContainer } from '@/shared/ui/blocks/container';
import { ProductImageSizes } from '@/entities/product';
import { MediaImage } from '@/features/media/image';
import { articleApi, ArticlePage } from '@/entities/article';
import { sendYandexAdEvent } from '@/utils/sendYandexAdEvent';

// useRouteCache((helper) => {
//   helper.setMaxAge(CACHE_TIME).setCacheable().addTags(['page:article-id']);
// });
const pageUrl = useRequestURL();
const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const adContainerId = isDefaultTheme
  ? 'adfox_175579958764196156'
  : 'adfox_175580094695436156';

const adContainerMobileId = isDefaultTheme
  ? 'adfox_175579958878256156'
  : 'adfox_175580094749596156';

const adsP1 = isDefaultTheme ? 'djura' : 'djurj';
const adsMobileP1 = isDefaultTheme ? 'djurc' : 'djurk';

const route = useRoute();
const pageId = route.params.id as string;

const article = ref<ArticlePage>({
  title: '',
  img: null,
  content: '',
});

const breadcrumbs = ref<Breadcrumb[]>([
  {
    name: 'Главная',
    link: routerPath.index(),
  },
  {
    name: 'Статьи',
    link: routerPath.article(),
  },
]);

const { data } = await useAsyncData('getArticlePage', () =>
  articleApi.getById(pageId),
);
const serverData = data.value;

if (!serverData) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page Not Found',
  });
}

article.value = serverData;
breadcrumbs.value.push({ name: serverData.title });

useSeoMeta(seoConfig.articleIdPage(pageUrl, article.value.title));

onMounted(() => {
  sendYandexAdEvent({
    adsP1,
    containerId: adContainerId,
  });

  sendYandexAdEvent({
    adsP1: adsMobileP1,
    containerId: adContainerMobileId,
  });
});

const { b } = useStyle('article-page');
</script>

<style scoped lang="scss">
$block: 'article-page';

.#{$block}__text :deep(p) {
  line-height: 1.5;
}

.#{$block}__text :deep(img) {
  display: block;
  width: 100%;
  max-width: 800px;
}

.#{$block}__ya-container {
  margin-top: 24px;
  display: none;

  @include tablet {
    display: block;
  }

  &:empty {
    display: none;
  }
}

.#{$block}__ya-container-mobile {
  margin-top: 24px;

  @include tablet {
    display: none;
  }

  &:empty {
    display: none;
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
    margin-bottom: 15px;

    @include tablet {
      float: left;
      max-width: 166px;
      margin: 0 20px 20px 0;
      padding-top: 5px;
    }
    @include desktop {
      float: left;
      max-width: 246px;
      margin: 0 30px 30px 0;
    }
    @include over-desktop {
      max-width: 350px;
    }
  }
  .#{$block}__title {
    @include fontRegH2;
    margin-bottom: 5px;

    @include tablet {
      margin-bottom: 20px;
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
    @include small-desktop {
      border: 1px solid color(grey-concrete);
      padding: 20px;
    }
    @include over-desktop {
      padding: 20px 24px;
    }
  }
  .#{$block}__img {
    display: block;
    width: max-content;
    margin-bottom: 10px;
  }
  .#{$block}__title {
    @include fontRegH3Little;
    text-align: center;
    margin: 0 0 15px;

    @include tablet {
      @include fontRegH2;
    }
    @include over-desktop {
      @include fontReg34;
    }
  }
}
</style>
