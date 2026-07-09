<template>
  <div :class="b()">
    <UiBreadcrumbs :list="breadcrumbs" />

    <UiContainer>
      <div :class="b('content')">
        <div :class="b('description')">
          <div>
            <p :class="b('title-mobile')">{{ news.title }}</p>
            <MediaImage
              v-if="news.img"
              :file="news.img"
              :class="b('img')"
              :size="ProductImageSizes.L"
            />
            <p :class="b('title-desktop')">{{ news.title }}</p>
            <div v-html="news.content" />
          </div>
        </div>

        <div :class="b('actions', { 'without-prev': !prevPage })">
          <NuxtLink
            v-if="prevPage"
            :class="b('action-block')"
            :to="prevPage.link"
          >
            <div :class="b('round')">
              <UiIcon
                :name="IconName.ARROW_RIGHT_SMALL"
                :class="b('icon-back')"
                width="40"
                height="40"
              />
            </div>
            <div :class="b('back-text')">
              <p>Предыдущая новость</p>
              <p :class="b('page-description')">
                {{ prevPage.title }}
              </p>
            </div>
          </NuxtLink>

          <NuxtLink
            v-if="nextPage"
            :class="b('action-block')"
            :to="nextPage.link"
          >
            <div :class="b('next-text')">
              <p>Следующая новость</p>
              <p :class="b('page-description')">
                {{ nextPage.title }}
              </p>
            </div>
            <div :class="b('round')">
              <UiIcon
                :name="IconName.ARROW_RIGHT_SMALL"
                :class="b('icon-next')"
                width="40"
                height="40"
              />
            </div>
          </NuxtLink>
        </div>
      </div>
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { createError, useAsyncData, useRequestURL } from 'nuxt/app';
import { useRoute } from 'vue-router';
import { ref } from 'vue';
import { MediaImage } from '@/features/media/image';
import { UiIcon, IconName } from '@/shared/ui/icon';
import { Breadcrumb, UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
import { UiContainer } from '@/shared/ui/blocks/container';
import { useStyle } from '@/shared/lib/style';
import { newsApi, NewsItemData, NewsPage } from '@/entities/news';
import { getQueryValue, routerPathContext } from '@/router';
import { seoConfig } from '@/shared/config';
import { useCityStore } from '@/entities/city';
import { ProductImageSizes } from '@/entities/product';

const route = useRoute();
const cityStore = useCityStore();
const routerManager = routerPathContext({ cityPrefix: cityStore.cityPrefix });
const pageId = route.params.id as string;
const pageUrl = useRequestURL();
const news = ref<NewsPage>({
  title: '',
  img: null,
  content: '',
});

const prevPage = ref<NewsItemData>();
const nextPage = ref<NewsItemData>();

const breadcrumbs = ref<Breadcrumb[]>([
  {
    name: cityStore.mainPageName,
    link: routerManager.index(),
  },
  {
    name: 'Новости',
    link: routerManager.news(),
  },
]);

const { data } = await useAsyncData('getNewsPage', () =>
  newsApi.getById(pageId),
);

if (!data.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page Not Found',
  });
}

news.value = data.value;
breadcrumbs.value.push({ name: news.value.title });

async function setPrevNextPages() {
  const { data } = await useAsyncData('getListNews', () =>
    newsApi.getList({
      page: getQueryValue('number', route.query.page),
      size: 20,
    }),
  );
  const serverDataList = data.value?.list;

  if (serverDataList) {
    const index = serverDataList.findIndex(
      (item: NewsItemData) => item.title === news.value.title,
    );

    prevPage.value = serverDataList[index - 1];
    nextPage.value = serverDataList[index + 1];
  }
}

setPrevNextPages();

useSeoMeta(seoConfig.newsIdPage(pageUrl, news.value.title));
const { b } = useStyle('news-id');
</script>

<style scoped lang="scss">
$block: 'news-id';

.#{$block} {
  &__content {
    padding: 0 16px;

    @include tablet {
      padding: 0;
    }

    @include small-desktop {
      border: 1px solid color(grey-whisper);
    }
  }

  &__description {
    padding: 10px 0;
    min-height: 300px;
    @include small-desktop {
      padding: 20px;
    }

    @include desktop {
      padding: 20px 24px;
    }
  }

  &__actions {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    padding: 15px 16px;
    border-top: 1px solid color(grey-whisper);
    margin: 0 -16px;

    @include tablet {
      margin: 0;
    }

    @include small-desktop {
      margin: 0;
    }

    @include desktop {
      padding: 20px 24px;
    }

    &--without-prev {
      justify-content: flex-end;
    }
  }

  &__round {
    width: 40px;
    height: 40px;
    border: 2px solid color(grey-nobel);
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  &__icon-back {
    transform: rotate(180deg);
    color: color(grey-nobel);
  }

  &__icon-next {
    color: color(grey-nobel);
  }

  &__action-block {
    @include fontSmall(12px);
    display: flex;
    align-items: center;
    gap: 20px;
    color: color(grey-nobel);
    max-width: 120px;
    text-decoration: none;

    @include tablet {
      max-width: 50%;
    }

    @include hover;
  }

  &__next-text {
    text-align: right;
  }

  &__back-text {
    text-align: left;
  }

  &__page-description {
    display: none;

    @include tablet {
      display: block;
      color: color(mine-shaft);
      @include fontRegular15;
    }

    @include desktop {
      @include fontRegular;
    }
  }

  &__img {
    width: 100%;
    margin-bottom: 15px;

    @include tablet {
      max-width: 246px;
      margin: 0 20px 20px 0;
      float: left;
    }

    @include desktop {
      margin: 0 30px 30px 0;
    }
  }

  &__title-mobile {
    @include fontMedH3Little;
    margin: 5px 0;

    @include tablet {
      display: none;
    }
  }

  &__title-desktop {
    display: none;

    @include tablet {
      display: block;
      margin-bottom: 20px;
      @include fontMedH2;
    }

    @include desktop {
      @include fontMed34;
      line-height: normal;
    }
  }
}
</style>
