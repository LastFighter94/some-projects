<template>
  <div :class="b('')">
    <MainTopSection
      :name="'Популярные бренды'"
      :button-text="'Смотреть все бренды'"
      :link="routerName.BRANDS"
    />

    <div :class="b('grid-container')">
      <div v-for="(item, index) in brand" :key="index" :class="b('item')">
        {{ item.url }}
        <NuxtLink :to="{ name: item.url }" :class="b('brand')">
          <MediaImage
            :file="
              item.desktopBannerUrl ||
              item.mobileBannerUrl ||
              item.tabletBannerUrl
            "
            :size="ImageFormatFromServer.L"
            :class="b('img')"
          />
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { MainTopSection } from '~/pages/home/components/main-top-section';
import { routerName } from '~/router';
import { MediaImage } from '~/features/media/image';
import { ImageFormatFromServer } from '~/app/api';
import { type BannerFromServer } from '~/entities/banner/model';

defineProps<{
  brand: BannerFromServer[];
}>();

const { b } = useStyle('popular-brands');
</script>

<style scoped lang="scss">
$block: 'popular-brands';

:deep(.main-top-section) {
  margin: 0;
}

/* Блок banner-slider */
.#{$block} {
  background-color: color('light-grey');
  border-radius: 32px;
  padding: 24px 16px;
  margin: 20px 0 0 0;

  @include tablet {
    padding: 40px 32px;
  }

  @include small-desktop {
    margin: 80px 0 0 0;
  }

  > h2 {
    font-family: Manrope, serif;
    color: color('text-pr');
    font-size: 24px;
    font-style: normal;
    font-weight: 700;
    line-height: 120%; /* 28.8px */

    @include tablet {
      font-size: 36px;
      font-style: normal;
      font-weight: 700;
      line-height: 130%; /* 46.8px */
    }
  }

  &__grid-container {
    margin-top: 28px;
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
  }

  &__item {
    /* Занимаем всю ширину ячейки и фиксируем высоту */
    width: 100%;
    max-width: 149px;
    height: 110px;
    background-color: color('white');
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 8px; /* при желании */

    @include hover {
      background-color: color('lite-violet-high');
    }

    @include small-desktop {
      min-width: 150px;
      max-width: 206px;
    }

    > img {
      max-width: 130px;
    }
  }
}
</style>
