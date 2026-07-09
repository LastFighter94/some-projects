<template>
  <div :class="b(true)">
    <div :class="b('image')">
      <UiIcon
        :name="offer.image"
        :width="getIconSize"
        :height="getIconSize"
        :class="b('basket')"
        is-filled
      />
    </div>
    <div :class="b('content')">
      <p :class="b('title')">{{ offer.title }}</p>
      <p :class="b('description')">{{ offer.description }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, PropType } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { UiIcon } from '@/shared/ui/icon';
import { useStyle } from '@/shared/lib/style';
import { OfferItem } from '@/pages/how-to-order/components/offers/model';

defineProps({
  offer: {
    type: Object as PropType<OfferItem>,
    default: () => {},
  },
});

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const getIconSize = computed(() => {
  return isDefaultTheme ? '68' : '90';
});

const { b } = useStyle('offer-item');
</script>

<style scoped lang="scss">
$block: 'offer-item';

.#{$block} {
}

.#{$block}--theme--gz {
  display: flex;
  gap: 22px;
  @include fontCapture();

  @include small-desktop {
    @include fontRegular;
  }

  .#{$block} {
    &__title {
      @include fontBoldCapture;

      @include small-desktop {
        @include fontBoldRegular;
      }
    }
  }
}

.#{$block}--theme--366 {
  display: flex;
  gap: 20px;

  @include small-tablet {
    gap: 40px;
  }

  .#{$block} {
    &__image {
      @include small-tablet {
        margin-left: 30px;
      }
    }

    &__content {
      display: flex;
      flex-direction: column;
      gap: 7px;
    }

    &__description {
      @include fontCapture();
      line-height: 20px;
      max-width: 220px;
    }

    &__title {
      @include fontBoldCapture;

      @include tablet {
        @include fontBoldRegular;
      }
    }
  }
}
</style>
