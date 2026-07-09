<template>
  <NuxtLink :to="link" :class="b(true)" @click="onClick">
    <AdBlock :picture="images" />
    <BannerPicture :picture="images">
      <template #default="{ img }">
        <img
          :src="img"
          alt=""
          :class="b('img')"
          :loading="isLazyLoading ? 'lazy' : 'eager'"
        />
      </template>
    </BannerPicture>
  </NuxtLink>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { AdBlock } from '@/features/banner/ad/';
import { BannerSection } from '@/entities/banner';
import { BannerPicture } from '@/features/banner/picture';
import { gtmEvent } from '@/features/analytics/gtm';

const props = defineProps({
  images: {
    type: Object as PropType<BannerSection | null>,
    default: () => null,
  },
  position: {
    type: Number,
    default: 0,
  },
  isLazyLoading: {
    type: Boolean,
    default: true,
  },
});

const link = computed(() => props.images?.url);

function onClick() {
  if (props.images) {
    gtmEvent.promoClick(props.images, props.position);
  }
}

const { b } = useStyle('banner-slide');
</script>

<style scoped lang="scss">
$block: banner-slide;

.#{$block}--theme--366 {
  .#{$block}__img {
    width: 100%;
    display: block;
    //aspect-ratio: 320 / 133;

    @include desktop {
      aspect-ratio: 60 / 13;
    }
  }
}
.#{$block}--theme--gz {
  position: relative;
  display: block;

  @include tablet {
    padding: 0 20px;
  }

  @include small-desktop {
    padding: 0 27.5px;
  }

  .#{$block}__img {
    width: 100%;
    border-radius: 8px;
    //aspect-ratio: 293 / 279;
    //
    //@include small-tablet {
    //  max-height: 350px;
    //  aspect-ratio: 720 / 157;
    //}

    @include tablet {
      border-radius: 20px;
    }
  }
}
</style>
