<template>
  <div v-if="data" :class="b()">
    <div :class="b('image-block')">
      <NuxtLink :to="data.link">
        <MediaImage
          :file="data.img"
          :class="b('news-image')"
          :size="ProductImageSizes.L"
        />
      </NuxtLink>
    </div>
    <div :class="b('description')">
      <p :class="b('date')">{{ data.date }}</p>
      <NuxtLink :class="b('text')" :to="data.link">
        {{ data.title }}
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { ProductImageSizes } from '@/entities/product';
import { MediaImage } from '@/features/media/image';
import { useStyle } from '@/shared/lib/style';
import { NewsItemData } from '@/entities/news';

defineProps({
  data: {
    type: Object as PropType<NewsItemData | null>,
    default: null,
  },
});

const { b } = useStyle('news-item');
</script>

<style scoped lang="scss">
$block: 'news-item';

.#{$block} {
  width: 100%;
  display: grid;
  grid-template-columns: 40% 1fr;
  gap: 30px;
  padding: 15px 0;
  border-bottom: 1px solid color(grey-whisper);

  @include tablet {
    display: flex;
    max-width: 403px;
    flex-direction: column;
    border: none;
    gap: 0;
  }

  &__image-block {
    width: 100%;

    @include tablet {
      width: 100%;
    }
  }

  &__news-image {
    border: 1px solid color(grey-whisper);
    width: 100%;
  }

  &__date {
    @include fontCapture(19px);
    color: color(grey-nobel);
    margin-bottom: 10px;

    @include tablet {
      margin: 15px 0 10px 0;
      @include fontRegular15;
    }

    @include desktop {
      @include fontRegular;
    }
  }

  &__text {
    @include fontMedH4;
    text-decoration: none;
    color: color(mine-shaft);

    @include tablet {
      font-size: 25px;
      line-height: 25px;
      font-weight: 500;
    }

    @include hover {
      color: color(secondary);
    }
  }
}
</style>
