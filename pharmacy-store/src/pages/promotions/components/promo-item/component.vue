<template>
  <div v-if="promo" :class="b(true)">
    <p v-if="isDefaultTheme" :class="b('title-mobile')">
      {{ promo.title }}
    </p>
    <NuxtLink v-if="promo.img" :to="promo.link" :class="b('img-link')">
      <AdBlock :picture="promo" @click.prevent />

      <MediaImage
        :file="promo.img"
        :class="b('img')"
        :size="ProductImageSizes.L"
      />
    </NuxtLink>

    <div :class="b('description')">
      <NuxtLink :to="promo.link" :class="b('title')">
        {{ promo.title }}
      </NuxtLink>
<!--      <p v-if="false" :class="b('date')">{{ promo.date }}</p>-->

      <div v-if="isDefaultTheme" :class="b('action')">
        <NuxtLink
          :to="promo.link"
          :class="b('link', { 'is-loading': isLoading })"
          @click="onSubmit"
        >
          <FormButton
            :to="promo.link"
            :class="b('button')"
            :style-type="ButtonStyle.SECONDARY"
            :is-loading="isLoading"
          >
            Читать далее
          </FormButton>
          <FormButton
            :class="b('button-mobile')"
            :to="promo.link"
            :style-type="ButtonStyle.SECONDARY"
            :size="ButtonSize.SMALL"
            :is-loading="isLoading"
            block
          >
            Читать далее
          </FormButton>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { ButtonSize, ButtonStyle, FormButton } from '@/shared/ui/form/button';
import { useStyle } from '@/shared/lib/style';
import { PromotionItemData } from '@/entities/promotion';
import { MediaImage } from '@/features/media/image';
import { ProductImageSizes } from '@/entities/product';
import { AdBlock } from '@/features/banner/ad';

defineProps({
  promo: {
    type: Object as PropType<PromotionItemData | null>,
    default: () => null,
  },
});

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const isLoading = ref<boolean>(false);

function onSubmit() {
  isLoading.value = true;
}

const { b } = useStyle('promotion-item');
</script>

<style scoped lang="scss">
$block: 'promotion-item';

.#{$block} {
  &__img-link {
    position: relative;
    display: block;
    line-height: 0;
  }
  &__link {
    text-decoration: none;

    &--is-loading {
      cursor: default;
    }
  }
}

.#{$block}--theme--366 {
  display: flex;
  flex-direction: column;
  padding: 15px 0;
  gap: 10px 30px;
  border-bottom: 1px solid color(grey-concrete);

  @include tablet {
    flex-direction: row;
    padding: 20px 0;
  }

  .#{$block}__img {
    max-width: 300px;
    width: 100%;
    object-fit: cover;
    margin: 0 auto;

    @include tablet {
      max-width: 290px;
      width: 290px;
      height: 290px;
    }
  }
  .#{$block}__description {
    flex-grow: 1;
  }
  .#{$block}__title-mobile {
    @include fontH4Regular;
    color: color(mine-shaft);
    text-decoration: none;

    @include tablet {
      display: none;
    }
  }
  .#{$block}__title {
    @include fontRegularH3;
    display: none;
    color: color(mine-shaft);
    text-decoration: none;
    margin-bottom: 5px;

    @include tablet {
      display: block;
    }
  }
  .#{$block}__date {
    @include fontCapture;
    color: color(grey-nobel);
  }
  .#{$block}__action {
    width: 100%;
    padding-top: 10px;
  }
  .#{$block}__button {
    display: none;

    @include tablet {
      display: flex;
    }
  }
  .#{$block}__button-mobile {
    @include fontBoldCapture;
    display: flex;
    padding-top: 7px;
    padding-bottom: 7px;

    @include tablet {
      display: none;
    }
  }
}

.#{$block}--theme--gz {
  .#{$block}__img {
    max-width: 100%;
    border-radius: 12px;
    border: 1px solid color(grey-concrete);
  }
  .#{$block}__description {
    display: flex;
    flex-direction: column;
  }
  .#{$block}__title {
    @include fontH4;
    color: color(mine-shaft);
    text-decoration: none;
    margin: 8px 0;
    order: 2;
  }
  .#{$block}__date {
    margin: 16px 0 8px;
    color: color(grey-dim);
    order: 1;
  }
}
</style>
