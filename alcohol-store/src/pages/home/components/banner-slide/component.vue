<template>
  <NuxtLink :to="{ name: link }" :class="b()">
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
import { computed } from 'vue';
import { type PropType } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { type BannerSection } from '~/entities/banner/model';
import { BannerPicture } from '@/features/banner/picture';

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

const { b } = useStyle('banner-slide');
</script>

<style scoped lang="scss">
$block: banner-slide;
.#{$block}__img {
  width: 100%;
  border-radius: 8px;

  @include tablet {
    border-radius: 20px;
  }
}
</style>
