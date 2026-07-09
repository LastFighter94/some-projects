<template>
  <NuxtLink
    v-if="banner"
    :to="banner.url || routerPath.index()"
    :class="b('link')"
    @click="onBannerClicked"
  >
    <AdBlock :picture="banner" />
    <BannerPicture :key="String(banner)" :class="b(true)" :picture="banner">
      <template #default="{ img }">
        <img :key="String(img)" :src="img" alt="" :class="b('image')" />
      </template>
    </BannerPicture>
  </NuxtLink>
</template>

<script setup lang="ts">
import { BannerPicture } from '@/features/banner/picture';
import { routerPath } from '@/router';
import { useStyle } from '@/shared/lib/style';
import { AdBlock } from '@/features/banner/ad';
import { bannerApi, BannerSection, BannerSlotCode } from '@/entities/banner';
import { gtmEvent } from '@/features/analytics/gtm';

const banner = ref<BannerSection>(null);

const props = defineProps({
  categoryId: {
    type: String,
    required: true,
  },
});

onMounted(async () => {
  await getCategoryBanner();
});

async function getCategoryBanner() {
  try {
    // запросим баннер специфичный для категории
    const params = {
      page: 1,
      size: 40,
      q: BannerSlotCode.BANNER_FOR_CATEGORY_LIST_PAGE,
    };

    if (props.categoryId) {
      const advansedata = await bannerApi.getAdvancedList({
        ...params,
        categoryId: props.categoryId,
      });

      if (advansedata && advansedata.list) {
        const randomIndex = Math.floor(Math.random() * advansedata.list.length);
        banner.value = advansedata.list[randomIndex];
      }
    }

    // нет специфичного баннера - запросим дефолтный
    if (!banner.value) {
      const data = await bannerApi.getList(params);

      if (data && data.list) {
        const randomIndex = Math.floor(Math.random() * data.list.length);
        banner.value = data.list[randomIndex];
      }
    }

    // добавим в аналитику
    if (banner.value) {
      gtmEvent.promoView(banner.value, 0);
    }
  } catch (e) {
    // eslint-disable-next-line
    console.error(e);
  }
}

function onBannerClicked() {
  if (banner.value) {
    gtmEvent.promoClick(banner.value, 0);
  }
}

const { b } = useStyle('banner-end-to-end');
</script>

<style scoped lang="scss">
.banner-end-to-end {
  &__image {
    display: block;
    width: 100%;
  }

  &__link {
    position: relative;
  }
}

:deep(.home-ad) {
  right: 8px;
  top: 8px;
  padding: 2px 8px 2px 6px;
}
</style>
