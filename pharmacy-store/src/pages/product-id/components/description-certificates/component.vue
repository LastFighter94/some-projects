<template>
  <div :class="b(true)">
    <h2 :class="b('title')">Сертификаты</h2>
    <div :class="b('certificates')">
      <MediaImage
        v-for="(img, i) in images"
        :key="img.name || i"
        :file="img"
        :size="ProductImageSizes.M"
        :class="b('img')"
        @click="openImage(i)"
      />
    </div>
    <UiAccordion v-if="isGzTheme" :class="b('accordion')">
      <template #header>Сертификаты</template>
      <div :class="b('certificates-mobile')">
        <MediaImage
          v-for="(img, i) in images"
          :key="`${img.name || i}_mobile`"
          :file="img"
          :size="ProductImageSizes.M"
          :class="b('img')"
          @click="openImage(i)"
        />
      </div>
    </UiAccordion>
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import { UiAccordion } from '@/shared/ui/accordion';
import { ProductImageSizes } from '@/features/product/card/shared/image';
import { MediaImage } from '@/features/media/image';
import { FileDto } from '@/entities/product';
import {
  DescriptionSectionEventNames,
  DescriptionSectionEvents,
} from '@/pages/product-id/components/description-section';

const {
  public: { isGzTheme },
} = useRuntimeConfig();

const { b } = useStyle('product-description-certificates');

defineProps({
  images: {
    type: Array as PropType<FileDto[]>,
    default: () => [],
  },
});
const emit = defineEmits<DescriptionSectionEvents>();

const openImage = (index: number) => {
  emit(DescriptionSectionEventNames.OPEN_CERTIFICATE, index);
};
</script>

<style scoped lang="scss">
$block: product-description-certificates;

.#{$block} {
  &__certificates {
    display: flex;
    gap: 16px;
    flex-wrap: wrap;
  }

  &__img {
    cursor: pointer;
  }
}

.#{$block}--theme--366 {
  margin: 16px;

  @include tablet {
    margin: 16px 0 0 0;
  }

  .#{$block} {
    &__title {
      font-size: 20px;
      font-weight: 700;
      line-height: 28px;
      margin-bottom: 16px;

      @include small-desktop {
        color: color(mine-shaft);
        font-size: 28px;
        line-height: 36px;
        margin-bottom: 24px;
      }
    }

    &__img {
      width: 60px;
      height: 85px;

      @include desktop {
        width: 64px;
        height: 91px;
      }
    }
  }
}

.#{$block}--theme--gz {
  :deep(.#{$block}__accordion .ui-accordion__header) {
    @include fontBoldRegular;
    padding: 12px 16px;

    @include tablet {
      display: none;
    }
  }

  @include tablet {
    margin: 16px 0 0 0;
  }

  .#{$block} {
    &__title {
      color: color(mine-shaft);
      font-size: 24px;
      font-weight: 500;
      line-height: 36px;
      margin-bottom: 8px;
      display: none;

      @include tablet {
        display: block;
      }
    }

    &__accordion {
      border-bottom: 1px solid color(grey-whisper);
      border-top: 1px solid color(grey-whisper);

      @include tablet {
        display: none;
      }
    }

    &__certificates {
      display: none;

      @include tablet {
        display: flex;
      }
    }

    &__certificates-mobile {
      display: flex;
      gap: 16px;
      flex-wrap: wrap;

      img {
        width: 60px;
        height: 85px;

        @include desktop {
          width: 134px;
          height: 177px;
        }
      }

      @include tablet {
        display: none;
      }
    }

    &__img {
      width: 134px;
      height: 177px;
    }
  }
}
</style>
