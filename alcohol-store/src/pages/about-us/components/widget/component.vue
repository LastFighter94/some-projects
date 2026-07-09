<template>
  <div :class="b()">
    <AboutUsBannerSection />
    <AboutUsBenefits />
    <AboutUsCompany />
    <AboutUsAssortment />
    <AboutUsOurTeam />
    <AboutUsMapSection />
    <AboutUsReviews />
    <AboutUsNews :items="news" />
    <AboutUsContacts />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useAsyncData, useRoute } from 'nuxt/app';
import { AboutUsBannerSection } from '~/pages/about-us/components/banner-section';
import { AboutUsBenefits } from '~/pages/about-us/components/benefits';
import { AboutUsCompany } from '~/pages/about-us/components/about-company';
import { AboutUsAssortment } from '~/pages/about-us/components/assortment';
import { AboutUsOurTeam } from '~/pages/about-us/components/our-team';
import { AboutUsMapSection } from '~/pages/about-us/components/map-section';
import { AboutUsReviews } from '~/pages/about-us/components/reviews';
import { AboutUsContacts } from '~/pages/about-us/components/contacts';
import { AboutUsNews } from '~/pages/about-us/components/news';
import { useStyle } from '~/shared/lib/style';
import { newsApi } from '~/entities/news';
import { type NewsItemData, type NewsPage } from '~/entities/news/model';
import { getQueryValue } from '~/router';

const route = useRoute();

const news = ref<NewsItemData[]>([]);

async function setPrevNextPages() {
  const { data } = await useAsyncData('getListNews', () =>
    newsApi.getList({
      page: getQueryValue('number', route.query.page),
      size: 20,
    }),
  );
  const serverDataList = data.value?.list;

  if (serverDataList) {
    news.value = serverDataList;
  }
}

setPrevNextPages();

const { b } = useStyle('about-us-widget');
</script>

<style scoped lang="scss">
$block: 'about-us-widget';
.#{$block} {
}
</style>
